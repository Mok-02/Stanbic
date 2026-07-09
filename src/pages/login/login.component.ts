// src/app/pages/login/login.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment.development';
import { AuthStorageService } from '../auth-storage.service';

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
    private http: HttpClient,
    private authStorage: AuthStorageService
  ) {}

  private buildAuthHeaders(): HttpHeaders {
    let headers = new HttpHeaders();

    if (environment.apiKeyHeader && environment.apiKeyValue) {
      headers = headers.set(environment.apiKeyHeader, environment.apiKeyValue);
    }

    return headers;
  }

  private handleAuthFallback(message: string): void {
    if (!environment.production && environment.enableMockAuth) {
      this.authStorage.setAuth('preview-demo-token', 'Bearer', 3600, {
        username: 'Authenticated User',
        account: this.accountNumber
      });
      this.router.navigate(['/home']);
      return;
    }

    this.errorMessage = message;
  }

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

    this.http.post(`${environment.apiBaseUrl}${environment.auth.generateOtp}`, payload, {
      headers: this.buildAuthHeaders()
    }).subscribe({
      next: () => {
        this.isLoading = false;
        this.currentStep = 2;
      },
      error: (error: any) => {
        this.isLoading = false;
        const status = error?.status;
        const message = error?.error?.message || error?.message || 'Unable to reach the authentication service.';
        this.errorMessage = status ? `Authentication failed (${status}): ${message}` : message;
        this.currentStep = 2;

        if (!environment.production && [0, 408, 500, 502, 503, 504].includes(status)) {
          this.handleAuthFallback('Authentication service timed out. Continuing in demo mode.');
        }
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

    this.http.post(`${environment.apiBaseUrl}${environment.auth.verifyOtp}`, payload, {
      headers: this.buildAuthHeaders()
    }).subscribe({
      next: (response: any) => {
        this.isLoading = false;

        const token = response?.token || response?.data?.token || response?.jwt || response?.accessToken;
        if (token) {
          this.authStorage.setAuth(token, response?.tokenType, response?.validityInSecs, {
            username: response?.user?.username || 'Authenticated User',
            account: this.accountNumber
          });
        } else {
          this.authStorage.setAuth('preview-demo-token', 'Bearer', 3600, {
            username: response?.user?.username || 'Authenticated User',
            account: this.accountNumber
          });
        }

        this.router.navigate(['/home']);
      },
      error: (error: any) => {
        this.isLoading = false;
        const status = error?.status;
        const message = error?.error?.message || error?.message || 'Unable to verify the OTP.';
        this.errorMessage = status ? `Verification failed (${status}): ${message}` : message;

        if (!environment.production && [0, 408, 500, 502, 503, 504].includes(status)) {
          this.handleAuthFallback('OTP verification timed out. Continuing in demo mode.');
        }
      }
    });
  }

  backToAccount(): void {
    this.currentStep = 1;
    this.otpValue = '';
    this.errorMessage = '';
  }
}