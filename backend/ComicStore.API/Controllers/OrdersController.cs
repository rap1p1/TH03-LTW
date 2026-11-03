using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ComicStore.API.Data;
using ComicStore.API.Models;

namespace ComicStore.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdersController : ControllerBase
{
    private readonly AppDbContext _db;

    public OrdersController(AppDbContext db)
    {
        _db = db;
    }

    // GET: api/orders - Lay tat ca don hang
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var orders = await _db.Orders
            .Include(o => o.Items)
            .ThenInclude(i => i.Comic)
            .OrderByDescending(o => o.CreatedAt)
            .ToListAsync();
        return Ok(orders);
    }

    // GET: api/orders/5 - Lay don hang theo ID
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var order = await _db.Orders
            .Include(o => o.Items)
            .ThenInclude(i => i.Comic)
            .FirstOrDefaultAsync(o => o.Id == id);

        if (order == null) return NotFound(new { message = "Không tìm thấy đơn hàng" });
        return Ok(order);
    }

    // POST: api/orders - Tao don hang moi
    [HttpPost]
    public async Task<IActionResult> Create([FromBody] Order order)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);
        order.CreatedAt = DateTime.UtcNow;
        _db.Orders.Add(order);
        await _db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = order.Id }, order);
    }

    // PUT: api/orders/5/status - Cap nhat trang thai don hang
    [HttpPut("{id}/status")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] string status)
    {
        var order = await _db.Orders.FindAsync(id);
        if (order == null) return NotFound(new { message = "Không tìm thấy đơn hàng" });
        order.Status = status;
        await _db.SaveChangesAsync();
        return Ok(order);
    }

    // DELETE: api/orders/5 - Xoa don hang
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var order = await _db.Orders.FindAsync(id);
        if (order == null) return NotFound(new { message = "Không tìm thấy đơn hàng" });
        _db.Orders.Remove(order);
        await _db.SaveChangesAsync();
        return Ok(new { message = "Đã xóa đơn hàng", id });
    }
}
