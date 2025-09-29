import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Comment, Like, Post, Urls } from '../types';
import { catchError, Observable, throwError } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private postServUrl = Urls.POST_SERVICE_BASE_URL;

  constructor(private http: HttpClient, private cookie: CookieService) {}

  addPost(data: Post): Observable<Post> {
    const token = this.cookie.get('jwt');
    return this.http
      .post<Post>(`${this.postServUrl}/create`, data, {
        headers: new HttpHeaders({
          Authorization: `Bearer ${token}`,
        }),
      })
      .pipe(catchError(this.handleError));
  }

  getPosts(limit: number): Observable<Post[]> {
    const token = this.cookie.get('jwt');

    return this.http
      .get<Post[]>(`${this.postServUrl}/some?limit=${limit}`, {
        headers: new HttpHeaders({
          Authorization: `Bearer ${token}`,
        }),
      })
      .pipe(catchError(this.handleError));
  }

  likePost(postId: string | undefined, jwt: string): Observable<Like> {
    return this.http.post<Like>(`${Urls.LIKES_SERVICE_BASE_URL}/${postId}`, null, {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    });
  }

  getLikes(postId: string | undefined, jwt: string):Observable<Like[]> {
    return this.http.get<Like[]>(`${Urls.LIKES_SERVICE_BASE_URL}/post/${postId}`, {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    });
  }

  addComment(text:string,postId:string|undefined,jwt:string): Observable<Comment>{
    return this.http.post<Comment>(`${Urls.COMMENTS_SERVICE_BASE_URL}/${postId}`,text,{
      headers:new HttpHeaders({
        Authorization:`Bearer ${jwt}`
      })
    })
  }

  getPostComments(postId:string|undefined,jwt:string) : Observable<Comment[]>{
    return this.http.get<Comment[]>(`${Urls.COMMENTS_SERVICE_BASE_URL}/post/${postId}`,{
      headers:{
        Authorization:`Bearer ${jwt}`
      }
    })
  }

  getPostsByUser(username:string|undefined,jwt:string) : Observable<Post[]>{
    return this.http.get<Post[]>(`${Urls.POST_SERVICE_BASE_URL}/get/${username}`,{
      headers:new HttpHeaders({
        Authorization:`Bearer ${jwt}`
      })
    })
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
