using System.ComponentModel.DataAnnotations;

namespace hospitalM.DTOs;

public class UpdateAppointmentRequest : CreateAppointmentRequest
{
    [Required] public int Id { get; set; }
    [Required] public string Status { get; set; } = "Scheduled";
}