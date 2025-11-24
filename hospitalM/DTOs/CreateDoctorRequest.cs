using System.ComponentModel.DataAnnotations;

namespace hospitalM.DTOs;

public class CreateDoctorRequest
{
    [Required, MaxLength(100)] public string FirstName { get; set; } = null!;
    [Required, MaxLength(100)] public string LastName { get; set; } = null!;
    [Required, MaxLength(120)] public string Specialty { get; set; } = null!;
    [EmailAddress] public string? Email { get; set; }
    [Phone] public string? Phone { get; set; }
}