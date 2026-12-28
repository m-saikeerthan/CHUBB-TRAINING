/*
using System;
using System.Collections.Generic;
using System.Linq;

class Product
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Category { get; set; } = "";
    public decimal Price { get; set; }
    public int Quantity { get; set; }
}

class Program
{
    public static void Main(string[] args)
    {
        List<Product> products = new List<Product>()
        {
            new Product { Id = 101, Name = "Laptop", Category = "Electronics", Price = 55000, Quantity = 10 },
            new Product { Id = 102, Name = "Mouse", Category = "Accessories", Price = 800, Quantity = 20 },
            new Product { Id = 103, Name = "Keyboard", Category = "Accessories", Price = 1500, Quantity = 15 },
            new Product { Id = 104, Name = "Monitor", Category = "Electronics", Price = 12000, Quantity = 5 },
            new Product { Id = 105, Name = "Webcam", Category = "Accessories", Price = 3000, Quantity = 3 },
            new Product { Id = 106, Name = "Tablet", Category = "Electronics", Price = 25000, Quantity = 8 }
        };

        // 1. Products priced above 5000
        Console.WriteLine("Products above 5000:");

        var expensiveProducts = products.Where(p => p.Price > 5000);

        foreach (var p in expensiveProducts)
        {
            Console.WriteLine(p.Name + " - " + p.Price);
        }

        // 2. Display only product names
        Console.WriteLine("\nProduct Names:");

        var names = products.Select(p => p.Name);

        foreach (var name in names)
        {
            Console.WriteLine(name);
        }

        // 3. Sort by price in descending order
        Console.WriteLine("\nProducts sorted by price:");

        var sortedProducts = products.OrderByDescending(p => p.Price);

        foreach (var p in sortedProducts)
        {
            Console.WriteLine(p.Name + " - " + p.Price);
        }

        // 4. Three most expensive products
        Console.WriteLine("\nTop 3 Expensive Products:");

        var topThree = products.OrderByDescending(p => p.Price).Take(3);

        foreach (var p in topThree)
        {
            Console.WriteLine(p.Name + " - " + p.Price);
        }

        // 5. Group products by category
        Console.WriteLine("\nProducts grouped by category:");

        var groups = products.GroupBy(p => p.Category);

        foreach (var group in groups)
        {
            Console.WriteLine("Category: " + group.Key);

            foreach (var p in group)
            {
                Console.WriteLine(p.Name);
            }
        }

        // 6. Average product price
        Console.WriteLine("\nAverage Product Price:");

        decimal average = products.Average(p => p.Price);

        Console.WriteLine(average);

        // 7. Total inventory value
        Console.WriteLine("\nTotal Inventory Value:");

        decimal totalValue = products.Sum(p => p.Price * p.Quantity);

        Console.WriteLine(totalValue);

        // 8. Products with quantity below 5
        Console.WriteLine("\nProducts with quantity below 5:");

        var lowStock = products.Where(p => p.Quantity < 5);

        foreach (var p in lowStock)
        {
            Console.WriteLine(p.Name + " - " + p.Quantity);
        }
    }
}

*/



/*using System;

class Program
{
    // 1. Declare a delegate
    public delegate double DeliveryCharge(double distance);

    // 2. Create three calculation methods
    public static double StandardDelivery(double distance)
    {
        return distance * 10;
    }

    public static double ExpressDelivery(double distance)
    {
        return distance * 20;
    }

    public static double PremiumDelivery(double distance)
    {
        return distance * 30;
    }

    // 3. Method accepting distance and delegate
    public static void CalculateDelivery(
        double distance,
        DeliveryCharge charge,
        string deliveryType)
    {
        double total = charge(distance);

        Console.WriteLine(deliveryType + " Delivery: Rs. " + total);
    }

    public static void Main(string[] args)
    {
        double distance = 25;

        Console.WriteLine("Using Normal Methods:");

        // 4. Pass methods to the delegate
        CalculateDelivery(distance, StandardDelivery, "Standard");
        CalculateDelivery(distance, ExpressDelivery, "Express");
        CalculateDelivery(distance, PremiumDelivery, "Premium");

        Console.WriteLine("\nUsing Lambda Expressions:");

        // 5. Replace methods with lambda expressions
        DeliveryCharge standard = d => d * 10;
        DeliveryCharge express = d => d * 20;
        DeliveryCharge premium = d => d * 30;

        CalculateDelivery(distance, standard, "Standard");
        CalculateDelivery(distance, express, "Express");
        CalculateDelivery(distance, premium, "Premium");
    }
}
*/



