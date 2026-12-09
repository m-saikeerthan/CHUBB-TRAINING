CREATE DATABASE CompanyDB;
USE CompanyDB;

CREATE TABLE Departments(
	DepartmentID INT PRIMARY KEY IDENTITY(1,1),
	DepartmentName VARCHAR(100) NOT NULL UNIQUE,
	Manager VARCHAR(100)
);

CREATE TABLE Employees (
	EmployeeID INT PRIMARY KEY IDENTITY(1,1),
	EmployeeName VARCHAR(100) NOT NULL,
	Salary DECIMAL(10,2),
	DepartmentID INT NOT NULL,
	FOREIGN KEY (DepartmentID)
	REFERENCES Departments (DepartmentID)
);

CREATE TABLE Skills(
	SkillID INT PRIMARY KEY IDENTITY(1,1),
	SKillName VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE EmployeeSkills(
	EmployeeID INT,
	SKillID INT,

	PRIMARY KEY (EmployeeID, SKillID),

	FOREIGN KEY (EmployeeID)
	REFERENCES Employees(EmployeeID),

	FOREIGN KEY (SkillID)
	REFERENCES  Skills(SkillID)
);

INSERT INTO Departments (DepartmentName, Manager)
VALUES
('IT', 'Suresh'),
('HR', 'Ramesh'),
('Finance', 'Rajesh'),
('Sales', 'Mahesh');

INSERT INTO Employees
(EmployeeName, Salary, DepartmentID)
VALUES
('Rahul', 65000, 1),
('Priya', 45000, 2),
('Arjun', 85000, 1),
('Sneha', 55000, 3),
('Neha', 75000, 1),
('Vikram', 40000, 4),
('Amit', 60000, 3),
('Sara', 48000, 2);

INSERT INTO Skills (SkillName)
VALUES
('C#'),
('SQL'),
('Java'),
('Python'),
('Excel'),
('Accounting'),
('Recruitment');

INSERT INTO EmployeeSkills
(EmployeeID, SkillID)
VALUES
(1, 1),
(1, 2),
(2, 5),
(2, 7),
(3, 3),
(3, 2),
(4, 5),
(4, 6),
(5, 4),
(5, 2);

SELECT * FROM  Departments;
SELECT * FROM Employees;
SELECT * FROM  Skills;
SELECT * FROM  EmployeeSkills;

CREATE DATABASE ShoppingDB;
USE ShoppingDB;

CREATE TABLE Customers (
    CustomerID INT PRIMARY KEY,
    CustomerName VARCHAR(100) NOT NULL,
    Email VARCHAR(100) UNIQUE,
    City VARCHAR(50)
);

CREATE TABLE Orders (
    OrderID INT PRIMARY KEY,
    CustomerID INT,
    OrderDate DATE,
    Amount DECIMAL(10, 2),
    FOREIGN KEY (CustomerID) REFERENCES Customers(CustomerID)
);

INSERT INTO Customers (CustomerID, CustomerName, Email, City) VALUES
(1, 'Kiran', 'kiran@example.com', 'Hyderabad'),
(2, 'Meera', 'meera@example.com', 'Mumbai'),
(3, 'David', 'david@example.com', 'Bangalore'),
(4, 'Farhan', 'farhan@example.com', 'Delhi'),
(5, 'Kavya', 'kavya@example.com', 'Chennai');

INSERT INTO Orders (OrderID, CustomerID, OrderDate, Amount) VALUES
(101, 1, '2026-12-01', 15000),
(102, 2, '2026-12-02', 8500),
(103, 1, '2026-12-03', 22000),
(104, 3, '2026-12-04', 4500),
(105, 4, '2026-12-05', 12000),
(106, 2, '2026-12-06', 7500);

SELECT * FROM Customers;
SELECT * FROM Orders;

UPDATE Customers
SET City='Hyderabad'
WHERE CustomerID=2;

CREATE DATABASE JoinsDB;
USE JoinsDB;

CREATE TABLE Employees (
    EmployeeID INT PRIMARY KEY,
    EmployeeName VARCHAR(100),
    DepartmentID INT,
    Salary DECIMAL(10,2)
);

CREATE TABLE Departments (
    DepartmentID INT PRIMARY KEY,
    DepartmentName VARCHAR(100)
);

INSERT INTO Employees VALUES
(1, 'Rahul', 101, 60000),
(2, 'Priya', 102, 55000),
(3, 'Arjun', 101, 75000),
(4, 'Sneha', 103, 45000),
(5, 'David', NULL, 50000),
(6, 'Kiran', 999, 65000);

INSERT INTO Departments VALUES
(101, 'IT'),
(102, 'HR'),
(103, 'Finance'),
(104, 'Marketing'),
(105, 'Sales');

SELECT e.EmployeeName, d.DepartmentName
FROM Employees e
INNER JOIN Departments d
on e.DepartmentID=d.DepartmentID;

SELECT e.EmployeeName, d.DepartmentName
FROM Employees e
LEFT JOIN Departments d
on e.DepartmentID=d.DepartmentID;

SELECT e.EmployeeName, d.DepartmentName
FROM Employees e
RIGHT JOIN Departments d
on e.DepartmentID=d.DepartmentID;

SELECT e.EmployeeName, d.DepartmentName
FROM Employees e
FULL OUTER JOIN Departments d
on e.DepartmentID=d.DepartmentID;

WITH HighSalaryEmployees AS (
SELECT EmployeeID, EmployeeName, Salary
FROM Employees
WHERE Salary > 60000
)
SELECT * FROM HighSalaryEmployees;

WITH EmployeeDetails AS (
	SELECT e.EmployeeName,e.Salary,d.DepartmentName
	FROM Employees e
	INNER JOIN Departments d
	ON e.DepartmentID=d.DepartmentID
)
SELECT	*
FROM EmployeeDetails
WHERE DepartmentName='IT';

CREATE PROCEDURE GetAllEmployees
AS 
BEGIN
	SELECT * FROM Employees;
END;
GO

EXEC GetAllEmployees;


CREATE PROCEDURE GetEmployeesByDepartment
	@DepartmentID INT
AS 
BEGIN
	SELECT * FROM Employees
	WHERE DepartmentID=@DepartmentID;
END;
GO

EXEC GetEmployeesByDepartment 101;
EXEC GetEmployeesByDepartment 102;
EXEC GetEmployeesByDepartment 103;

CREATE PROCEDURE GetEmployeesBySalary
 @MinSalary DECIMAL(10,2),
 @MaxSalary DECIMAL(10,2)
AS
BEGIN 
	SELECT * FROM Employees
	WHERE Salary BETWEEN @MinSalary AND @MaxSalary;
END
GO

EXEC GetEmployeesBySalary 45000, 75000;

CREATE PROCEDURE GetHighSalaryEmployees
 @MinSalary DECIMAL(10,2) = 50000
AS
BEGIN 
	SELECT * FROM Employees
	WHERE Salary > @MinSalary;
END
GO

EXEC GetHighSalaryEmployees;

CREATE PROCEDURE FindEmployee 
	@EmployeeID INT
AS
BEGIN
	IF EXISTS (
		SELECT 1
		FROM Employees
		WHERE EmployeeID=@EmployeeID
	)
	BEGIN
		SELECT * 
		FROM Employees
		WHERE EmployeeID=@EmployeeID;
	END
	ELSE
	BEGIN
		PRINT 'Employee NOT Found';
	END
END
GO

EXEC FindEmployee 1;
EXEC FindEmployee 99;

CREATE DATABASE BankingDB;
GO

USE BankingDB;
GO

CREATE TABLE Accounts(
	AccountId INT PRIMARY KEY,
	AccountHolder VARCHAR(100),
	Balance DECIMAL(12,2)
)

INSERT INTO Accounts VALUES
(101, 'Rahul', 50000),
(102, 'Priya', 30000),
(103, 'Arjun', 75000);

SELECT * FROM Accounts;

BEGIN TRANSACTION;

UPDATE Accounts
SET Balance=Balance-10000
WHERE AccountId=101;

UPDATE Accounts
SET Balance=Balance+10000
WHERE AccountId=102;

COMMIT TRANSACTION;

SELECT * FROM Accounts;