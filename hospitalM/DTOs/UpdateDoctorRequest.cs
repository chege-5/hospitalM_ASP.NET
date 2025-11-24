using System.ComponentModel.DataAnnotations;

namespace hospitalM.DTOs;

public class UpdateDoctorRequest : CreateDoctorRequest
{
    [Required] public int Id { get; set; }
}