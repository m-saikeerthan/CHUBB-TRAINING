/*using System;
using System.Collections.Generic;

class Program
{
    public static void Main(string[] args)
    {
        List<Product> products = new List<Product>();

        // product collection
        products.Add(new Product { Id = 101, Name = "Laptop", Price = 55000m, Quantity = 10 });
        products.Add(new Product { Id = 102, Name = "Mouse", Price = 800m, Quantity = 25 });
        products.Add(new Product { Id = 103, Name = "Keyboard", Price = 1500m, Quantity = 15 });
        products.Add(new Product { Id = 104, Name = "Monitor", Price = 12000m, Quantity = 3 });
        products.Add(new Product { Id = 105, Name = "Webcam", Price = 3000m, Quantity = 2 });

        // add a new product to the collection
        int newId = 106;

        Product existingProduct = products.Find(p => p.Id == newId);

        if (existingProduct == null)
        {
            products.Add(new Product {Id = newId, Name = "Headset", Price = 2500m, Quantity = 5 });

            Console.WriteLine("Product added successfully.");
        }
        else
        {
            Console.WriteLine("Product ID already exists.");
        }

        // search for a product by Id
        int searchId = 103;
        Product foundProduct = products.Find(p => p.Id == searchId);
        if (foundProduct != null)
        {
            Console.WriteLine("Product found.");
        }
        else
        {
            Console.WriteLine("Product not found.");
        }

        // update the quantity of a product
        int updateId = 102;
        Product productToUpdate = products.Find(p => p.Id == updateId);
        if (productToUpdate != null)
        {
            productToUpdate.Quantity = 30;
            Console.WriteLine("Product quantity updated.");
        }
        else
        {
            Console.WriteLine("Product not found.");
        }

        // remove a product by Id
        int removeId = 104;
        Product productToRemove = products.Find(p => p.Id == removeId);
        if (productToRemove != null)
        {
            products.Remove(productToRemove);
            Console.WriteLine("Product removed.");
        }
        else
        {
            Console.WriteLine("Product not found.");
        }

        // display products with quantity below 5
        Console.WriteLine("Products with quantity below 5:");
        foreach (Product product in products)
        {
            if (product.Quantity < 5)
            {
                Console.WriteLine($"Id: {product.Id}, Name: {product.Name}, Price: {product.Price}, Quantity: {product.Quantity}");
            }
        }

        // Calculate the total inventory value ( Price * Quantity )
        decimal totalInventoryValue = 0;
        foreach (Product product in products)
        {
            totalInventoryValue += product.Price * product.Quantity;
        }
        Console.WriteLine($"Total Inventory Value: {totalInventoryValue}");

        // Display the most expensive product
        Product mostExpensiveProduct = null;
        decimal highestPrice = 0;
        foreach (Product product in products)
        {
            if (product.Price > highestPrice)
            {
                highestPrice = product.Price;
                mostExpensiveProduct = product;
            }
        }
        if (mostExpensiveProduct != null)
        {
            Console.WriteLine($"Most Expensive Product: Id: {mostExpensiveProduct.Id}, Name: {mostExpensiveProduct.Name}, Price: {mostExpensiveProduct.Price}, Quantity: {mostExpensiveProduct.Quantity}");
        }

    }

}*/


