import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  currentStep: 1 | 2 = 1; // 1 = Account Input, 2 = OTP Input
  isLoading = false;
  errorMessage = '';

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      accountNumber: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      otp: ['']
    });
  }

  requestOtp(): void {
    if (this.loginForm.get('accountNumber')?.invalid) {
      this.loginForm.get('accountNumber')?.markAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    // Mocking an API delay for generating the OTP
    setTimeout(() => {
      this.isLoading = false;
      this.currentStep = 2; // Move to OTP step
      
      // Set conditional validators for OTP input dynamically
      this.loginForm.get('otp')?.setValidators([Validators.required, Validators.minLength(4)]);
      this.loginForm.get('otp')?.updateValueAndValidity();
      
      console.log('Dummy OTP generated! Use any valid 4+ digit sequence.');
    }, 1000);
  }

  verifyOtp(): void {
    if (this.loginForm.get('otp')?.invalid) {
      this.loginForm.get('otp')?.markAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    setTimeout(() => {
      this.isLoading = false;
      const enteredOtp = this.loginForm.get('otp')?.value;

      // Dummy check: Accept '1234' or any 4 digit matching logic you want
      if (enteredOtp === '1234' || enteredOtp === '0000') {
        // Save dummy mock session context matching your Guards
        sessionStorage.setItem('userDetails', JSON.stringify({ username: 'Mock User', account: this.loginForm.get('accountNumber')?.value }));
        
        // Redirect right into home/dashboard page
        this.router.navigate(['/home']);
      } else {
        this.errorMessage = 'Invalid dummy OTP! Try using "1234"';
      }
    }, 1000);
  }

  backToAccount(): void {
    this.currentStep = 1;
    this.loginForm.get('otp')?.clearValidators();
    this.loginForm.get('otp')?.updateValueAndValidity();
    this.errorMessage = '';
  }
}