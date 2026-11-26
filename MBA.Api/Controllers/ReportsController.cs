using MBA.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace MBA.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ReportsController(IAccountingService svc) : ControllerBase
{
    [HttpGet("trial-balance")]
    public async Task<IActionResult> TrialBalance(
        [FromQuery] DateTime? from,
        [FromQuery] DateTime? to)
    {
        var f = from ?? new DateTime(DateTime.UtcNow.Year, 1, 1);
        var t = to   ?? DateTime.UtcNow;
        return Ok(await svc.GetTrialBalanceAsync(f, t));
    }
}
