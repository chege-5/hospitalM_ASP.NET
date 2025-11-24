using AutoMapper;
using AutoMapper.QueryableExtensions;
using Microsoft.EntityFrameworkCore;
using hospitalM.Data;
using hospitalM.DTOs;
using hospitalM.Models;
using hospitalM.Services.Interfaces;

namespace hospitalM.Services;

public class AppointmentService : IAppointmentService
{
    private readonly ApplicationDbContext _db;
    private readonly IMapper _mapper;

    public AppointmentService(ApplicationDbContext db, IMapper mapper)
    {
        _db = db;
        _mapper = mapper;
    }

    public async Task<IEnumerable<AppointmentDto>> GetUpcomingAsync(DateTime? from = null)
    {
        var start = from ?? DateTime.UtcNow;
        return await _db.Appointments
            .Where(a => a.ScheduledAt >= start)
            .OrderBy(a => a.ScheduledAt)
            .ProjectTo<AppointmentDto>(_mapper.ConfigurationProvider)
            .ToListAsync();
    }

    public async Task<AppointmentDto?> GetByIdAsync(int id) => await _db.Appointments.Where(a => a.Id == id).ProjectTo<AppointmentDto>(_mapper.ConfigurationProvider).FirstOrDefaultAsync();

    public async Task<AppointmentDto> CreateAsync(CreateAppointmentRequest request)
    {
        // Basic availability check: no overlapping for same doctor at same time
        var overlap = await _db.Appointments.AnyAsync(a => a.DoctorId == request.DoctorId && a.ScheduledAt == request.ScheduledAt);
        if (overlap) throw new InvalidOperationException("Doctor already has appointment at that time.");
        var entity = _mapper.Map<Appointment>(request);
        entity.Status = "Scheduled";
        _db.Appointments.Add(entity);
        await _db.SaveChangesAsync();
        return _mapper.Map<AppointmentDto>(entity);
    }

    public async Task<bool> UpdateAsync(UpdateAppointmentRequest request)
    {
        var entity = await _db.Appointments.FindAsync(request.Id);
        if (entity == null) return false;
        // Map scalar props
        _mapper.Map(request, entity);
        await _db.SaveChangesAsync();
        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var entity = await _db.Appointments.FindAsync(id);
        if (entity == null) return false;
        _db.Appointments.Remove(entity);
        await _db.SaveChangesAsync();
        return true;
    }

    public async Task<IEnumerable<AppointmentDto>> GetForDoctorOnDateAsync(int doctorId, DateOnly date)
    {
        var start = date.ToDateTime(TimeOnly.MinValue);
        var end = date.ToDateTime(TimeOnly.MaxValue);
        return await _db.Appointments
            .Where(a => a.DoctorId == doctorId && a.ScheduledAt >= start && a.ScheduledAt <= end)
            .OrderBy(a => a.ScheduledAt)
            .ProjectTo<AppointmentDto>(_mapper.ConfigurationProvider)
            .ToListAsync();
    }
}