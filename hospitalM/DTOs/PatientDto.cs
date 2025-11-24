namespace hospitalM.DTOs;

public record PatientDto(int Id, string FirstName, string LastName, string? Email, string? Phone, DateOnly? DateOfBirth, string? Address, string? Gender, string? EmergencyContactName, string? EmergencyContactPhone);
