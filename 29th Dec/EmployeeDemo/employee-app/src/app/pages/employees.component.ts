import { Component, OnInit, inject, signal } from '@angular/core';
import { Employee, EmployeeService } from '../services/employee.service';

@Component({
  selector: 'app-employees',
  standalone: true,
  template: `
    <h2>Employees</h2>
    @if (loading()) {
      <p>Loading employees...</p>
    } @else if (error()) {
      <p>{{ error() }}</p>
    } @else if (employees().length === 0) {
      <p>No employees found.</p>
    } @else {
      <ul>
        @for (emp of employees(); track emp.id) {
          <li>{{ emp.name }} — {{ emp.department }}</li>
        }
      </ul>
    }
  `
})
export class EmployeesComponent implements OnInit {
  private readonly service = inject(EmployeeService);

  employees = signal<Employee[]>([]);
  loading = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.service.getEmployees().subscribe({
      next: (data) => {
        this.employees.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load employees. Check API URL and CORS.');
        this.loading.set(false);
      }
    });
  }
}