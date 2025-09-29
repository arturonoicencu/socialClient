import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SignupReq } from '../types';
import { Roles, User } from '../types';
import { JsonPipe, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../auth-service/auth-service';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-signup-component',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './signup-component.html',
  styleUrl: './signup-component.css',
})
export class SignupComponent {
  form = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.minLength(4)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(8),
      Validators.pattern(/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/),
    ]),
  });

  constructor(
    private authService: AuthService,
    private navigator: Router,
    private cookies: CookieService
  ) {}

  signup() {
    const body: SignupReq = {
      username: this.username?.value,
      password: this.password?.value,
      email: this.email?.value,
      roles: [Roles.ROLE_USER],
    };
    this.authService.signup(body).subscribe((res) => {
      this.cookies.set('jwt', res?.accessToken);
      this.navigator.navigate(['/']);
    });
  }

  get username() {
    return this.form.get('username');
  }
  get password() {
    return this.form.get('password');
  }
  get email() {
    return this.form.get('email');
  }
}
