using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ComicStore.API.Data;
using ComicStore.API.DTOs;
using ComicStore.API.Models;
using ComicStore.API.Services;
using System.Security.Claims;

namespace ComicStore.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly IPasswordHasher _hasher;
    private readonly IJwtService _jwtService;

    public AuthController(AppDbContext context, IPasswordHasher hasher, IJwtService jwtService)
    {
        _context = context;
        _hasher = hasher;
        _jwtService = jwtService;
    }

    /// <summary>
    /// Đăng ký tài khoản mới: Validate dữ liệu, lưu thông tin user vào DB (mật khẩu đã hash)
    /// </summary>
    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterDto dto)
    {
        // 1. Validate du lieu tu ModelState (Data Annotations)
        if (!ModelState.IsValid)
        {
            var errors = ModelState.Values
                .SelectMany(v => v.Errors)
                .Select(e => e.ErrorMessage)
                .ToList();
            return BadRequest(new { message = string.Join("; ", errors), errors });
        }

        var normalizedEmail = dto.Email.Trim().ToLower();

        // 2. Query DB kiem tra email da ton tai chua
        var exists = await _context.Users.AnyAsync(u => u.Email.ToLower() == normalizedEmail);
        if (exists)
        {
            return BadRequest(new { message = "Email này đã được sử dụng. Vui lòng chọn email khác!" });
        }

        // 3. Hash mat khau an toan truoc khi luu vao DB
        var passwordHash = _hasher.Hash(dto.Password);

        var user = new User
        {
            FullName = dto.FullName.Trim(),
            Email = normalizedEmail,
            PasswordHash = passwordHash,
            Role = "User",
            Phone = dto.Phone?.Trim(),
            Address = dto.Address?.Trim(),
            CreatedAt = DateTime.UtcNow
        };

        // 4. Luu user vao Database
        _context.Users.Add(user);
        await _context.SaveChangesAsync();

        // 5. Tao token va tra ve ket qua
        var token = _jwtService.GenerateToken(user);

        var userDto = new UserDto
        {
            Id = user.Id,
            Email = user.Email,
            FullName = user.FullName,
            Role = user.Role,
            Phone = user.Phone,
            Address = user.Address,
            CreatedAt = user.CreatedAt
        };

        return StatusCode(201, new AuthResponseDto
        {
            Token = token,
            User = userDto,
            Message = "Đăng ký tài khoản thành công!"
        });
    }

    /// <summary>
    /// Đăng nhập: Query DB để lấy user và kiểm tra thông tin user (verify password)
    /// </summary>
    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginDto dto)
    {
        // 1. Validate du lieu
        if (!ModelState.IsValid)
        {
            var errors = ModelState.Values
                .SelectMany(v => v.Errors)
                .Select(e => e.ErrorMessage)
                .ToList();
            return BadRequest(new { message = string.Join("; ", errors), errors });
        }

        var normalizedEmail = dto.Email.Trim().ToLower();

        // 2. Query DB de tim user theo Email
        var user = await _context.Users.FirstOrDefaultAsync(u => u.Email.ToLower() == normalizedEmail);

        // 3. Kiem tra user co ton tai khong va verify mat khau hash
        if (user == null || !_hasher.Verify(dto.Password, user.PasswordHash))
        {
            return Unauthorized(new { message = "Email hoặc mật khẩu không chính xác!" });
        }

        // 4. Tao token dang nhap
        var token = _jwtService.GenerateToken(user);

        var userDto = new UserDto
        {
            Id = user.Id,
            Email = user.Email,
            FullName = user.FullName,
            Role = user.Role,
            Phone = user.Phone,
            Address = user.Address,
            CreatedAt = user.CreatedAt
        };

        return Ok(new AuthResponseDto
        {
            Token = token,
            User = userDto,
            Message = "Đăng nhập thành công!"
        });
    }

    /// <summary>
    /// Lấy thông tin user hiện tại qua ID hoặc email
    /// </summary>
    [HttpGet("me")]
    public async Task<IActionResult> GetCurrentUser([FromQuery] string? email)
    {
        string? targetEmail = email;

        // Neu co User claim tu Token
        if (string.IsNullOrEmpty(targetEmail) && User.Identity?.IsAuthenticated == true)
        {
            targetEmail = User.FindFirstValue(ClaimTypes.Email);
        }

        if (string.IsNullOrEmpty(targetEmail))
        {
            // Neu khong truyen email va khong co token, lay user dau tien lam vi du
            var first = await _context.Users.FirstOrDefaultAsync();
            if (first == null) return NotFound(new { message = "Chưa có người dùng nào trong DB" });
            return Ok(new UserDto
            {
                Id = first.Id,
                Email = first.Email,
                FullName = first.FullName,
                Role = first.Role,
                Phone = first.Phone,
                Address = first.Address,
                CreatedAt = first.CreatedAt
            });
        }

        var user = await _context.Users.FirstOrDefaultAsync(u => u.Email.ToLower() == targetEmail.ToLower());
        if (user == null) return NotFound(new { message = "Không tìm thấy người dùng" });

        return Ok(new UserDto
        {
            Id = user.Id,
            Email = user.Email,
            FullName = user.FullName,
            Role = user.Role,
            Phone = user.Phone,
            Address = user.Address,
            CreatedAt = user.CreatedAt
        });
    }

    /// <summary>
    /// Lấy danh sách tất cả người dùng trong hệ thống (chỉ hiển thị thông tin an toàn)
    /// </summary>
    [HttpGet("users")]
    public async Task<IActionResult> GetAllUsers()
    {
        var users = await _context.Users
            .Select(u => new UserDto
            {
                Id = u.Id,
                Email = u.Email,
                FullName = u.FullName,
                Role = u.Role,
                Phone = u.Phone,
                Address = u.Address,
                CreatedAt = u.CreatedAt
            })
            .ToListAsync();

        return Ok(users);
    }
}
