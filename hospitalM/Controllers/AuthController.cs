using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Authorization;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.EntityFrameworkCore;

namespace hospitalM.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly UserManager<IdentityUser> _userManager;
    private readonly SignInManager<IdentityUser> _signInManager;
    private readonly IConfiguration _config;
    private readonly RoleManager<IdentityRole> _roleManager;

    public AuthController(UserManager<IdentityUser> userManager, SignInManager<IdentityUser> signInManager, IConfiguration config, RoleManager<IdentityRole> roleManager)
    {
        _userManager = userManager;
        _signInManager = signInManager;
        _config = config;
        _roleManager = roleManager;
    }

    public record LoginRequest(string Email, string Password);
    public record RegisterRequest(string Email, string Password, string? Role,
        string? FirstName, string? LastName, string? Specialty, string? Phone);

    [HttpPost("login")]
    public async Task<ActionResult<object>> Login(LoginRequest request)
    {
        var user = await _userManager.FindByEmailAsync(request.Email);
        if (user == null) return Unauthorized();

        var result = await _signInManager.CheckPasswordSignInAsync(user, request.Password, false);
        if (!result.Succeeded) return Unauthorized();

        var roles = await _userManager.GetRolesAsync(user);
        var token = GenerateJwtToken(user, roles);
        var refresh = await IssueRefreshTokenAsync(user);
        return Ok(new { token, roles, refreshToken = refresh });
    }

    [HttpPost("register")]
    [AllowAnonymous]
    public async Task<ActionResult<object>> Register(RegisterRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Email) || string.IsNullOrWhiteSpace(request.Password))
            return BadRequest("Email and Password are required.");
        var existing = await _userManager.FindByEmailAsync(request.Email);
        if (existing != null) return BadRequest("Email already registered.");

        var user = new IdentityUser { UserName = request.Email, Email = request.Email, EmailConfirmed = true, PhoneNumber = request.Phone };
        var result = await _userManager.CreateAsync(user, request.Password);
        if (!result.Succeeded) return BadRequest(result.Errors);

        var role = string.IsNullOrWhiteSpace(request.Role) ? "Patient" : request.Role!;
        if (!(await _roleManager.RoleExistsAsync(role))) return BadRequest("Invalid role.");
        await _userManager.AddToRoleAsync(user, role);

        // Create profile entity
        var db = HttpContext.RequestServices.GetRequiredService<Data.ApplicationDbContext>();
        if (role == "Doctor")
        {
            db.Doctors.Add(new Models.Doctor
            {
                FirstName = request.FirstName ?? "Doctor",
                LastName = request.LastName ?? "User",
                Specialty = request.Specialty ?? "General",
                Email = request.Email,
                Phone = request.Phone,
                UserId = user.Id
            });
        }
        else // Patient or other
        {
            db.Patients.Add(new Models.Patient
            {
                FirstName = request.FirstName ?? "Patient",
                LastName = request.LastName ?? "User",
                Email = request.Email,
                Phone = request.Phone,
                UserId = user.Id
            });
        }
        await db.SaveChangesAsync();

        var roles = await _userManager.GetRolesAsync(user);
        var token = GenerateJwtToken(user, roles);
        var refresh = await IssueRefreshTokenAsync(user);
        return Ok(new { token, roles, refreshToken = refresh });
    }

    [HttpGet("me")]
    [Authorize]
    public async Task<ActionResult<object>> Me()
    {
        var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (userId == null) return Unauthorized();
        var user = await _userManager.FindByIdAsync(userId);
        if (user == null) return Unauthorized();
        var roles = await _userManager.GetRolesAsync(user);
        return Ok(new { user.Email, roles });
    }

    private string GenerateJwtToken(IdentityUser user, IList<string> roles)
    {
        var claims = new List<Claim>
        {
            new Claim(JwtRegisteredClaimNames.Sub, user.Id),
            new Claim(JwtRegisteredClaimNames.Email, user.Email ?? string.Empty),
            new Claim(ClaimTypes.NameIdentifier, user.Id)
        };
        claims.AddRange(roles.Select(r => new Claim(ClaimTypes.Role, r)));

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["Jwt:Key"]!));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
        var jwt = new JwtSecurityToken(claims: claims, expires: DateTime.UtcNow.AddMinutes(30), signingCredentials: creds);
        return new JwtSecurityTokenHandler().WriteToken(jwt);
    }

    private async Task<string> IssueRefreshTokenAsync(IdentityUser user)
    {
        var token = Convert.ToBase64String(Guid.NewGuid().ToByteArray());
        var rt = new Models.RefreshToken
        {
            Token = token,
            UserId = user.Id,
            Expires = DateTime.UtcNow.AddDays(7)
        };
        // Persist refresh token
        var db = HttpContext.RequestServices.GetRequiredService<Data.ApplicationDbContext>();
        db.RefreshTokens.Add(rt);
        await db.SaveChangesAsync();
        return token;
    }

    public record RefreshRequest(string RefreshToken);

    [HttpPost("refresh")]
    public async Task<ActionResult<object>> Refresh(RefreshRequest req)
    {
        var db = HttpContext.RequestServices.GetRequiredService<Data.ApplicationDbContext>();
        var stored = await db.RefreshTokens.FirstOrDefaultAsync(r => r.Token == req.RefreshToken);
        if (stored == null || !stored.IsActive) return Unauthorized();
        var user = await _userManager.FindByIdAsync(stored.UserId);
        if (user == null) return Unauthorized();
        var roles = await _userManager.GetRolesAsync(user);
        var newJwt = GenerateJwtToken(user, roles);
        return Ok(new { token = newJwt, roles });
    }
}