using System.ComponentModel.DataAnnotations;

namespace hospitalM.DTOs;

public class CreatePatientRequest
{
    [Required, MaxLength(100)]
    public string FirstName { get; set; } = null!;
    [Required, MaxLength(100)]
    public string LastName { get; set; } = null!;
    [EmailAddress]
    public string? Email { get; set; }
    [Phone]
    public string? Phone { get; set; }
    public DateOnly? DateOfBirth { get; set; }
    [MaxLength(200)]
    public string? Address { get; set; }
    public string? Gender { get; set; }
    public string? EmergencyContactName { get; set; }
    public string? EmergencyContactPhone { get; set; }
}