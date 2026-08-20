import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    FormsModule,
    CommonModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('week4tut');

  constructor(private router: Router) {}

  isLoggedIn() {
    return localStorage.getItem("currentUser") !== null;
  }

  logout() {
    localStorage.removeItem("currentUser");
    this.router.navigate(['/login']);
  }
}
