using hospitalM.DTOs;

namespace hospitalM.Services.Interfaces;

public interface IDoctorService
{
    Task<IEnumerable<DoctorDto>> GetAllAsync();
    Task<DoctorDto?> GetByIdAsync(int id);
    Task<DoctorDto> CreateAsync(CreateDoctorRequest request);
    Task<bool> UpdateAsync(UpdateDoctorRequest request);
    Task<bool> DeleteAsync(int id);
}