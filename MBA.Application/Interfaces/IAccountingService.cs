using MBA.Application.DTOs;

namespace MBA.Application.Interfaces;

public interface IAccountingService
{
    // Chart of Accounts
    Task<List<AccountNodeDto>> GetTreeAsync();
    Task<List<AccountNodeDto>> GetFlatAsync();
    Task<AccountNodeDto?>      GetByIdAsync(Guid id);
    Task<Guid>                 SaveAsync(SaveAccountNodeDto dto);
    Task                       DeleteAsync(Guid id);

    // Journal Entries
    Task<PagedResult<JournalEntryDto>> GetPagedAsync(DateTime? from, DateTime? to, int page, int pageSize);
    Task<JournalEntryDto?>             GetEntryAsync(Guid id);
    Task<Guid>                         CreateEntryAsync(SaveJournalEntryDto dto, string createdByName);
    Task                               DeleteEntryAsync(Guid id);

    // Reports
    Task<List<TrialBalanceRowDto>> GetTrialBalanceAsync(DateTime from, DateTime to);
}
