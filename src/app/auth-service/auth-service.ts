import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, ObservableInput, throwError } from 'rxjs';
import { LoginReq, Roles, SignupReq, Urls, User } from '../types';


@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private authApiUrl = Urls.AUTH_SERVICE_BASE_URL

  constructor(private http: HttpClient) {}

  login(body: LoginReq): Observable<User> {
    return this.http
      .post<User>(`${this.authApiUrl}/signin`, body)
      .pipe(catchError(this.handleError));
  }

  signup(body:SignupReq): Observable<User>{
    return this.http
      .post<User>(`${this.authApiUrl}/signup`,body)
      .pipe(catchError(this.handleError))
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = '';

    if (error.error instanceof ErrorEvent) {
      errorMessage = `Client-side error: ${error.error.message}`;
    } else {
      errorMessage = `Server-side error: ${error.status} ${error.message}`;
    }

    console.error(errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
