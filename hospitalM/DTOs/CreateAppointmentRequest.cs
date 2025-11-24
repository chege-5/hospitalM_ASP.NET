using System.ComponentModel.DataAnnotations;

namespace hospitalM.DTOs;

public class CreateAppointmentRequest
{
    [Required] public int PatientId { get; set; }
    [Required] public int DoctorId { get; set; }
    [Required] public DateTime ScheduledAt { get; set; }
    [MaxLength(1000)] public string? Notes { get; set; }
}