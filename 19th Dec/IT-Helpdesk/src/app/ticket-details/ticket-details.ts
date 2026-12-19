import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Auth, Ticket } from '../auth';

@Component({
  selector: 'app-ticket-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './ticket-details.html',
})
export class TicketDetails {
  ticket?: Ticket;

  constructor(private route: ActivatedRoute, public auth: Auth) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.ticket = this.auth.getTicketById(id);
  }

  markStatus(status: 'Open' | 'Resolved') {
    if (!this.ticket) return;
    this.auth.updateTicketStatus(this.ticket.id, status);
    this.ticket = this.auth.getTicketById(this.ticket.id);
  }
}