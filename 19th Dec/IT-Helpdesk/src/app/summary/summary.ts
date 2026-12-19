import { Component } from '@angular/core';
import { Auth } from '../auth';

@Component({
  selector: 'app-summary',
  standalone: true,
  templateUrl: './summary.html',
})
export class Summary {
  constructor(public auth: Auth) {}

  get total() {
    return this.auth.getVisibleTickets().length;
  }
  get open() {
    return this.auth.getVisibleTickets().filter((t) => t.status === 'Open').length;
  }
  get resolved() {
    return this.auth.getVisibleTickets().filter((t) => t.status === 'Resolved').length;
  }
}