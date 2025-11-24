using hospitalM.DTOs;

namespace hospitalM.Services.Interfaces;

public interface IPatientService
{
    Task<IEnumerable<PatientDto>> GetAllAsync();
    Task<PagedResult<PatientDto>> GetPagedAsync(int page, int pageSize, string? search = null);
    Task<PatientDto?> GetByIdAsync(int id);
    Task<PatientDto> CreateAsync(CreatePatientRequest request);
    Task<bool> UpdateAsync(UpdatePatientRequest request);
    Task<bool> DeleteAsync(int id);
}