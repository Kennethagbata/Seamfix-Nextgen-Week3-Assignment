import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly USER_EMAIL_KEY = 'userEmail';
  private authStateSubject = new BehaviorSubject<boolean>(this.isLoggedIn());

  isAuthenticated$: Observable<boolean> = this.authStateSubject.asObservable();

  constructor(private router: Router) {}

  login(email: string): void {
    localStorage.setItem(this.USER_EMAIL_KEY, email);
    this.authStateSubject.next(true);
  }

  logout(): void {
    localStorage.removeItem(this.USER_EMAIL_KEY);
    this.authStateSubject.next(false);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return localStorage.getItem(this.USER_EMAIL_KEY) !== null;
  }

  getCurrentUser(): string | null {
    return localStorage.getItem(this.USER_EMAIL_KEY);
  }
}