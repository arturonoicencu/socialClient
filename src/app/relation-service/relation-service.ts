import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Follow, Urls } from '../types';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RelationService {
  constructor(private http: HttpClient) {}

  follow(followeeId: number, jwt: string): Observable<Follow | null> {
    return this.http.post<Follow | null>(
      `${Urls.FOLLOWS_SERVICE_BASE_URL}/${followeeId.valueOf()}`,
      null,
      {
        headers: new HttpHeaders({
          Authorization: `Bearer ${jwt}`,
        }),
      }
    );
  }

  getFollowers(userId: number | undefined ,jwt:string) {
    return this.http.get<Follow[]>(`${Urls.FOLLOWS_SERVICE_BASE_URL}/${userId}/followers`, {
      headers: new HttpHeaders({
        Authorization: `Bearer ${jwt}`,
      }),
    });
  }

  getFollowing(userId:number| undefined,jwt:string){
    return this.http.get<Follow[]>(`${Urls.FOLLOWS_SERVICE_BASE_URL}/${userId}/following`, {
      headers: new HttpHeaders({
        Authorization: `Bearer ${jwt}`,
      }),
    });
  }
}
