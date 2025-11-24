namespace hospitalM.Models;

public class Doctor : BaseEntity
{
    public string FirstName { get; set; } = null!;
    public string LastName { get; set; } = null!;
    public string Specialty { get; set; } = null!;
    public string? Email { get; set; }
    public string? Phone { get; set; }
    public string? UserId { get; set; } // IdentityUser link
    public ICollection<Appointment> Appointments { get; set; } = new List<Appointment>();
}
