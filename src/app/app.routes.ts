import { Routes } from '@angular/router';
import { LoginComponent } from './login-component/login-component';
import { SignupComponent } from './signup-component/signup-component';
import { HomeComponent } from './home-component/home-component';
import { ProfilePage } from './profile-page/profile-page';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'profile', component: ProfilePage },
  { path: 'profile/:userId', component: ProfilePage },
];