/*using System;
using System.Collections.Generic;

class Program
{
    public static void Main(string[] args)
    {
        Dictionary<string, List<Employee>> departments =
            new Dictionary<string, List<Employee>>();

        // Initialize IT department
        departments.Add("IT", new List<Employee>
        {
            new Employee { Id = 101, Name = "Rahul", Designation = "Developer" },
            new Employee { Id = 102, Name = "Priya", Designation = "Tester" },
            new Employee { Id = 103, Name = "Arjun", Designation = "Developer" }
        });

        // Initialize HR department
        departments.Add("HR", new List<Employee>
        {
            new Employee { Id = 104, Name = "Sneha", Designation = "HR Executive" },
            new Employee { Id = 105, Name = "Kiran", Designation = "HR Manager" }
        });

        // Initialize Operations department
        departments.Add("Operations", new List<Employee>
        {
            new Employee { Id = 106, Name = "Amit", Designation = "Coordinator" },
            new Employee { Id = 107, Name = "Neha", Designation = "Analyst" }
        });


        // 1. Add a new department
        string newDepartment = "Finance";

        if (!departments.ContainsKey(newDepartment))
        {
            departments.Add(newDepartment, new List<Employee>
            {
                new Employee { Id = 108, Name = "Anjali", Designation = "Accountant" },
                new Employee { Id = 109, Name = "Varun", Designation = "Manager" }
            });

            Console.WriteLine("Department added successfully.");
        }
        else
        {
            Console.WriteLine("Department already exists.");
        }


        // 2. Add an employee to an existing department
        string departmentName = "IT";

        Employee newEmployee = new Employee
        {
            Id = 110,
            Name = "Rohit",
            Designation = "Developer"
        };

        bool employeeExists = false;

        foreach (var department in departments)
        {
            foreach (Employee employee in department.Value)
            {
                if (employee.Id == newEmployee.Id)
                {
                    employeeExists = true;
                    break;
                }
            }

            if (employeeExists)
                break;
        }

        if (departments.ContainsKey(departmentName))
        {
            if (!employeeExists)
            {
                departments[departmentName].Add(newEmployee);
                Console.WriteLine("Employee added successfully.");
            }
            else
            {
                Console.WriteLine("Employee ID already exists.");
            }
        }
        else
        {
            Console.WriteLine("Department not found.");
        }


        // 3. Search for an employee across all departments by ID
        int searchId = 102;
        bool found = false;

        foreach (var department in departments)
        {
            foreach (Employee employee in department.Value)
            {
                if (employee.Id == searchId)
                {
                    Console.WriteLine("Employee found.");
                    Console.WriteLine("Name: " + employee.Name);
                    Console.WriteLine("Designation: " + employee.Designation);
                    Console.WriteLine("Department: " + department.Key);

                    found = true;
                    break;
                }
            }

            if (found)
                break;
        }

        if (!found)
        {
            Console.WriteLine("Employee not found.");
        }


        // 4. Transfer an employee from IT to HR
        int transferId = 103;

        Employee employeeToTransfer = null;

        foreach (Employee employee in departments["IT"])
        {
            if (employee.Id == transferId)
            {
                employeeToTransfer = employee;
                break;
            }
        }

        if (employeeToTransfer != null)
        {
            departments["IT"].Remove(employeeToTransfer);
            departments["HR"].Add(employeeToTransfer);

            Console.WriteLine("Employee transferred successfully.");
        }
        else
        {
            Console.WriteLine("Employee not found in IT department.");
        }


        // 5. Display employee count of each department
        Console.WriteLine("\nDepartment-wise Employee Count:");

        foreach (var department in departments)
        {
            Console.WriteLine(
                department.Key + ": " + department.Value.Count);
        }


        // 6. Identify the department with the highest employee count
        string highestDepartment = "";
        int highestCount = 0;

        foreach (var department in departments)
        {
            if (department.Value.Count > highestCount)
            {
                highestCount = department.Value.Count;
                highestDepartment = department.Key;
            }
        }

        Console.WriteLine("\nDepartment with highest employees: "
            + highestDepartment);

        Console.WriteLine("Employee Count: " + highestCount);


        // 7. Display total number of employees across all departments
        int totalEmployees = 0;

        foreach (var department in departments)
        {
            totalEmployees += department.Value.Count;
        }

        Console.WriteLine("\nTotal Employees: " + totalEmployees);


        // Display all departments and employees
        Console.WriteLine("\nFinal Department Details:");

        foreach (var department in departments)
        {
            Console.WriteLine("\nDepartment: " + department.Key);

            foreach (Employee employee in department.Value)
            {
                Console.WriteLine(
                    employee.Id + " - " +
                    employee.Name + " - " +
                    employee.Designation);
            }
        }
    }
}*/


/*using System;
using System.Collections.Generic;

class Program
{
    public static void Main(string[] args)
    {
        Queue<Ticket> pendingTickets = new Queue<Ticket>();
        Stack<Ticket> resolvedTickets = new Stack<Ticket>();

        // Initialize tickets
        pendingTickets.Enqueue(new Ticket
        {
            TicketId = 101,
            Description = "Password reset",
            Status = "Pending"
        });

        pendingTickets.Enqueue(new Ticket
        {
            TicketId = 102,
            Description = "Network issue",
            Status = "Pending"
        });

        pendingTickets.Enqueue(new Ticket
        {
            TicketId = 103,
            Description = "Software installation",
            Status = "Pending"
        });

        pendingTickets.Enqueue(new Ticket
        {
            TicketId = 104,
            Description = "Printer issue",
            Status = "Pending"
        });

        pendingTickets.Enqueue(new Ticket
        {
            TicketId = 105,
            Description = "Email configuration",
            Status = "Pending"
        });


        // 1. Add new tickets to the queue
        Ticket newTicket = new Ticket
        {
            TicketId = 106,
            Description = "Application error",
            Status = "Pending"
        };

        bool ticketExists = false;

        foreach (Ticket ticket in pendingTickets)
        {
            if (ticket.TicketId == newTicket.TicketId)
            {
                ticketExists = true;
                break;
            }
        }

        foreach (Ticket ticket in resolvedTickets)
        {
            if (ticket.TicketId == newTicket.TicketId)
            {
                ticketExists = true;
                break;
            }
        }

        if (!ticketExists)
        {
            pendingTickets.Enqueue(newTicket);
            Console.WriteLine("New ticket added successfully.");
        }
        else
        {
            Console.WriteLine("Ticket ID already exists.");
        }


        // 2, 3, 4. Process tickets in FIFO order,
        // change status to Resolved and move into Stack

        if (pendingTickets.Count > 0)
        {
            Ticket processedTicket = pendingTickets.Dequeue();

            processedTicket.Status = "Resolved";

            resolvedTickets.Push(processedTicket);

            Console.WriteLine("\nTicket processed successfully.");
            Console.WriteLine("Ticket ID: " + processedTicket.TicketId);
            Console.WriteLine("Status: " + processedTicket.Status);
        }


        // 5. Display all pending tickets
        Console.WriteLine("\nPending Tickets:");

        foreach (Ticket ticket in pendingTickets)
        {
            Console.WriteLine(
                ticket.TicketId + " - " +
                ticket.Description + " - " +
                ticket.Status);
        }


        // 6. Display most recently resolved ticket without removing it
        Console.WriteLine("\nMost Recently Resolved Ticket:");

        if (resolvedTickets.Count > 0)
        {
            Ticket recentTicket = resolvedTickets.Peek();

            Console.WriteLine(
                recentTicket.TicketId + " - " +
                recentTicket.Description + " - " +
                recentTicket.Status);
        }
        else
        {
            Console.WriteLine("No resolved tickets.");
        }


        // 7. Reopen the most recently resolved ticket
        Console.WriteLine("\nReopening Most Recently Resolved Ticket:");

        if (resolvedTickets.Count > 0)
        {
            Ticket reopenedTicket = resolvedTickets.Pop();

            reopenedTicket.Status = "Pending";

            pendingTickets.Enqueue(reopenedTicket);

            Console.WriteLine("Ticket reopened successfully.");
        }
        else
        {
            Console.WriteLine("No resolved tickets to reopen.");
        }


        // 8. Display pending and resolved ticket counts
        Console.WriteLine("\nTicket Counts:");

        Console.WriteLine("Pending Tickets: " + pendingTickets.Count);

        Console.WriteLine("Resolved Tickets: " + resolvedTickets.Count);
    }
}*/


