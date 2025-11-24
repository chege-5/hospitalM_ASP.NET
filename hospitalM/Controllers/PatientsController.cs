using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using hospitalM.Services.Interfaces;
using hospitalM.DTOs;

namespace hospitalM.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize] // require authenticated user for all patient endpoints
    public class PatientsController : ControllerBase
    {
        private readonly IPatientService _service;

        public PatientsController(IPatientService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<PatientDto>>> Get()
        {
            var items = await _service.GetAllAsync();
            return Ok(items);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<PatientDto>> Get(int id)
        {
            var patient = await _service.GetByIdAsync(id);
            if (patient == null) return NotFound();
            return Ok(patient);
        }

        [HttpPost]
        [Authorize(Roles = "Admin,Receptionist")]
        public async Task<ActionResult<PatientDto>> Create([FromBody] CreatePatientRequest request)
        {
            var created = await _service.CreateAsync(request);
            return CreatedAtAction(nameof(Get), new { id = created.Id }, created);
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,Receptionist")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdatePatientRequest request)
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

        [HttpGet("paged")]
        public async Task<ActionResult<PagedResult<PatientDto>>> Paged([FromQuery] int page = 1, [FromQuery] int pageSize = 10, [FromQuery] string? search = null)
        {
            var result = await _service.GetPagedAsync(page, pageSize, search);
            return Ok(result);
        }
    }
}