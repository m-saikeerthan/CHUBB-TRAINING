import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {DecimalPipe} from '@angular/common';
//import { Student } from './student/student';
import { EmployeeList } from './employee-list/employee-list';

@Component({
  imports: [RouterOutlet, DecimalPipe,EmployeeList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  name = 'Rahul';
  mathemitics = 80;
  science = 80;
  english = 80;

}

