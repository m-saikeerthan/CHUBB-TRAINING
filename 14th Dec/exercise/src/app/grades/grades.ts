import { Component } from '@angular/core';

@Component({
  selector: 'app-grades',
  standalone: true,
  imports: [],
  templateUrl: './grades.html',
  styleUrl: './grades.css'
})
export class Grades {
  students = [
    { name: 'Rahul', marks: 85 },
    { name: 'Priya', marks: 72 },
    { name: 'David', marks: 45 },
    { name: 'Sneha', marks: 30 },
    { name: 'Arjun', marks: 95 }
  ];
}