/*using System;
using System.Collections.Generic;

class Program
{
    public static void Main(string[] args)
    {
        Dictionary<string, HashSet<string>> courses =
            new Dictionary<string, HashSet<string>>();

        // Initialize C# course
        courses.Add("C#", new HashSet<string>
        {
            "Rahul", "Priya", "Amit"
        });

        // Initialize Angular course
        courses.Add("Angular", new HashSet<string>
        {
            "Priya", "Sneha", "Rahul"
        });

        // Initialize SQL course
        courses.Add("SQL", new HashSet<string>
        {
            "Amit", "Kiran", "Sneha"
        });


        // 1. Register a new participant for an existing course
        string courseName = "C#";
        string participantName = "Varun";

        if (courses.ContainsKey(courseName))
        {
            if (courses[courseName].Add(participantName))
            {
                Console.WriteLine("Participant registered successfully.");
            }
            else
            {
                Console.WriteLine("Participant already registered.");
            }
        }
        else
        {
            Console.WriteLine("Course not found.");
        }


        // 2. Prevent duplicate registrations within a course
        string duplicateParticipant = "Rahul";

        if (courses["C#"].Add(duplicateParticipant))
        {
            Console.WriteLine("Participant registered successfully.");
        }
        else
        {
            Console.WriteLine("Duplicate registration prevented.");
        }


        // 3. Remove a participant from a course
        string removeParticipant = "Amit";

        if (courses["SQL"].Remove(removeParticipant))
        {
            Console.WriteLine("Participant removed successfully.");
        }
        else
        {
            Console.WriteLine("Participant not found.");
        }


        // 4. Display all unique participants across courses
        HashSet<string> allParticipants = new HashSet<string>();

        foreach (var course in courses)
        {
            allParticipants.UnionWith(course.Value);
        }

        Console.WriteLine("\nAll Unique Participants:");

        foreach (string participant in allParticipants)
        {
            Console.WriteLine(participant);
        }


        // 5. Identify participants attending both C# and Angular
        HashSet<string> commonParticipants = new HashSet<string>(
            courses["C#"]);

        commonParticipants.IntersectWith(courses["Angular"]);

        Console.WriteLine("\nParticipants attending both C# and Angular:");

        foreach (string participant in commonParticipants)
        {
            Console.WriteLine(participant);
        }


        // 6. Identify participants attending all three courses
        HashSet<string> allThreeCourses = new HashSet<string>(
            courses["C#"]);

        allThreeCourses.IntersectWith(courses["Angular"]);
        allThreeCourses.IntersectWith(courses["SQL"]);

        Console.WriteLine("\nParticipants attending all three courses:");

        foreach (string participant in allThreeCourses)
        {
            Console.WriteLine(participant);
        }


        // 7. Display course-wise participant count
        Console.WriteLine("\nCourse-wise Participant Count:");

        foreach (var course in courses)
        {
            Console.WriteLine(
                course.Key + ": " + course.Value.Count);
        }


        // 8. Calculate the total number of unique participants
        Console.WriteLine(
            "\nTotal Unique Participants: " + allParticipants.Count);
    }
}*/