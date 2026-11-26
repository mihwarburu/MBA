using MBA.Application.DTOs;
using MBA.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace MBA.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class JournalController(IAccountingService svc) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> List(
        [FromQuery] DateTime? from,
        [FromQuery] DateTime? to,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 20)
        => Ok(await svc.GetPagedAsync(from, to, page, pageSize));

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> Get(Guid id)
    {
        var dto = await svc.GetEntryAsync(id);
        return dto is null ? NotFound() : Ok(dto);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] SaveJournalEntryDto dto)
    {
        try
        {
            var id = await svc.CreateEntryAsync(dto, "Admin");
            return Ok(new { id });
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        try   { await svc.DeleteEntryAsync(id); return NoContent(); }
        catch (KeyNotFoundException) { return NotFound(); }
    }
}
