using MBA.Domain.Enums;

namespace MBA.Application.DTOs;

public class TrialBalanceRowDto
{
    public Guid        AccountId     { get; set; }
    public string      Code          { get; set; } = string.Empty;
    public string      NameAr        { get; set; } = string.Empty;
    public string      NameEn        { get; set; } = string.Empty;
    public AccountType AccountType   { get; set; }
    public decimal     OpeningBalance { get; set; }
    public decimal     TotalDebit    { get; set; }
    public decimal     TotalCredit   { get; set; }
    public decimal     ClosingBalance => OpeningBalance + TotalDebit - TotalCredit;
}

public class PagedResult<T>
{
    public List<T> Items     { get; set; } = new();
    public int     Total     { get; set; }
    public int     Page      { get; set; }
    public int     PageSize  { get; set; }
    public int     TotalPages => (int)Math.Ceiling((double)Total / PageSize);
}
