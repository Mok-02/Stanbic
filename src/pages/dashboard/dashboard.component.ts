// src/app/pages/dashboard/dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatDividerModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  userDetails: any = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Retrieve mock session data saved during login sequence
    const sessionUser = sessionStorage.getItem('userDetails');
    if (sessionUser) {
      this.userDetails = JSON.parse(sessionUser);
    } else {
      // Fallback defaults if page is refreshed directly
      this.userDetails = { username: 'Valued Customer', account: '102948573' };
    }
  }

  navigateTo(path: string): void {
    this.router.navigate([`/${path}`]);
  }

  logout(): void {
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }
}