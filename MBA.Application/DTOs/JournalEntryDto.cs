namespace MBA.Application.DTOs;

public class JournalEntryDto
{
    public Guid     Id            { get; set; }
    public string   EntryNumber   { get; set; } = string.Empty;
    public DateTime Date          { get; set; }
    public string   DescriptionAr { get; set; } = string.Empty;
    public string   DescriptionEn { get; set; } = string.Empty;
    public string   Source        { get; set; } = string.Empty;
    public string   CreatedByName { get; set; } = string.Empty;
    public DateTime CreatedAt     { get; set; }
    public decimal  TotalDebit    { get; set; }
    public decimal  TotalCredit   { get; set; }
    public List<JournalEntryLineDto> Lines { get; set; } = new();
}

public class JournalEntryLineDto
{
    public Guid    Id            { get; set; }
    public Guid    AccountNodeId { get; set; }
    public string  AccountCode   { get; set; } = string.Empty;
    public string  AccountNameAr { get; set; } = string.Empty;
    public string  AccountNameEn { get; set; } = string.Empty;
    public decimal Debit         { get; set; }
    public decimal Credit        { get; set; }
    public string  Notes         { get; set; } = string.Empty;
}

public class SaveJournalEntryDto
{
    public DateTime Date          { get; set; }
    public string   DescriptionAr { get; set; } = string.Empty;
    public string   DescriptionEn { get; set; } = string.Empty;
    public List<SaveJournalEntryLineDto> Lines { get; set; } = new();
}

public class SaveJournalEntryLineDto
{
    public Guid    AccountNodeId { get; set; }
    public decimal Debit         { get; set; }
    public decimal Credit        { get; set; }
    public string  Notes         { get; set; } = string.Empty;
}
