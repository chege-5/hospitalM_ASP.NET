using hospitalM.DTOs;

namespace hospitalM.Services.Interfaces;

public interface IAppointmentService
{
    Task<IEnumerable<AppointmentDto>> GetUpcomingAsync(DateTime? from = null);
    Task<IEnumerable<AppointmentDto>> GetForDoctorOnDateAsync(int doctorId, DateOnly date);
    Task<AppointmentDto?> GetByIdAsync(int id);
    Task<AppointmentDto> CreateAsync(CreateAppointmentRequest request);
    Task<bool> UpdateAsync(UpdateAppointmentRequest request);
    Task<bool> DeleteAsync(int id);
}