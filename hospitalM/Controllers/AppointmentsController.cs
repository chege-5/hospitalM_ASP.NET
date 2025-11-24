using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using hospitalM.Services.Interfaces;
using hospitalM.DTOs;

namespace hospitalM.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class AppointmentsController : ControllerBase
{
    private readonly IAppointmentService _service;

    public AppointmentsController(IAppointmentService service)
    {
        _service = service;
    }

    [HttpGet("upcoming")]
    public async Task<ActionResult<IEnumerable<AppointmentDto>>> Upcoming()
    {
        var list = await _service.GetUpcomingAsync();
        return Ok(list);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<AppointmentDto>> Get(int id)
    {
        var item = await _service.GetByIdAsync(id);
        if (item == null) return NotFound();
        return Ok(item);
    }

    [HttpPost]
    [Authorize(Roles = "Admin,Receptionist")] 
    public async Task<ActionResult<AppointmentDto>> Create(CreateAppointmentRequest request)
    {
        var created = await _service.CreateAsync(request);
        return CreatedAtAction(nameof(Get), new { id = created.Id }, created);
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Admin,Receptionist")] 
    public async Task<IActionResult> Update(int id, UpdateAppointmentRequest request)
    {
        if (id != request.Id) return BadRequest();
        var ok = await _service.UpdateAsync(request);
        if (!ok) return NotFound();
        return NoContent();
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin,Receptionist")] 
    public async Task<IActionResult> Delete(int id)
    {
        var ok = await _service.DeleteAsync(id);
        if (!ok) return NotFound();
        return NoContent();
    }

    [HttpGet("doctor/{doctorId}/date/{date}")]
    public async Task<ActionResult<IEnumerable<AppointmentDto>>> ForDoctorDate(int doctorId, DateOnly date)
    {
        var list = await _service.GetForDoctorOnDateAsync(doctorId, date);
        return Ok(list);
    }
}
