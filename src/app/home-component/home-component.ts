import { NgFor, NgIf } from '@angular/common';
import { Component, signal } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { PostService } from '../post-service/post-service';
import { PostComponent } from '../post-component/post-component';
import { JWT, Post } from '../types';
import { AddPostComponent } from '../add-post-component/add-post-component';
import { ProfilePopup } from '../profile-popup/profile-popup';
import { Suggestions } from '../suggestions/suggestions';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'app-home-component',
  imports: [NgIf, PostComponent, NgFor, AddPostComponent, ProfilePopup, Suggestions],
  providers: [CookieService],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent {
  protected loggedIn = false;
  protected posts = signal<Post[]>([]);
  protected token = '';
  protected loginPopup = false;
  protected tokenData: JWT | null = null;
  constructor(protected cookies: CookieService, private postService: PostService) {}

  ngOnInit() {
    this.token = this.cookies.get('jwt');

    if (this.token) {
      try {
        this.tokenData = jwtDecode<JWT>(this.token);
        this.loggedIn = true;
      } catch (err) {
        console.warn('JWT non valido:', err);
        this.loggedIn = false;
        this.loginPopup = true;
      }
    } else {
      this.loggedIn = false;
      this.loginPopup = true;
    }

    this.postService.getPosts(10).subscribe((res) => {
      this.posts.set(res);
    });
  }

  logout() {
    this.cookies.delete("jwt");
    window.location.reload();
  }
}
