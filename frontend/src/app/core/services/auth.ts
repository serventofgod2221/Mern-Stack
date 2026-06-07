// core/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {
    const token = localStorage.getItem('accessToken');
    if (token) {
      this.currentUserSubject.next({ token });
    }
  }

  login(username: string, password: string): Observable<any> {
    return this.http.post<any>('http://localhost:8080/auth/login', { username, password }).pipe(
      map((response) => {
        this.setTokens(response.accessToken, response.refreshToken);
        this.currentUserSubject.next({ token: response.accessToken });
        return response;
      }),
    );
  }

  signup(data: any): Observable<any> {
    return this.http.post<any>('http://localhost:8080/auth/signup', data);
  }

  logout(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

  setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
  }

  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }
}
