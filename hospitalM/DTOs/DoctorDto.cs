namespace hospitalM.DTOs;

public record DoctorDto(int Id, string FirstName, string LastName, string Specialty, string? Email, string? Phone);
