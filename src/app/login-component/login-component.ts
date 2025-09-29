import { Component, signal } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { AuthService } from '../auth-service/auth-service';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule, NgIf } from '@angular/common';
import { LoginReq, Roles, User } from '../types';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';

@Component({
  selector: 'login-component',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, HttpClientModule, NgIf],
  providers: [CookieService],
  templateUrl: './login-component.html',
  styleUrls: ['./login-component.css'],
})
export class LoginComponent {
  form = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.minLength(4)]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
  });

  constructor(
    private authService: AuthService,
    private cookie: CookieService,
    private navigator: Router
  ) {}

  login() {
    const body: LoginReq = {
      username: this.username?.value,
      password: this.password?.value,
    };

    if (this.form.valid) {
      this.authService.login(body).subscribe((res) => {
        this.cookie.set('jwt', res?.accessToken);
        this.navigator.navigate(['/']);
      });
    }
  }

  get username() {
    return this.form.get('username');
  }
  get password() {
    return this.form.get('password');
  }
}
