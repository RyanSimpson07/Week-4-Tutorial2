import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule
  ],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class ProfileComponent implements OnInit {

  user: any = {};

  constructor(private router: Router) {}

  ngOnInit() {
    let stored = localStorage.getItem("currentUser");

    if (!stored) {
      this.router.navigate(['/login']);
      return;
    }

    this.user = JSON.parse(stored);
  }

  save() {
    localStorage.setItem("currentUser", JSON.stringify(this.user));
    alert("Profile updated");
  }
}
