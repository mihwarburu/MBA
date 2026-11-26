using MBA.Application.DTOs;
using MBA.Application.Interfaces;
using MBA.Domain.Entities;
using MBA.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace MBA.Infrastructure.Services;

public class AccountingService(AppDbContext db) : IAccountingService
{
    // ── Chart of Accounts ────────────────────────────────────────────────────

    public async Task<List<AccountNodeDto>> GetTreeAsync()
    {
        var all = await db.AccountNodes
            .OrderBy(a => a.Code)
            .ToListAsync();
        return BuildTree(all, null);
    }

    public async Task<List<AccountNodeDto>> GetFlatAsync()
    {
        return await db.AccountNodes
            .OrderBy(a => a.Code)
            .Select(a => new AccountNodeDto
            {
                Id             = a.Id,
                Code           = a.Code,
                NameAr         = a.NameAr,
                NameEn         = a.NameEn,
                AccountType    = a.AccountType,
                ParentId       = a.ParentId,
                IsLeaf         = a.IsLeaf,
                OpeningBalance = a.OpeningBalance,
                Notes          = a.Notes
            })
            .ToListAsync();
    }

    public async Task<AccountNodeDto?> GetByIdAsync(Guid id)
    {
        var a = await db.AccountNodes.FindAsync(id);
        if (a is null) return null;
        return Map(a);
    }

    public async Task<Guid> SaveAsync(SaveAccountNodeDto dto)
    {
        if (dto.Id.HasValue && dto.Id.Value != Guid.Empty)
        {
            var node = await db.AccountNodes.FindAsync(dto.Id.Value)
                       ?? throw new KeyNotFoundException("Account not found");
            Apply(node, dto);
            await db.SaveChangesAsync();
            return node.Id;
        }
        else
        {
            var node = new AccountNode { Id = Guid.NewGuid() };
            Apply(node, dto);
            if (dto.ParentId.HasValue)
            {
                var parent = await db.AccountNodes.FindAsync(dto.ParentId.Value);
                if (parent != null) parent.IsLeaf = false;
            }
            db.AccountNodes.Add(node);
            await db.SaveChangesAsync();
            return node.Id;
        }
    }

    public async Task DeleteAsync(Guid id)
    {
        var node = await db.AccountNodes
            .Include(a => a.Children)
            .Include(a => a.Lines)
            .FirstOrDefaultAsync(a => a.Id == id)
            ?? throw new KeyNotFoundException("Account not found");

        if (node.Children.Any())
            throw new InvalidOperationException("Cannot delete an account that has sub-accounts.");
        if (node.Lines.Any())
            throw new InvalidOperationException("Cannot delete an account that has journal entries.");

        db.AccountNodes.Remove(node);

        if (node.ParentId.HasValue)
        {
            var parent = await db.AccountNodes
                .Include(a => a.Children)
                .FirstOrDefaultAsync(a => a.Id == node.ParentId.Value);
            if (parent != null && !parent.Children.Any(c => c.Id != id))
                parent.IsLeaf = true;
        }

        await db.SaveChangesAsync();
    }

    // ── Journal Entries ───────────────────────────────────────────────────────

    public async Task<PagedResult<JournalEntryDto>> GetPagedAsync(DateTime? from, DateTime? to, int page, int pageSize)
    {
        var q = db.JournalEntries.AsQueryable();
        if (from.HasValue) q = q.Where(e => e.Date >= from.Value);
        if (to.HasValue)   q = q.Where(e => e.Date <= to.Value);

        var total = await q.CountAsync();
        var items = await q
            .OrderByDescending(e => e.Date).ThenByDescending(e => e.CreatedAt)
            .Skip((page - 1) * pageSize).Take(pageSize)
            .Include(e => e.Lines).ThenInclude(l => l.AccountNode)
            .ToListAsync();

        return new PagedResult<JournalEntryDto>
        {
            Total    = total,
            Page     = page,
            PageSize = pageSize,
            Items    = items.Select(MapEntry).ToList()
        };
    }

    public async Task<JournalEntryDto?> GetEntryAsync(Guid id)
    {
        var e = await db.JournalEntries
            .Include(e => e.Lines).ThenInclude(l => l.AccountNode)
            .FirstOrDefaultAsync(e => e.Id == id);
        return e is null ? null : MapEntry(e);
    }

