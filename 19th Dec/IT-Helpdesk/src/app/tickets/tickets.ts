import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Auth, Ticket } from '../auth';

@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './tickets.html',
})
export class Tickets {
  selectedPriority = 'All';

  // New ticket form (normal users)
  newIssue = '';
  newDepartment = 'IT';
  newPriority: 'High' | 'Medium' | 'Low' = 'Medium';
  newDescription = '';

  constructor(public auth: Auth) {}

  get filteredTickets(): Ticket[] {
    const list = this.auth.getVisibleTickets();
    if (this.selectedPriority === 'All') return list;
    return list.filter((t) => t.priority === this.selectedPriority);
  }

  submitTicket() {
    if (!this.newIssue.trim()) return;
    this.auth.addTicket({
      issue: this.newIssue,
      department: this.newDepartment,
      priority: this.newPriority,
      description: this.newDescription || 'No extra details provided.',
    });
    this.newIssue = '';
    this.newDescription = '';
  }
}