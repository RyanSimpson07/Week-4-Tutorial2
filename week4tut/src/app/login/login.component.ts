import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  username = '';
  password = '';

  constructor(private router: Router) {}

  login() {
    fetch('http://localhost:3000/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: this.username,
        password: this.password
      })
    })
    .then(res => res.json())
    .then(result => {

      if (result.valid) {
        localStorage.setItem("currentUser", JSON.stringify(result));
        this.router.navigate(['/profile']);
      } else {
        alert("Invalid username or password");
      }

    })
    .catch(err => {
      console.error(err);
      alert("Server error");
    });
  }
}
