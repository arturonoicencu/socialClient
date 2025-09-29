// login-component/login-component.ts
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../auth-service/auth-service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { LoginReq } from '../types';

@Component({
  selector: 'login-component',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login-component.html',
  styleUrls: ['./login-component.css'],
})
export class LoginComponent {
  private authService = inject(AuthService);
  private navigator = inject(Router);
  protected error = ""

  form = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.minLength(4)]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
  });

  login() {
    if (this.form.invalid) {
      return;
    }

    const body = this.form.getRawValue() as LoginReq;

    this.authService.login(body).subscribe({
      next: () => {
        this.navigator.navigate(['/']);
      },
      error: (err) => {
        this.error=err
      }
    });
  }

  get username() {
    return this.form.get('username');
  }
  get password() {
    return this.form.get('password');
  }
}