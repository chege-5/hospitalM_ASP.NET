using AutoMapper;
using AutoMapper.QueryableExtensions;
using Microsoft.EntityFrameworkCore;
using hospitalM.Data;
using hospitalM.DTOs;
using hospitalM.Services.Interfaces;
using hospitalM.Models;

namespace hospitalM.Services;

public class PatientService : IPatientService
{
    private readonly ApplicationDbContext _db;
    private readonly IMapper _mapper;

    public PatientService(ApplicationDbContext db, IMapper mapper)
    {
        _db = db;
        _mapper = mapper;
    }

    public async Task<IEnumerable<PatientDto>> GetAllAsync()
    {
        return await _db.Patients
            .OrderBy(p => p.LastName)
            .ProjectTo<PatientDto>(_mapper.ConfigurationProvider)
            .ToListAsync();
    }

    public async Task<PatientDto?> GetByIdAsync(int id)
    {
        return await _db.Patients
            .Where(p => p.Id == id)
            .ProjectTo<PatientDto>(_mapper.ConfigurationProvider)
            .FirstOrDefaultAsync();
    }

    public async Task<PatientDto> CreateAsync(CreatePatientRequest request)
    {
        var patient = _mapper.Map<Patient>(request);
        _db.Patients.Add(patient);
        await _db.SaveChangesAsync();
        return _mapper.Map<PatientDto>(patient);
    }

    public async Task<bool> UpdateAsync(UpdatePatientRequest request)
    {
        var patient = await _db.Patients.FindAsync(request.Id);
        if (patient == null) return false;
        _mapper.Map(request, patient);
        await _db.SaveChangesAsync();
        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var patient = await _db.Patients.FindAsync(id);
        if (patient == null) return false;
        _db.Patients.Remove(patient);
        await _db.SaveChangesAsync();
        return true;
    }

    public async Task<PagedResult<PatientDto>> GetPagedAsync(int page, int pageSize, string? search = null)
    {
        if (page < 1) page = 1;
        if (pageSize < 1) pageSize = 10;
        var query = _db.Patients.AsQueryable();
        if (!string.IsNullOrWhiteSpace(search))
        {
            var term = search.ToLower();
            query = query.Where(p => p.FirstName.ToLower().Contains(term) || p.LastName.ToLower().Contains(term));
        }
        var total = await query.CountAsync();
        var items = await query
            .OrderBy(p => p.LastName)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ProjectTo<PatientDto>(_mapper.ConfigurationProvider)
            .ToListAsync();
        return new PagedResult<PatientDto>
        {
            Items = items,
            Page = page,
            PageSize = pageSize,
            TotalCount = total
        };
    }
}