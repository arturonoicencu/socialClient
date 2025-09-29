// auth-service/auth-service.ts
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { catchError, Observable, throwError, tap, map } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';
import { LoginReq, SignupReq, Urls, User } from '../types';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private authApiUrl = Urls.AUTH_SERVICE_BASE_URL;

  private loggedInSignal = signal<boolean>(this.hasValidToken());
  private userDataSignal = signal<User | null>(this.getDecodedUser());

  public readonly loggedIn = this.loggedInSignal.asReadonly();
  public readonly userData = this.userDataSignal.asReadonly();

  constructor(private http: HttpClient, private cookies: CookieService) {}

  private getJwt(): string {
    return this.cookies?.get('jwt');
  }

  private getDecodedUser(): User | null {
    const jwt = this.getJwt();
    if (!jwt) return null;
    try {
      return jwtDecode<User>(jwt);
    } catch {
      this.clearSession();
      return null;
    }
  }

  private hasValidToken(): boolean {
    return !!this.getJwt();
  }

  private saveSession(token: string): void {
    this.cookies.set('jwt', token, { expires: 7, path: '/' });
    this.loggedInSignal.set(true);
    this.userDataSignal.set(this.getDecodedUser());
  }

  private clearSession(): void {
    this.cookies.delete('jwt', '/');
    this.loggedInSignal.set(false);
    this.userDataSignal.set(null);
  }

  login(body: LoginReq): Observable<{ accessToken: string }> {
    return this.http
      .post<{ accessToken:string }>(`${this.authApiUrl}/signin`, body)
      .pipe(
        tap((response) => this.saveSession(response.accessToken)),
        catchError(this.handleError)
      );
  }

  signup(body: SignupReq): Observable<{ accessToken: string }> {
    return this.http
      .post<{ accessToken: string }>(`${this.authApiUrl}/signup`, body)
      .pipe(
        tap((response) => this.saveSession(response.accessToken)),
        catchError(this.handleError)
      );
  }

  logout(): void {
    this.clearSession();
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Si è verificato un errore sconosciuto.';
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Errore del client: ${error.error.message}`;
    } else {
      errorMessage = `Errore del server: [${error.status}] ${error.message}`;
    }
    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}