import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Group, Urls } from '../types';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root',
})
export class GroupService {
  constructor(private http: HttpClient, private cookies: CookieService) {}

  createGroup(gruppo: Group, jwt: string): Observable<Group> {
    return this.http.post<Group>(`${Urls.GROUPS_SERVICE_BASE_URL}`, gruppo, {
      headers: new HttpHeaders({ Authorization: `Bearer ${jwt}` }),
    });
  }

  getGroups(jwt: string): Observable<Group[]> {
    return this.http.get<Group[]>(`${Urls.GROUPS_SERVICE_BASE_URL}`, {
      headers: new HttpHeaders({ Authorization: `Bearer ${jwt}` }),
    });
  }

  joinGroup(groupId: string, jwt: string) {
    return this.http.post<Group>(
      `${Urls.GROUPS_SERVICE_BASE_URL}/${groupId}/join`,
      {},
      {
        headers: new HttpHeaders({ Authorization: `Bearer ${jwt}` }),
      }
    );
  }
}
