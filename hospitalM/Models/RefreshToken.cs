using System.ComponentModel.DataAnnotations;

namespace hospitalM.Models;

public class RefreshToken : BaseEntity
{
    [Required] public string Token { get; set; } = null!;
    [Required] public string UserId { get; set; } = null!;
    public DateTime Expires { get; set; }
    public DateTime? RevokedAt { get; set; }
    public bool IsActive => RevokedAt == null && DateTime.UtcNow < Expires;
}