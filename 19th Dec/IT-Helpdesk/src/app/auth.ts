import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap, switchMap } from 'rxjs';

export interface UserSession {
  username: string;
  role: 'admin' | 'user';
  simulated?: boolean;
  token?: string;
}

export interface Ticket {
  id: number;
  issue: string;
  department: string;
  priority: 'High' | 'Medium' | 'Low';
  status: 'Open' | 'Resolved';
  owner: string;
  description: string;
}

const INITIAL_TICKETS: Ticket[] = [
  { id: 101, issue: 'Laptop not working', department: 'IT', priority: 'High', status: 'Resolved', owner: 'demo-user', description: 'Laptop does not power on after charging overnight.' },
  { id: 102, issue: 'VPN connection failed', department: 'Finance', priority: 'High', status: 'Resolved', owner: 'demo-user', description: 'Unable to connect to corporate VPN from home network.' },
  { id: 103, issue: 'Password reset', department: 'HR', priority: 'Low', status: 'Resolved', owner: 'emilys', description: 'Need password reset for the HR portal.' },
  { id: 104, issue: 'Printer not responding', department: 'HR', priority: 'Medium', status: 'Open', owner: 'demo-user', description: 'Floor 3 printer shows offline status.' },
  { id: 105, issue: 'Software installation', department: 'IT', priority: 'Low', status: 'Resolved', owner: 'emilys', description: 'Requesting VS Code and Node.js installation.' },
  { id: 106, issue: 'Email access issue', department: 'Finance', priority: 'Medium', status: 'Open', owner: 'emilys', description: 'Outlook keeps prompting for credentials.' },
];

@Injectable({ providedIn: 'root' })
export class Auth {
  currentUser = signal<UserSession | null>(this.loadSession());
  tickets = signal<Ticket[]>(this.loadTickets());

  constructor(private http: HttpClient) {}

  private loadSession(): UserSession | null {
    const raw = localStorage.getItem('helpdesk_session');
    return raw ? JSON.parse(raw) : null;
  }

  private saveSession(session: UserSession | null) {
    this.currentUser.set(session);
    if (session) {
      localStorage.setItem('helpdesk_session', JSON.stringify(session));
    } else {
      localStorage.removeItem('helpdesk_session');
    }
  }

  private loadTickets(): Ticket[] {
    const raw = localStorage.getItem('helpdesk_tickets');
    return raw ? JSON.parse(raw) : INITIAL_TICKETS;
  }

  private saveTickets(list: Ticket[]) {
    this.tickets.set(list);
    localStorage.setItem('helpdesk_tickets', JSON.stringify(list));
  }

  // Real login using DummyJSON /auth/login then /auth/me
  login(username: string, password: string): Observable<any> {
    return this.http
      .post<any>('https://dummyjson.com/auth/login', {
        username,
        password,
        expiresInMins: 30,
      })
      .pipe(
        switchMap((res) => {
          const token = res.accessToken || res.token;
          const headers = new HttpHeaders({
            Authorization: `Bearer ${token}`,
          });
          return this.http
            .get<any>('https://dummyjson.com/auth/me', { headers })
            .pipe(
              tap((me) => {
                const role: 'admin' | 'user' =
                  me.role === 'admin' ? 'admin' : 'user';
                this.saveSession({
                  username: me.username,
                  role,
                  simulated: false,
                  token,
                });
              })
            );
        })
      );
  }

  // Simulated offline demo login
  demoLogin(role: 'admin' | 'user') {
    this.saveSession({
      username: role === 'admin' ? 'demo-admin' : 'demo-user',
      role,
      simulated: true,
    });
  }

  logout() {
    this.saveSession(null);
  }

  isLoggedIn(): boolean {
    return this.currentUser() !== null;
  }

  isAdmin(): boolean {
    return this.currentUser()?.role === 'admin';
  }

  getVisibleTickets(): Ticket[] {
    const user = this.currentUser();
    if (!user) return [];
    if (user.role === 'admin') return this.tickets();
    return this.tickets().filter((t) => t.owner === user.username);
  }

  getTicketById(id: number): Ticket | undefined {
    return this.tickets().find((t) => t.id === id);
  }

  addTicket(data: { issue: string; department: string; priority: 'High' | 'Medium' | 'Low'; description: string }) {
    const user = this.currentUser();
    if (!user) return;
    const list = this.tickets();
    const nextId = list.length ? Math.max(...list.map((t) => t.id)) + 1 : 101;
    const newTicket: Ticket = {
      id: nextId,
      issue: data.issue,
      department: data.department,
      priority: data.priority,
      status: 'Open',
      owner: user.username,
      description: data.description,
    };
    this.saveTickets([...list, newTicket]);
  }

  updateTicketStatus(id: number, status: 'Open' | 'Resolved') {
    const updated = this.tickets().map((t) =>
      t.id === id ? { ...t, status } : t
    );
    this.saveTickets(updated);
  }
}