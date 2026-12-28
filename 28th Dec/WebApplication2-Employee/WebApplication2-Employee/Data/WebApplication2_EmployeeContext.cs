using Microsoft.EntityFrameworkCore;

public class WebApplication2_EmployeeContext(DbContextOptions<WebApplication2_EmployeeContext> options) : DbContext(options)
{
    public DbSet<WebApplication2_Employee.Models.Employee> Employee { get; set; } = default!;
}
