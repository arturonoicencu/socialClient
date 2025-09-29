import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Urls, User } from '../types';
import { Observable } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private userServUrl = Urls.USER_SERVICE_BASE_URL;
  constructor(private http: HttpClient, private cookie: CookieService) {}

  getRandomUsers(limit: number): Observable<User[]> {
    return this.http.get<User[]>(`${this.userServUrl}/get-random?limit=${limit}`, {
      headers: new HttpHeaders({
        Authorization: `Bearer ${this.cookie.get('jwt')}`,
      }),
    });
  }

  getUserData(userId: number | undefined): Observable<User> {
    return this.http.get<User>(`${Urls.USER_SERVICE_BASE_URL}/${userId}`, {
      headers: new HttpHeaders({
        Authorization: `Bearer ${this.cookie.get('jwt')}`,
      }),
    });
  }

  getUserDatafromUsername(username: string | undefined) {
    return this.http.get<User>(`${Urls.USER_SERVICE_BASE_URL}/user?username=${username}`, {
      headers: new HttpHeaders({
        Authorization: `Bearer ${this.cookie.get('jwt')}`,
      }),
    });
  }
}
