namespace MBA.Domain.Entities;

public class JournalEntryLine
{
    public Guid   Id             { get; set; } = Guid.NewGuid();
    public Guid   JournalEntryId { get; set; }
    public Guid   AccountNodeId  { get; set; }
    public decimal Debit         { get; set; }
    public decimal Credit        { get; set; }
    public string  Notes         { get; set; } = string.Empty;

    public JournalEntry JournalEntry { get; set; } = null!;
    public AccountNode  AccountNode  { get; set; } = null!;
}
