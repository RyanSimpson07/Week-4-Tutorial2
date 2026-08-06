import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {

  email: string = '';
  password: string = '';
  errorMessage: string = '';

  users = [
    { email: "user@test.com", password: "123" },
    { email: "user2@test.com", password: "456" },
    { email: "user3@test.com", password: "789" }
  ];

  constructor(private router: Router) {}
login() {
  if (!this.email.includes('@')) {
    this.errorMessage = 'Email must contain @';
    return;
  }

 const validEndings = ['.com', '.org', '.gov', '.edu', '.net'];

if (!validEndings.some(end => this.email.endsWith(end))) {
  this.errorMessage = 'Email must end with .com, .org, .gov, .edu or .net';
  return;
}
  const match = this.users.find(
    u => u.email === this.email && u.password === this.password
  );

  if (match) {
    this.errorMessage = '';
    this.router.navigate(['/profile']);
  } else {
    this.errorMessage = 'Invalid email or password';
  }
}
}
