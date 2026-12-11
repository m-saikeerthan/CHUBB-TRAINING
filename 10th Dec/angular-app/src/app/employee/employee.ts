import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})



// ne way data binding  - Interpolattion
/*export class Employee{
  employeeId=101;
  employeeName='John Doe';
  designation='Software Engineer';
  experience=5;
  salary=50000;
  department='IT';
}

export class Employee{
  isDisabled=false;
  website="https://www.zenclass.in/class?activetab=learningPath"
}


export class Employee{
  salary=80000;

  increasesalary(){
    this.salary=this.salary+5000;
  }

  decreasesalary(){
    this.salary=this.salary-5000;
  }

  resetsalary(){
    this.salary=80000;
  }
}
*/

//two way data binding -ngModel

export class Employee{


  employeeID=101;
  employeeName='John Doe';
  designation='Software Engineer';
  experience=5;
  salary=50000;
  department='IT';

  updateemployeeDetails(){
    console.log('Employee Details Updated Successfully');
  }
}