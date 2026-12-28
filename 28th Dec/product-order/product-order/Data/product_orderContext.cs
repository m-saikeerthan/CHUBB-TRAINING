using Microsoft.EntityFrameworkCore;
using product_order.Models;
public class product_orderContext(DbContextOptions<product_orderContext> options) : DbContext(options)
{
    public DbSet<product_order.Models.Product> Product { get; set; } = default!;
    public DbSet<product_order.Models.Order> Order { get; set; }

}