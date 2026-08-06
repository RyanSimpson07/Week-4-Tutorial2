import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.ts';
import { LoginComponent } from './login/login.tst';
import { ProfileComponent } from './profile/profile.ts';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home' },
  { path: 'login', component: LoginComponent, title: 'Login' },
  { path: 'profile', component: ProfileComponent, title: 'Profile' }
];