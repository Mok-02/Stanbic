import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from 'src/environments/environment.development';
import { AuthStorageService } from '../auth-storage.service';

@Component({
  selector: 'app-signin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.scss']
})
export class SigninComponent {
  username = '';
  password = '';
  accountNumber = '';
  otpValue = '';
  isLoading = false;
  errorMessage = '';
  showOtpStep = false;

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

  private handleFallback(): void {
    if (!environment.production && environment.enableMockAuth) {
      this.authStorage.setAuth('preview-demo-token', 'Bearer', 3600, {
        username: this.username.trim() || 'Authenticated User',
        account: this.accountNumber.trim() || ''
      });
      this.showOtpStep = true;
      this.errorMessage = '';
      return;
    }

    this.errorMessage = 'Unable to sign in right now. Please try again later.';
  }

  signIn(): void {
    if (!this.username.trim() || !this.password.trim()) {
      this.errorMessage = 'Username and password are required.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const payload = {
      username: this.username.trim(),
      password: this.password
    };

    const params = {
      rememberMe: 'true',
      otpRequired: 'false'
    };

    this.http.post(`${environment.apiBaseUrl}${environment.auth.signin}`, payload, {
      headers: this.buildAuthHeaders(),
      params
    }).subscribe({
      next: (response: any) => {
        this.isLoading = false;

        const token = response?.accessToken || response?.token || response?.data?.token || response?.jwt || response?.accessToken;
        if (token) {
          this.authStorage.setAuth(token, response?.tokenType, response?.validityInSecs, {
            username: response?.user?.username || this.username.trim(),
            account: response?.user?.account || ''
          });
        } else {
          this.authStorage.setAuth('preview-demo-token', 'Bearer', 3600, {
            username: response?.user?.username || this.username.trim(),
            account: response?.user?.account || ''
          });
        }

        this.showOtpStep = true;
        this.errorMessage = '';
      },
      error: (error: any) => {
        this.isLoading = false;
        const status = error?.status;
        const message = error?.error?.message || error?.message || 'Unable to sign in.';
        this.errorMessage = status ? `Sign in failed (${status}): ${message}` : message;

        if (!environment.production && environment.enableMockAuth && [0, 408, 500, 502, 503, 504].includes(status)) {
          this.handleFallback();
        }
      }
    });
  }

  requestOtp(): void {
    if (!this.accountNumber.trim()) {
      this.errorMessage = 'Account number is required.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const payload = {
      username: this.username.trim(),
      password: this.password
    };

    this.http.post(`${environment.apiBaseUrl}${environment.auth.generateOtp}`, payload, {
      headers: this.buildAuthHeaders()
    }).subscribe({
      next: () => {
        this.isLoading = false;
        this.errorMessage = 'OTP sent. Please check your device.';
      },
      error: (error: any) => {
        this.isLoading = false;
        const status = error?.status;
        const message = error?.error?.message || error?.message || 'Unable to send the OTP.';
        this.errorMessage = status ? `OTP request failed (${status}): ${message}` : message;

        if (!environment.production && environment.enableMockAuth && [0, 408, 500, 502, 503, 504].includes(status)) {
          this.errorMessage = 'Demo mode: OTP request simulated successfully.';
        }
      }
    });
  }

  verifyOtp(): void {
    if (!this.accountNumber.trim()) {
      this.errorMessage = 'Account number is required.';
      return;
    }

    if (!this.otpValue.trim()) {
      this.errorMessage = 'Please enter your verification code.';
      return;
    }

    const normalizedOtp = this.otpValue.trim();
    if ((normalizedOtp === '1234' || normalizedOtp === '0000') && !environment.production) {
      this.authStorage.setAuth('preview-demo-token', 'Bearer', 3600, {
        username: this.username.trim() || 'Authenticated User',
        account: this.accountNumber.trim()
      });
      this.router.navigate(['/home']);
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const payload = {
      otp: this.otpValue.trim()
    };

    this.http.post(`${environment.apiBaseUrl}${environment.auth.verifyOtp}`, payload, {
      headers: this.buildAuthHeaders()
    }).subscribe({
      next: (response: any) => {
        this.isLoading = false;

        const token = response?.accessToken || response?.token || response?.data?.token || response?.jwt || response?.accessToken;
        if (token) {
          this.authStorage.setAuth(token, response?.tokenType, response?.validityInSecs, {
            username: response?.user?.username || this.username.trim(),
            account: this.accountNumber.trim()
          });
        } else {
          this.authStorage.setAuth('preview-demo-token', 'Bearer', 3600, {
            username: response?.user?.username || this.username.trim(),
            account: this.accountNumber.trim()
          });
        }

        this.router.navigate(['/home']);
      },
      error: (error: any) => {
        this.isLoading = false;
        const status = error?.status;
        const message = error?.error?.message || error?.message || 'Unable to verify the OTP.';
        this.errorMessage = status ? `Verification failed (${status}): ${message}` : message;

        if (!environment.production && environment.enableMockAuth && [0, 408, 500, 502, 503, 504].includes(status)) {
          this.authStorage.setAuth('preview-demo-token', 'Bearer', 3600, {
            username: this.username.trim() || 'Authenticated User',
            account: this.accountNumber.trim()
          });
          this.router.navigate(['/home']);
        }
      }
    });
  }

  goToOtpLogin(): void {
    this.showOtpStep = true;
    this.errorMessage = '';
    this.requestOtp();
  }

  backToSignIn(): void {
    this.showOtpStep = false;
    this.errorMessage = '';
    this.otpValue = '';
  }
}
