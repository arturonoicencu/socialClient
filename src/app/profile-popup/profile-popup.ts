import { Component, signal } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { Follow, JWT, User } from '../types';
import { jwtDecode } from 'jwt-decode';
import { RelationService } from '../relation-service/relation-service';
import { UserService } from '../user-service/user-service';

@Component({
  selector: 'profile-popup',
  imports: [],
  templateUrl: './profile-popup.html',
  styleUrl: './profile-popup.css',
})
export class ProfilePopup {
  private token = '';
  protected tokenData: JWT | null = null;
  private followers: Follow[] = []
  followerNumber = 0
  protected userData = signal<User | null>(null)
  private following: Follow[] = []
  followingNumber = 0

  constructor(private cookie: CookieService, private relationService: RelationService,private userService:UserService) {}

  ngOnInit() {
    this.token = this.cookie.get('jwt') ?? null;
    this.tokenData = jwtDecode<JWT>(this.token);
    this.userService.getUserData(this.tokenData.sub).subscribe(res => {
      this.userData.set(res)
    })
    this.relationService.getFollowers(this.tokenData.sub,this.token).subscribe(res =>{
      this.followers = res
      this.followerNumber = this.followers.length
    })
    this.relationService.getFollowing(this.tokenData.sub,this.token).subscribe(res => {
      this.following = res
      this.followingNumber = this.following.length
    })
  }
}
