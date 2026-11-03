using Microsoft.EntityFrameworkCore;
using ComicStore.API.Models;

namespace ComicStore.API.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User> Users { get; set; }
    public DbSet<Comic> Comics { get; set; }
    public DbSet<Order> Orders { get; set; }
    public DbSet<OrderItem> OrderItems { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Rang buoc Email la duy nhat (Unique)
        modelBuilder.Entity<User>()
            .HasIndex(u => u.Email)
            .IsUnique();

        // Du lieu mau truyen tranh
        modelBuilder.Entity<Comic>().HasData(
            new Comic
            {
                Id = 1,
                Title = "One Piece Tập 1: Romance Dawn",
                Author = "Eiichiro Oda",
                Genre = "Shounen, Phiêu lưu",
                Price = 35000,
                Stock = 50,
                Description = "Khởi đầu cuộc hành trình vĩ đại tìm kiếm kho báu One Piece của Monkey D. Luffy.",
                CoverImage = "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80",
                CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
            },
            new Comic
            {
                Id = 2,
                Title = "Naruto Tập 1: Naruto Uzumaki",
                Author = "Masashi Kishimoto",
                Genre = "Ninja, Hành động",
                Price = 30000,
                Stock = 45,
                Description = "Cậu bé mồ côi Naruto mang trong mình phong ấn Cửu Vĩ hồ ly và ước mơ trở thành Hokage.",
                CoverImage = "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80",
                CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
            },
            new Comic
            {
                Id = 3,
                Title = "Doraemon Tập 1: Chú mèo máy đến từ tương lai",
                Author = "Fujiko F. Fujio",
                Genre = "Hài hước, Thiếu nhi",
                Price = 25000,
                Stock = 100,
                Description = "Những câu chuyện dễ thương và bảo bối thần kỳ của chú mèo máy Doraemon và Nobita.",
                CoverImage = "https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80",
                CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
            },
            new Comic
            {
                Id = 4,
                Title = "Dragon Ball Tập 1: Bulma và Son Goku",
                Author = "Akira Toriyama",
                Genre = "Võ thuật, Phiêu lưu",
                Price = 32000,
                Stock = 60,
                Description = "Gặp gỡ cậu bé kỳ lạ Son Goku có chiếc đuôi khỉ và chuyến đi săn tìm 7 viên ngọc rồng.",
                CoverImage = "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80",
                CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
            },
            new Comic
            {
                Id = 5,
                Title = "Thám tử lừng danh Conan Tập 1",
                Author = "Gosho Aoyama",
                Genre = "Trinh thám, Bí ẩn",
                Price = 30000,
                Stock = 80,
                Description = "Thám tử trung học Kudo Shinichi bị teo nhỏ và bắt đầu phá các vụ án hóc búa.",
                CoverImage = "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80",
                CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
            },
            new Comic
            {
                Id = 6,
                Title = "Attack on Titan Tập 1",
                Author = "Hajime Isayama",
                Genre = "Kỳ ảo, Sinh tồn",
                Price = 38000,
                Stock = 40,
                Description = "Cuộc chiến sinh tồn của nhân loại chống lại những sinh vật khổng lồ ngoài bức tường.",
                CoverImage = "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80",
                CreatedAt = new DateTime(2026, 1, 1, 0, 0, 0, DateTimeKind.Utc)
            }
        );
    }
}
