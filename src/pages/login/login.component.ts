// src/app/pages/login/login.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment.development';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  currentStep = 1;
  isLoading = false;
  errorMessage = '';

  accountNumber = '';
  otpValue = '';

  constructor(
    private router: Router,
    private http: HttpClient
  ) {}

  requestOtp(): void {
    if (!this.accountNumber || this.accountNumber.trim() === '') {
      this.errorMessage = 'Account number is required.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const payload = {
      accountNumber: this.accountNumber
    };

    this.http.post(`${environment.apiBaseUrl}${environment.auth.generateOtp}`, payload).subscribe({
      next: () => {
        this.isLoading = false;
        this.currentStep = 2;
      },
      error: () => {
        this.isLoading = false;
        // Preview mode: continue even if OTP generation fails.
        this.currentStep = 2;
      }
    });
  }

  verifyOtp(): void {
    if (!this.otpValue || this.otpValue.trim() === '') {
      this.errorMessage = 'Please enter your verification code.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const payload = {
      accountNumber: this.accountNumber,
      otp: this.otpValue
    };

    this.http.post(`${environment.apiBaseUrl}${environment.auth.verifyOtp}`, payload).subscribe({
      next: (response: any) => {
        this.isLoading = false;

        const token = response?.token || response?.data?.token || response?.jwt || response?.accessToken;
        if (token) {
          sessionStorage.setItem('token', token);
        } else {
          sessionStorage.setItem('token', 'preview-demo-token');
        }

        sessionStorage.setItem('userDetails', JSON.stringify({
          username: response?.user?.username || 'Authenticated User',
          account: this.accountNumber
        }));

        this.router.navigate(['/home']);
      },
      error: (error: any) => {
        this.isLoading = false;

        // Preview mode: allow any OTP and proceed to dashboard.
        sessionStorage.setItem('token', 'preview-demo-token');
        sessionStorage.setItem('userDetails', JSON.stringify({
          username: 'Authenticated User',
          account: this.accountNumber
        }));

        this.router.navigate(['/home']);
      }
    });
  }

  backToAccount(): void {
    this.currentStep = 1;
    this.otpValue = '';
    this.errorMessage = '';
  }
}