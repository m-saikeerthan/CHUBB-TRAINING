import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})

/*export class Employee{
  employeeId=101;
  employeeName='John Doe';
  designation='Software Engineer';
  experience=5;
  salary=50000;
  department='IT';
}*/

export class Employee{
  isDisabled=false;
  website="https://www.zenclass.in/class?activetab=learningPath"
}

