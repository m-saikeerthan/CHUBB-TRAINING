namespace WebApplication1.Models
{
    public class Student
    {
        public int Id { get; set; }
        public String FirstName { get; set; }
        public String LastName { get; set; }
        public String Address { get; set; }
        public int PhoneNumber { get; set; }
        public int? CourseId { get; set; }
        public virtual Course? Course { get; set; }
    }
}
