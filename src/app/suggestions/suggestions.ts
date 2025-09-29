import { Component, signal } from '@angular/core';
import { UserService } from '../user-service/user-service';
import { JWT, User } from '../types';
import { NgFor } from '@angular/common';
import { CookieService } from 'ngx-cookie-service';
import { jwtDecode } from 'jwt-decode';
import { RelationService } from '../relation-service/relation-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'suggestions',
  imports: [NgFor, RouterLink],
  templateUrl: './suggestions.html',
  styleUrl: './suggestions.css',
})
export class Suggestions {
  users = signal<User[] | null>(null);
  token = '';
  constructor(
    private userService: UserService,
    private cookie: CookieService,
    private relationService: RelationService
  ) {}

  ngOnInit() {
    this.userService.getRandomUsers(3).subscribe((res) => {
      this.users.set(res);
    });
    this.token = this.cookie.get('jwt');
  }

  follow(ref: HTMLButtonElement) {
    const idContainer = ref.parentNode?.childNodes[0] as HTMLElement
    const followeeId = idContainer.getAttribute("id") as unknown as number;

    this.relationService.follow(followeeId, this.token).subscribe((res) => {
      console.log(res)
      ref.textContent = "Unfollow"
    });
  }
}
