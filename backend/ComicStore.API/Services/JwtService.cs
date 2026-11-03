using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using ComicStore.API.Models;
using Microsoft.IdentityModel.Tokens;

namespace ComicStore.API.Services;

public interface IJwtService
{
    string GenerateToken(User user);
}

public class JwtService : IJwtService
{
    private readonly IConfiguration _config;

    public JwtService(IConfiguration config)
    {
        _config = config;
    }

    public string GenerateToken(User user)
    {
        var keyStr = _config["Jwt:Key"] ?? "ComicStore_SuperSecretKey_ForJWT_2026_SecureKey_MustBeLongEnough!";
        var issuer = _config["Jwt:Issuer"] ?? "ComicStoreAPI";
        var audience = _config["Jwt:Audience"] ?? "ComicStoreApp";
        var days = int.TryParse(_config["Jwt:ExpiresInDays"], out var d) ? d : 7;

        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(keyStr));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Email, user.Email),
            new Claim(ClaimTypes.Name, user.FullName),
            new Claim(ClaimTypes.Role, user.Role),
            new Claim("Role", user.Role),
            new Claim("FullName", user.FullName)
        };

        var token = new JwtSecurityToken(
            issuer: issuer,
            audience: audience,
            claims: claims,
            expires: DateTime.UtcNow.AddDays(days),
            signingCredentials: creds
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