/*using System;

class TemperatureSensor
{
    // Temperature property
    public double Temperature { get; set; }

    // Declare an event
    public event Action<double>? TemperatureExceeded;

    // Method to update temperature
    public void UpdateTemperature(double temperature)
    {
        Temperature = temperature;

        Console.WriteLine("\nCurrent Temperature: " + Temperature + "°C");

        if (Temperature > 40)
        {
            TemperatureExceeded?.Invoke(Temperature);
        }
    }
}

class Program
{
    // Subscriber method 1
    public static void SendAlert(double temperature)
    {
        Console.WriteLine("ALERT! Temperature exceeded 40°C: " + temperature);
    }

    // Subscriber method 2
    public static void LogTemperature(double temperature)
    {
        Console.WriteLine("Temperature logged: " + temperature + "°C");
    }

    public static void Main(string[] args)
    {
        TemperatureSensor sensor = new TemperatureSensor();

        // Subscribe both methods to the event
        sensor.TemperatureExceeded += SendAlert;
        sensor.TemperatureExceeded += LogTemperature;

        // Test temperatures
        sensor.UpdateTemperature(30);
        sensor.UpdateTemperature(38);
        sensor.UpdateTemperature(42);
        sensor.UpdateTemperature(45);

        // Unsubscribe SendAlert
        sensor.TemperatureExceeded -= SendAlert;

        Console.WriteLine("\nSendAlert unsubscribed!");

        // Update temperature again
        sensor.UpdateTemperature(50);
    }
}
*/



/*using System;
using System.Collections.Generic;
using System.Linq;

class Student
{
    public int StudentId { get; set; }
    public string Name { get; set; } = "";
    public int CourseId { get; set; }
}

class Course
{
    public int CourseId { get; set; }
    public string CourseName { get; set; } = "";
}

class Program
{
    public static void Main(string[] args)
    {
        // Student list
        List<Student> students = new List<Student>()
        {
            new Student { StudentId = 101, Name = "Rahul", CourseId = 1 },
            new Student { StudentId = 102, Name = "Priya", CourseId = 2 },
            new Student { StudentId = 103, Name = "Amit", CourseId = 1 },
            new Student { StudentId = 104, Name = "Sneha", CourseId = 3 },
            new Student { StudentId = 105, Name = "Kiran", CourseId = 5 }
        };

        // Course list
        List<Course> courses = new List<Course>()
        {
            new Course { CourseId = 1, CourseName = "C#" },
            new Course { CourseId = 2, CourseName = "Angular" },
            new Course { CourseId = 3, CourseName = "SQL" },
            new Course { CourseId = 4, CourseName = "Python" }
        };

        // 1. INNER JOIN
        Console.WriteLine("INNER JOIN:");

        var innerJoin = students.Join(
            courses,
            s => s.CourseId,
            c => c.CourseId,
            (s, c) => new
            {
                StudentName = s.Name,
                CourseName = c.CourseName
            }
        );

        foreach (var item in innerJoin)
        {
            Console.WriteLine(item.StudentName + " - " + item.CourseName);
        }

        // 2 and 3. LEFT JOIN
        Console.WriteLine("\nLEFT JOIN:");

        var leftJoin = students.GroupJoin(
            courses,
            s => s.CourseId,
            c => c.CourseId,
            (s, courseGroup) => new
            {
                StudentName = s.Name,
                Courses = courseGroup
            }
        )
        .SelectMany(
            x => x.Courses.DefaultIfEmpty(),
            (x, c) => new
            {
                StudentName = x.StudentName,
                CourseName = c == null ? "Not Assigned" : c.CourseName
            }
        );

        foreach (var item in leftJoin)
        {
            Console.WriteLine(item.StudentName + " - " + item.CourseName);
        }

        // 4. GROUP BY CourseId
        Console.WriteLine("\nSTUDENT COUNT BY COURSE ID:");

        var groups = students.GroupBy(s => s.CourseId);

        foreach (var group in groups)
        {
            Console.WriteLine(
                "Course ID: " + group.Key +
                " - Student Count: " + group.Count()
            );
        }
    }
}
*/



