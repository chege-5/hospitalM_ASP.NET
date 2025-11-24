using AutoMapper;
using AutoMapper.QueryableExtensions;
using Microsoft.EntityFrameworkCore;
using hospitalM.Data;
using hospitalM.DTOs;
using hospitalM.Models;
using hospitalM.Services.Interfaces;

namespace hospitalM.Services;

public class DoctorService : IDoctorService
{
    private readonly ApplicationDbContext _db;
    private readonly IMapper _mapper;

    public DoctorService(ApplicationDbContext db, IMapper mapper)
    {
        _db = db;
        _mapper = mapper;
    }

    public async Task<IEnumerable<DoctorDto>> GetAllAsync() => await _db.Doctors.OrderBy(d => d.LastName).ProjectTo<DoctorDto>(_mapper.ConfigurationProvider).ToListAsync();

    public async Task<DoctorDto?> GetByIdAsync(int id) => await _db.Doctors.Where(d => d.Id == id).ProjectTo<DoctorDto>(_mapper.ConfigurationProvider).FirstOrDefaultAsync();

    public async Task<DoctorDto> CreateAsync(CreateDoctorRequest request)
    {
        var entity = _mapper.Map<Doctor>(request);
        _db.Doctors.Add(entity);
        await _db.SaveChangesAsync();
        return _mapper.Map<DoctorDto>(entity);
    }

    public async Task<bool> UpdateAsync(UpdateDoctorRequest request)
    {
        var entity = await _db.Doctors.FindAsync(request.Id);
        if (entity == null) return false;
        _mapper.Map(request, entity);
        await _db.SaveChangesAsync();
        return true;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var entity = await _db.Doctors.FindAsync(id);
        if (entity == null) return false;
        _db.Doctors.Remove(entity);
        await _db.SaveChangesAsync();
        return true;
    }
}