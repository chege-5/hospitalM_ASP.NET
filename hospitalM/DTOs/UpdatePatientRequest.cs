using System.ComponentModel.DataAnnotations;

namespace hospitalM.DTOs;

public class UpdatePatientRequest : CreatePatientRequest
{
    [Required]
    public int Id { get; set; }
}