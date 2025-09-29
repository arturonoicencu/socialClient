// MODIFICA: Aggiorna la riga di import per usare combineLatest
import { combineLatest, forkJoin, switchMap, of } from 'rxjs';
import { Component, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Follow, JWT, Post, User } from '../types';
import { PostComponent } from '../post-component/post-component';
import { NgFor, NgIf } from '@angular/common';
import { CookieService } from 'ngx-cookie-service';
import { RelationService } from '../relation-service/relation-service';
import { UserService } from '../user-service/user-service';
import { PostService } from '../post-service/post-service';
import { jwtDecode } from 'jwt-decode';

@Component({
  selector: 'profile-page',
  imports: [PostComponent, NgIf, NgFor, RouterLink],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.css',
})
export class ProfilePage {
  protected user = signal<User | null>(null);
  protected userId!: number;
  private token = ""
  protected userData = signal<User | null>(null);
  protected followers = signal<Follow[]>([]);
  protected following = signal<Follow[]>([]);
  protected posts = signal<Post[]>([]);
  protected myData: JWT | null = null;
  protected followerPopup = false;
  protected followingPopup = false;

  constructor(
    private cookie: CookieService,
    private router: ActivatedRoute,
    private relationService: RelationService,
    private userService: UserService,
    private postService: PostService
  ) {}

  ngOnInit() {
    this.token = this.cookie.get('jwt');
    this.myData = jwtDecode(this.token);

    combineLatest([this.router.paramMap, this.router.queryParamMap])
      .pipe(
        switchMap(([params, queryParams]) => {
          const userId = params.get('userId');

          if (userId && !isNaN(Number(userId))) {
            this.userId = Number(userId);
            return this.userService.getUserData(this.userId);
          }

          const username = queryParams.get('username');
          if (username) {
            return this.userService.getUserDatafromUsername(username);
          }

          return of(null);
        })
      )
      .subscribe((user) => {
        if (user) {
          this.user.set(user);
          this.userData.set(user);
          this.loadRelatedData(user, this.token);
        } else {
          console.error("User not found: No valid 'userId' or 'username' was provided.");
        }
      });
  }

  private loadRelatedData(user: User, jwt: string): void {
    forkJoin({
      followers: this.relationService.getFollowers(user.id, jwt),
      following: this.relationService.getFollowing(user.id, jwt),
      posts: this.postService.getPostsByUser(user.username, jwt),
    }).subscribe(({ followers, following, posts }) => {
      this.followers.set(followers);
      this.following.set(following);
      this.posts.set(posts);
    });
  }
  follow(ref: HTMLButtonElement) {
    const followeeId = ref.parentElement?.getAttribute('id') as unknown as number;
    console.log(followeeId)
    this.relationService.follow(followeeId, this.token).subscribe((res) => {
      console.log(res)
      ref.textContent = 'Unfollow';
    });
  }
}
