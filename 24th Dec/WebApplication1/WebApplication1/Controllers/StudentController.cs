/*using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    public class StudentController : Controller
    {
        public string Index()
        {
            return "This is an index page";
        }

        public string FirstName()
        {
            return "Ritu";
        }

        public string LastName()
        {
            return "Moghekar";
        }
    }
}
*/

/*using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    public class StudentController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }

        public IActionResult FirstName()
        {
            return View();
        }

        public IActionResult LastName()
        {
            return View();
        }
}
}*/


/*using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    public class StudentController : Controller
    {
        public IActionResult Index()
        {
            ViewData["Name"] = "Rahul";
            ViewData["Age"] = 22;
            ViewData["Course"]= "Computer Science";
            ViewData["Marks"] = 85;
            return View();
        }

    }
}*/


/*using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    public class StudentController : Controller
    {
        public IActionResult Index()
        {
            List<string> students = new List<string>
            {
                "Rahul",
                "Priya",
                "Amit",
                "Sneha"
            };
            ViewData["Students"] = students;

            return View();
        }

    }
}*/


/*using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    public class StudentController : Controller
    {
        public IActionResult Index()
        {
            ViewBag.Name = "Rahul";
            ViewBag.Age = 22;
            ViewBag.Course = "Computer Science";
            ViewBag.Marks = 85;

            return View();
        }

    }
}*/


/*using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    public class StudentController : Controller
    {
        public IActionResult Index()
        {
            List<string> students = new List<string>
            {
                "Rahul",
                "Priya",
                "Amit",
                "Sneha"
            };
            ViewBag.Students = students;

            return View();
        }

    }
}*/


/*using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    public class StudentController : Controller
    {
        public IActionResult Index()
        {
            ViewData["Name"] = "Rahul";
            ViewBag.Course = "C#";
            TempData["Message"]= "Student registered successfully";

            return RedirectToAction("Details");
        }

        public IActionResult Details()
        {
            return View();
        }

    }
}*/


using Microsoft.AspNetCore.Mvc;
using WebApplication1.Models;

namespace WebApplication1.Controllers
{
    public class StudentController : Controller
    {
        public IActionResult Index()
        {
            Student student = new Student
            {
                Id = 101,
                Name = "Rahul",
                Course = "C#",
                Marks = 85
            };

            return View(student);
        }

    }
}