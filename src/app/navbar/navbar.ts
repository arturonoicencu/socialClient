// navbar/navbar.ts
import { NgIf } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth-service/auth-service';
import { JWT } from '../types';

@Component({
  selector: 'navbar',
  standalone: true,
  imports: [NgIf],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  @Input("tokenData")
  tokenData: JWT | null = null;

  private authService = inject(AuthService);
  private navigator = inject(Router);

  loggedIn = this.authService.loggedIn;
  userData = this.authService.userData;

  logout(): void {
    this.authService.logout();
    this.navigator.navigate(['/']);
  }
}
