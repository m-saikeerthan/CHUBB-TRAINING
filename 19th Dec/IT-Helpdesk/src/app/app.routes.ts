import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { Tickets } from './tickets/tickets';
import { Summary } from './summary/summary';
import { TicketDetails } from './ticket-details/ticket-details';
import { Admin } from './admin/admin';
import { AccessDenied } from './access-denied/access-denied';
import { authGuard } from './auth-guard';
import { adminGuard } from './admin-guard';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
  { path: 'access-denied', component: AccessDenied },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'tickets', pathMatch: 'full' },
      { path: 'tickets', component: Tickets },
      { path: 'tickets/:id', component: TicketDetails },
      { path: 'summary', component: Summary },
    ],
  },
  {
    path: 'admin',
    component: Admin,
    canActivate: [authGuard, adminGuard],
  },
  { path: '**', redirectTo: '' },
];