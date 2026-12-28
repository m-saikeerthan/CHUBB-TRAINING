using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApplication2_Employee.Models;

[Route("api/[controller]")]
[ApiController]
public class EmployeesController : ControllerBase
{
    private readonly WebApplication2_EmployeeContext _context;
    public EmployeesController(WebApplication2_EmployeeContext context)
    {
        _context = context;
    }

    // GET: api/Employee
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Employee>>> GetEmployee()
    {
        return await _context.Employee.ToListAsync();
    }

    // GET: api/Employee/5
    [HttpGet("{emp_id}")]
    public async Task<ActionResult<Employee>> GetEmployee(int emp_id)
    {
        var employee = await _context.Employee.FindAsync(emp_id);

        if (employee == null)
        {
            return NotFound();
        }

        return employee;
    }

    // PUT: api/Employee/5
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPut("{emp_id}")]
    public async Task<IActionResult> PutEmployee(int? emp_id, Employee employee)
    {
        if (emp_id != employee.EMP_ID)
        {
            return BadRequest();
        }

        _context.Entry(employee).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!EmployeeExists(emp_id))
            {
                return NotFound();
            }
            else
            {
                throw;
            }
        }

        return NoContent();
    }

    // POST: api/Employee
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPost]
    public async Task<ActionResult<Employee>> PostEmployee(Employee employee)
    {
        _context.Employee.Add(employee);
        await _context.SaveChangesAsync();

        return CreatedAtAction("GetEmployee", new { emp_id = employee.EMP_ID }, employee);
    }

    // DELETE: api/Employee/5
    [HttpDelete("{emp_id}")]
    public async Task<IActionResult> DeleteEmployee(int? emp_id)
    {
        var employee = await _context.Employee.FindAsync(emp_id);
        if (employee == null)
        {
            return NotFound();
        }

        _context.Employee.Remove(employee);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool EmployeeExists(int? emp_id)
    {
        return _context.Employee.Any(e => e.EMP_ID == emp_id);
    }
}
