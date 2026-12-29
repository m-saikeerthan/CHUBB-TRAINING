import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { EmployeesComponent } from './pages/employees.component';
import { ContactComponent } from './pages/contact.component';
import { NotFoundComponent } from './pages/not-found.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'employees', component: EmployeesComponent },
  { path: 'contact-us', component: ContactComponent },
  { path: '**', component: NotFoundComponent }
];