/*using System;

static class StringExtensions
{
    // 1. Count words
    public static int WordCount(this string text)
    {
        if (string.IsNullOrWhiteSpace(text))
        {
            return 0;
        }

        return text.Split(
            new char[] { ' ' },
            StringSplitOptions.RemoveEmptyEntries
        ).Length;
    }

    // 2. Reverse a string
    public static string ReverseText(this string text)
    {
        char[] characters = text.ToCharArray();

        Array.Reverse(characters);

        return new string(characters);
    }

    // 3. Check palindrome
    public static bool IsPalindrome(this string text)
    {
        string reversed = text.ReverseText();

        return text.Equals(
            reversed,
            StringComparison.OrdinalIgnoreCase
        );
    }

    // 4. Remove spaces
    public static string RemoveSpaces(this string text)
    {
        return text.Replace(" ", "");
    }
}

class Program
{
    public static void Main(string[] args)
    {
        string text = "Welcome to C Sharp";
        string word = "madam";

        // 1. Word Count
        Console.WriteLine("Word Count: " + text.WordCount());

        // 2. Reverse Text
        Console.WriteLine("Reversed Text: " + text.ReverseText());

        // 3. Palindrome
        Console.WriteLine("Is Palindrome: " + word.IsPalindrome());

        // 4. Remove Spaces
        Console.WriteLine("Without Spaces: " + text.RemoveSpaces());
    }
}
*/



/*using System;
using System.Collections.Generic;
using System.Linq;

class SupportTicket
{
    public int TicketId { get; set; }
    public string Description { get; set; } = "";
    public int Priority { get; set; }
    public string Status { get; set; } = "";
}

class Program
{
    public static void Main(string[] args)
    {
        // Initialize five tickets
        List<SupportTicket> tickets = new List<SupportTicket>()
        {
            new SupportTicket { TicketId = 101, Description = "System failure", Priority = 1, Status = "Open" },
            new SupportTicket { TicketId = 102, Description = "Network issue", Priority = 2, Status = "Open" },
            new SupportTicket { TicketId = 103, Description = "Software installation", Priority = 3, Status = "Closed" },
            new SupportTicket { TicketId = 104, Description = "Printer issue", Priority = 4, Status = "Open" },
            new SupportTicket { TicketId = 105, Description = "Database error", Priority = 5, Status = "Closed" }
        };

        // 1. Switch expression to classify priorities
        Console.WriteLine("TICKET CLASSIFICATIONS:");

        foreach (var ticket in tickets)
        {
            string classification = ticket.Priority switch
            {
                1 => "Critical",
                2 => "High",
                3 => "Medium",
                4 => "Low",
                _ => "Invalid"
            };

            Console.WriteLine(
                ticket.TicketId + " - " +
                ticket.Description + " - " +
                classification
            );
        }

        // 2. Property pattern matching
        Console.WriteLine("\nCRITICAL OPEN TICKETS:");

        foreach (var ticket in tickets)
        {
            if (ticket is { Priority: 1, Status: "Open" })
            {
                Console.WriteLine(
                    ticket.TicketId + " - " + ticket.Description
                );
            }
        }

        // 3. Null pattern matching
        Console.WriteLine("\nCHECKING MISSING TICKET:");

        SupportTicket? missingTicket =
            tickets.FirstOrDefault(t => t.TicketId == 999);

        if (missingTicket is null)
        {
            Console.WriteLine("Ticket not found.");
        }
        else
        {
            Console.WriteLine("Ticket found: " + missingTicket.Description);
        }
    }
}


*/



/*using System;

// Custom exception
class InsufficientStockException : Exception
{
    public InsufficientStockException(string message)
        : base(message)
    {
    }
}

// Product class
class Product
{
    public int AvailableStock { get; set; } = 20;

    public void Purchase(int quantity)
    {
        // Check invalid quantity
        if (quantity <= 0)
        {
            throw new ArgumentException(
                "Quantity must be greater than zero."
            );
        }

        // Check available stock
        if (quantity > AvailableStock)
        {
            throw new InsufficientStockException(
                "Insufficient stock available."
            );
        }

        // Reduce stock
        AvailableStock -= quantity;

        Console.WriteLine("Order successful!");
        Console.WriteLine("Purchased Quantity: " + quantity);
        Console.WriteLine("Remaining Stock: " + AvailableStock);
    }
}

class Program
{
    public static void Main(string[] args)
    {
        Product product = new Product();

        Console.WriteLine("Available Stock: " + product.AvailableStock);
        Console.Write("Enter quantity to purchase: ");

        try
        {
            // Convert user input to integer
            int quantity = Convert.ToInt32(Console.ReadLine());

            product.Purchase(quantity);
        }
        catch (FormatException)
        {
            Console.WriteLine("Invalid input! Please enter a number.");
        }
        catch (ArgumentException ex)
        {
            Console.WriteLine("Invalid quantity: " + ex.Message);
        }
        catch (InsufficientStockException ex)
        {
            Console.WriteLine("Stock Error: " + ex.Message);
        }
        finally
        {
            Console.WriteLine("Order processing completed");
        }
    }
}
*/