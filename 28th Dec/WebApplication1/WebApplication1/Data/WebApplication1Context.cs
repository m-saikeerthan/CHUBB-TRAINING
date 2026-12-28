using Microsoft.EntityFrameworkCore;
using WebApplication1.Models;

public class WebApplication1Context(DbContextOptions<WebApplication1Context> options) : DbContext(options)
{
    public DbSet<WebApplication1.Models.Student> Student { get; set; } = default!;
    public DbSet<Course> Courses { get; set; }
}
