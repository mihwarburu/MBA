using MBA.Domain.Enums;

namespace MBA.Application.DTOs;

public class AccountNodeDto
{
    public Guid        Id             { get; set; }
    public string      Code           { get; set; } = string.Empty;
    public string      NameAr         { get; set; } = string.Empty;
    public string      NameEn         { get; set; } = string.Empty;
    public AccountType AccountType    { get; set; }
    public string      AccountTypeName => AccountType.ToString();
    public Guid?       ParentId       { get; set; }
    public string?     ParentName     { get; set; }
    public bool        IsLeaf         { get; set; }
    public decimal     OpeningBalance { get; set; }
    public string      Notes          { get; set; } = string.Empty;
    public List<AccountNodeDto> Children { get; set; } = new();
}

public class SaveAccountNodeDto
{
    public Guid?       Id             { get; set; }
    public string      Code           { get; set; } = string.Empty;
    public string      NameAr         { get; set; } = string.Empty;
    public string      NameEn         { get; set; } = string.Empty;
    public AccountType AccountType    { get; set; }
    public Guid?       ParentId       { get; set; }
    public bool        IsLeaf         { get; set; } = true;
    public decimal     OpeningBalance { get; set; }
    public string      Notes          { get; set; } = string.Empty;
}
