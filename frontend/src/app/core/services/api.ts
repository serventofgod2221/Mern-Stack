// core/services/api.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, switchMap, filter, take } from 'rxjs/operators';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private baseUrl = 'http://localhost:8080';
  private isRefreshing = false;
  private refreshTokenSubject = new BehaviorSubject<string | null>(null);

  constructor(
    private http: HttpClient,
    private authService: AuthService,
  ) {}

  get<T>(endpoint: string, params?: any): Observable<T> {
    const url = `${this.baseUrl}/${endpoint}`;
    return this.http
      .get<T>(url, { params })
      .pipe(
        catchError((error) => this.handleError(error, () => this.http.get<T>(url, { params }))),
      );
  }

  post<T>(endpoint: string, data: any): Observable<T> {
    const url = `${this.baseUrl}/${endpoint}`;
    return this.http
      .post<T>(url, data)
      .pipe(catchError((error) => this.handleError(error, () => this.http.post<T>(url, data))));
  }

  put<T>(endpoint: string, data: any): Observable<T> {
    const url = `${this.baseUrl}/${endpoint}`;
    return this.http
      .put<T>(url, data)
      .pipe(catchError((error) => this.handleError(error, () => this.http.put<T>(url, data))));
  }

  delete<T>(endpoint: string): Observable<T> {
    const url = `${this.baseUrl}/${endpoint}`;
    return this.http
      .delete<T>(url)
      .pipe(catchError((error) => this.handleError(error, () => this.http.delete<T>(url))));
  }

  private handleError(error: any, retryFn?: () => Observable<any>): Observable<any> {
    if (error.status === 401) {
      return this.handle401Error(error, retryFn);
    }
    return throwError(() => error);
  }

  private handle401Error(error: any, retryFn?: () => Observable<any>): Observable<any> {
    if (!retryFn) {
      this.authService.logout();
      return throwError(() => error);
    }

    if (!this.isRefreshing) {
      this.isRefreshing = true;
      this.refreshTokenSubject.next(null);

      const refreshToken = this.authService.getRefreshToken();

      if (refreshToken) {
        return this.http.post<any>(`${this.baseUrl}/auth/refresh_token`, { refreshToken }).pipe(
          switchMap((response) => {
            this.isRefreshing = false;
            this.authService.setTokens(response.accessToken, response.refreshToken);
            this.refreshTokenSubject.next(response.accessToken);
            return retryFn();
          }),
          catchError((errorResponse) => {
            this.isRefreshing = false;
            this.authService.logout();
            return throwError(() => errorResponse);
          }),
        );
      }

      this.isRefreshing = false;
      this.authService.logout();
      return throwError(() => error);
    }

    return this.refreshTokenSubject.pipe(
      filter((token) => token !== null),
      take(1),
      switchMap(() => retryFn()),
    );
  }
}
