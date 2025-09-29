import { NgFor, NgIf } from '@angular/common';
import { Component, signal } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { PostService } from '../post-service/post-service';
import { PostComponent } from '../post-component/post-component';
import { AddPostComponent } from '../add-post-component/add-post-component';
import { ProfilePopup } from '../profile-popup/profile-popup';
import { Suggestions } from '../suggestions/suggestions';
import { JWT, Post, Follow, Story, TrendingItem, ExploreItem } from '../types';
import { jwtDecode } from 'jwt-decode';
import { RelationService } from '../relation-service/relation-service';
import { CreateGroup } from '../create-group/create-group';
import { GroupJoinPopupComponent } from '../group-join-popup/group-join-popup';

@Component({
  selector: 'app-home-component',
  imports: [
    NgIf,
    PostComponent,
    NgFor,
    AddPostComponent,
    ProfilePopup,
    Suggestions,
    CreateGroup,
    GroupJoinPopupComponent,
  ],
  providers: [CookieService],
  templateUrl: './home-component.html',
  styleUrls: ['./home-component.css'],
})
export class HomeComponent {
  protected loggedIn = false;
  protected posts = signal<Post[]>([]);
  protected token = '';
  protected loginPopup = false;
  protected tokenData: JWT | null = null;

  protected userPostsCount = 0;
  protected userFollowers: Follow[] = [];
  protected userFollowing: Follow[] = [];

  protected recentStories: Story[] = [];
  protected trending: TrendingItem[] = [];
  protected exploreContent: ExploreItem[] = [];
  protected hypeTags = ['Springboot', 'Angular', 'Bootstrap', 'TypeScript'];

  constructor(
    protected cookies: CookieService,
    private postService: PostService,
    private relationService: RelationService
  ) {}

  ngOnInit() {
    this.token = this.cookies.get('jwt');

    if (this.token) {
      try {
        this.tokenData = jwtDecode<JWT>(this.token);
        this.loggedIn = true;
        this.loadUserStats();
        this.loadStories();
        this.loadTrending();
        this.loadExplore();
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
      console.log(res);
      this.userPostsCount = res.length;
    });
  }

  logout() {
    this.cookies.delete('jwt');
    window.location.reload();
  }

  private loadUserStats() {
    this.relationService.getFollowers(this.tokenData?.sub, this.token).subscribe((res) => {
      this.userFollowers = res;
    });
    this.relationService.getFollowing(this.tokenData?.sub, this.token).subscribe((res) => {
      this.userFollowing = res;
    });
  }

  private loadStories() {
    this.recentStories = [
      { user: 'Alice', content: 'Ha appena pubblicato un nuovo post!' },
      { user: 'Bob', content: 'Sta seguendo un nuovo gruppo.' },
      { user: 'Carol', content: 'Ha commentato un post interessante.' },
      { user: 'Dave', content: 'Ha raggiunto un nuovo traguardo.' },
    ];
  }

  private loadTrending() {
    this.trending = [
      { tag: '#Angular', count: 12 },
      { tag: '#Bootstrap', count: 8 },
      { tag: '#TypeScript', count: 15 },
    ];
  }

  private loadExplore() {
    this.exploreContent = [
      { title: 'Discussione su Angular', postsCount: 5 },
      { title: 'Novità su Bootstrap', postsCount: 3 },
      { title: 'Progetti TypeScript', postsCount: 7 },
    ];
  }

  protected showCreateGroup = false;

  onGroupCreated(group: any) {
    this.showCreateGroup = false;
  }

  showJoinGroup: boolean = false;

  onGroupJoined(groupData: any) {
    console.log('Utente entrato nel gruppo:', groupData);
    this.showJoinGroup = false;
  }
}