    public async Task<Guid> CreateEntryAsync(SaveJournalEntryDto dto, string createdByName)
    {
        var totalDebit  = dto.Lines.Sum(l => l.Debit);
        var totalCredit = dto.Lines.Sum(l => l.Credit);
        if (Math.Abs(totalDebit - totalCredit) > 0.001m)
            throw new InvalidOperationException("Journal entry is not balanced: debits must equal credits.");

        var number = await NextEntryNumberAsync();
        var entry = new JournalEntry
        {
            Id            = Guid.NewGuid(),
            EntryNumber   = number,
            Date          = dto.Date,
            DescriptionAr = dto.DescriptionAr,
            DescriptionEn = dto.DescriptionEn,
            CreatedByName = createdByName,
            CreatedAt     = DateTime.UtcNow,
            Lines         = dto.Lines.Select(l => new JournalEntryLine
            {
                Id            = Guid.NewGuid(),
                AccountNodeId = l.AccountNodeId,
                Debit         = l.Debit,
                Credit        = l.Credit,
                Notes         = l.Notes
            }).ToList()
        };

        db.JournalEntries.Add(entry);
        await db.SaveChangesAsync();
        return entry.Id;
    }

    public async Task DeleteEntryAsync(Guid id)
    {
        var entry = await db.JournalEntries.FindAsync(id)
                    ?? throw new KeyNotFoundException("Journal entry not found");
        db.JournalEntries.Remove(entry);
        await db.SaveChangesAsync();
    }

    // ── Reports ───────────────────────────────────────────────────────────────

    public async Task<List<TrialBalanceRowDto>> GetTrialBalanceAsync(DateTime from, DateTime to)
    {
        var accounts = await db.AccountNodes
            .Where(a => a.IsLeaf)
            .OrderBy(a => a.Code)
            .ToListAsync();

        var lines = await db.JournalEntryLines
            .Include(l => l.JournalEntry)
            .Where(l => l.JournalEntry.Date >= from && l.JournalEntry.Date <= to)
            .ToListAsync();

        return accounts.Select(a =>
        {
            var acctLines = lines.Where(l => l.AccountNodeId == a.Id).ToList();
            return new TrialBalanceRowDto
            {
                AccountId      = a.Id,
                Code           = a.Code,
                NameAr         = a.NameAr,
                NameEn         = a.NameEn,
                AccountType    = a.AccountType,
                OpeningBalance = a.OpeningBalance,
                TotalDebit     = acctLines.Sum(l => l.Debit),
                TotalCredit    = acctLines.Sum(l => l.Credit)
            };
        }).ToList();
    }

    // ── Helpers ───────────────────────────────────────────────────────────────

    private static List<AccountNodeDto> BuildTree(List<AccountNode> all, Guid? parentId)
    {
        return all
            .Where(a => a.ParentId == parentId)
            .Select(a =>
            {
                var dto = Map(a);
                dto.Children = BuildTree(all, a.Id);
                return dto;
            })
            .ToList();
    }

    private static AccountNodeDto Map(AccountNode a) => new()
    {
        Id             = a.Id,
        Code           = a.Code,
        NameAr         = a.NameAr,
        NameEn         = a.NameEn,
        AccountType    = a.AccountType,
        ParentId       = a.ParentId,
        IsLeaf         = a.IsLeaf,
        OpeningBalance = a.OpeningBalance,
        Notes          = a.Notes
    };

    private static void Apply(AccountNode node, SaveAccountNodeDto dto)
    {
        node.Code           = dto.Code;
        node.NameAr         = dto.NameAr;
        node.NameEn         = dto.NameEn;
        node.AccountType    = dto.AccountType;
        node.ParentId       = dto.ParentId;
        node.IsLeaf         = dto.IsLeaf;
        node.OpeningBalance = dto.OpeningBalance;
        node.Notes          = dto.Notes;
    }

    private static JournalEntryDto MapEntry(JournalEntry e) => new()
    {
        Id            = e.Id,
        EntryNumber   = e.EntryNumber,
        Date          = e.Date,
        DescriptionAr = e.DescriptionAr,
        DescriptionEn = e.DescriptionEn,
        Source        = e.Source,
        CreatedByName = e.CreatedByName,
        CreatedAt     = e.CreatedAt,
        TotalDebit    = e.Lines.Sum(l => l.Debit),
        TotalCredit   = e.Lines.Sum(l => l.Credit),
        Lines         = e.Lines.Select(l => new JournalEntryLineDto
        {
            Id            = l.Id,
            AccountNodeId = l.AccountNodeId,
            AccountCode   = l.AccountNode.Code,
            AccountNameAr = l.AccountNode.NameAr,
            AccountNameEn = l.AccountNode.NameEn,
            Debit         = l.Debit,
            Credit        = l.Credit,
            Notes         = l.Notes
        }).ToList()
    };

    private async Task<string> NextEntryNumberAsync()
    {
        var year  = DateTime.UtcNow.Year;
        var count = await db.JournalEntries
            .CountAsync(e => e.Date.Year == year);
        return $"JE-{year}-{(count + 1):D5}";
    }
}
