using ComicStore.API.Models;
using ComicStore.API.Services;
using Microsoft.EntityFrameworkCore;

namespace ComicStore.API.Data;

public static class DbInitializer
{
    public static void Initialize(AppDbContext context, IPasswordHasher hasher)
    {
        // Dam bao database duoc tao
        context.Database.EnsureCreated();

        // Seed users neu chua co
        if (!context.Users.Any())
        {
            var users = new List<User>
            {
                new User
                {
                    Email = "admin@comicstore.com",
                    FullName = "Quản trị viên hệ thống",
                    PasswordHash = hasher.Hash("Admin@123"),
                    Role = "Admin",
                    Phone = "0987654321",
                    Address = "Hà Nội, Việt Nam",
                    CreatedAt = DateTime.UtcNow
                },
                new User
                {
                    Email = "user@comicstore.com",
                    FullName = "Nguyễn Văn A (Khách hàng mẫu)",
                    PasswordHash = hasher.Hash("User@123"),
                    Role = "User",
                    Phone = "0912345678",
                    Address = "TP. Hồ Chí Minh, Việt Nam",
                    CreatedAt = DateTime.UtcNow
                }
            };

            context.Users.AddRange(users);
            context.SaveChanges();
        }
    }
}
