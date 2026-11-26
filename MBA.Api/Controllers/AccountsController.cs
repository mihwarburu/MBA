using MBA.Application.DTOs;
using MBA.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace MBA.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AccountsController(IAccountingService svc) : ControllerBase
{
    [HttpGet("tree")]
    public async Task<IActionResult> Tree() => Ok(await svc.GetTreeAsync());

    [HttpGet]
    public async Task<IActionResult> Flat() => Ok(await svc.GetFlatAsync());

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> Get(Guid id)
    {
        var dto = await svc.GetByIdAsync(id);
        return dto is null ? NotFound() : Ok(dto);
    }

    [HttpPost]
    public async Task<IActionResult> Save([FromBody] SaveAccountNodeDto dto)
    {
        var id = await svc.SaveAsync(dto);
        return Ok(new { id });
    }

    [HttpDelete("{id:guid}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        try   { await svc.DeleteAsync(id); return NoContent(); }
        catch (InvalidOperationException ex) { return BadRequest(new { message = ex.Message }); }
    }
}
