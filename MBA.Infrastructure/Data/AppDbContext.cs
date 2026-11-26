using MBA.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace MBA.Infrastructure.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<AccountNode>      AccountNodes    { get; set; }
    public DbSet<JournalEntry>     JournalEntries  { get; set; }
    public DbSet<JournalEntryLine> JournalEntryLines { get; set; }

    protected override void OnModelCreating(ModelBuilder b)
    {
        b.Entity<AccountNode>(e =>
        {
            e.HasKey(x => x.Id);
            e.Property(x => x.Code).HasMaxLength(20);
            e.Property(x => x.NameAr).HasMaxLength(200);
            e.Property(x => x.NameEn).HasMaxLength(200);
            e.Property(x => x.OpeningBalance).HasColumnType("decimal(18,2)");
            e.HasOne(x => x.Parent)
             .WithMany(x => x.Children)
             .HasForeignKey(x => x.ParentId)
             .OnDelete(DeleteBehavior.Restrict);
        });

        b.Entity<JournalEntry>(e =>
        {
            e.HasKey(x => x.Id);
            e.Property(x => x.EntryNumber).HasMaxLength(30);
            e.Property(x => x.DescriptionAr).HasMaxLength(500);
            e.Property(x => x.DescriptionEn).HasMaxLength(500);
            e.Property(x => x.Source).HasMaxLength(50);
        });

        b.Entity<JournalEntryLine>(e =>
        {
            e.HasKey(x => x.Id);
            e.Property(x => x.Debit).HasColumnType("decimal(18,2)");
            e.Property(x => x.Credit).HasColumnType("decimal(18,2)");
            e.HasOne(x => x.JournalEntry)
             .WithMany(x => x.Lines)
             .HasForeignKey(x => x.JournalEntryId)
             .OnDelete(DeleteBehavior.Cascade);
            e.HasOne(x => x.AccountNode)
             .WithMany(x => x.Lines)
             .HasForeignKey(x => x.AccountNodeId)
             .OnDelete(DeleteBehavior.Restrict);
        });
    }
}
