using System.ComponentModel.DataAnnotations;

namespace WebApplication2_Employee.Models
{
    public class Employee
    {
        [Key]
        public int EMP_ID { get; set; }
        public string Emp_Name { get; set; } = string.Empty;
        public string Department { get; set; } = string.Empty;
        public string Address { get; set; } = string.Empty;
        public double Salary { get; set; }
    }
}