
using backend.Data;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers;

[Route("api/[controller]")]
[ApiController]
public class RegistrationsController : ControllerBase
{
    private readonly SchoolTripDbContext _context;

    public RegistrationsController(SchoolTripDbContext context)
    {
        _context = context;
    }

    // GET: api/registrations
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Registration>>> GetRegistrations()
    {
        var registrations = await _context.Registrations
            .AsNoTracking()
            .ToListAsync();

        return Ok(registrations);
    }

    // GET: api/registrations/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Registration>> GetRegistration(int id)
    {
        var registration = await _context.Registrations.FindAsync(id);

        if (registration == null)
        {
            return NotFound(new { message = "Registration not found." });
        }

        return Ok(registration);
    }

    // POST: api/registrations
    [HttpPost]
    public async Task<ActionResult<Registration>> CreateRegistration(
        Registration registration)
    {
        registration.Id = 0;

        _context.Registrations.Add(registration);
        await _context.SaveChangesAsync();

        return CreatedAtAction(
            nameof(GetRegistration),
            new { id = registration.Id },
            registration
        );
    }

    // PUT: api/registrations/5
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateRegistration(
        int id,
        Registration registration)
    {
        if (id != registration.Id)
        {
            return BadRequest(new { message = "ID mismatch." });
        }

        var existingRegistration = await _context.Registrations.FindAsync(id);

        if (existingRegistration == null)
        {
            return NotFound(new { message = "Registration not found." });
        }

        existingRegistration.StudentName = registration.StudentName;
        existingRegistration.Class = registration.Class;
        existingRegistration.Section = registration.Section;
        existingRegistration.StudentPhone = registration.StudentPhone;
        existingRegistration.GuardianPhone = registration.GuardianPhone;
        existingRegistration.Status = registration.Status;

        await _context.SaveChangesAsync();

        return NoContent();
    }

    // DELETE: api/registrations/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteRegistration(int id)
    {
        var registration = await _context.Registrations.FindAsync(id);

        if (registration == null)
        {
            return NotFound(new { message = "Registration not found." });
        }

        _context.Registrations.Remove(registration);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}
