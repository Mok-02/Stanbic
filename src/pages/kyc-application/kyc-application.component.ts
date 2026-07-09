import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-kyc-application',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './kyc-application.component.html',
  styleUrls: ['./kyc-application.component.css']
})
export class KycApplicationComponent implements OnInit {
  kycForm!: FormGroup;
  
  // Track the absolute workflow step: 1 = Basic, 2 = Address, 3 = Review, 4 = Done
  currentStep: number = 1; 

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.kycForm = this.fb.group({
      // Step 1: Basic Info
      title: ['Mr', Validators.required],
      firstName: ['', Validators.required],
      middleName: [''], 
      lastName: ['', Validators.required],
      dob: ['', Validators.required],
      gender: ['', Validators.required],
      idNumber: ['', Validators.required],
      nationality: ['Kenyan', Validators.required],
      countryOfResidence: ['', Validators.required],
      maritalStatus: ['', Validators.required],
      dialCode: ['+91', Validators.required],
      mobileNumber: ['', [Validators.required, Validators.pattern(/^[0-9]+$/)]],
      email: ['', [Validators.required, Validators.email]],

      // Step 2: Address
      residentialAddress: ['', Validators.required],
      city: ['', Validators.required],
      zipCode: ['', Validators.required]
    });
  }

  // Allow tab clicking only for steps 1 and 2
  switchTab(tabIndex: number): void {
    if (tabIndex <= 2) {
      this.currentStep = tabIndex;
    }
  }

  // Go back one step
  goBack(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  // Dynamic progress calculation based on your current step position
  get formProgress(): number {
    if (this.currentStep === 1) return 60;
    if (this.currentStep === 2) return 80;
    if (this.currentStep === 3) return 95;
    return 100;
  }

  get dashOffset(): number {
    const strokePerimeter = 2 * Math.PI * 16; 
    return strokePerimeter - (this.formProgress / 100) * strokePerimeter;
  }

  // Dynamic checks to see if current step fields are valid
  isCurrentStepValid(): boolean {
    if (this.currentStep === 1) {
      // Check validation only for basic details fields
      const step1Fields = ['title', 'firstName', 'lastName', 'dob', 'gender', 'idNumber', 'nationality', 'countryOfResidence', 'maritalStatus', 'mobileNumber', 'email'];
      return step1Fields.every(field => this.kycForm.controls[field].valid);
    }
    if (this.currentStep === 2) {
      // Check validation for address fields
      return this.kycForm.controls['residentialAddress'].valid && 
             this.kycForm.controls['city'].valid && 
             this.kycForm.controls['zipCode'].valid;
    }
    return true;
  }

  onSubmit(): void {
    if (this.isCurrentStepValid()) {
      if (this.currentStep < 4) {
        this.currentStep++; // Advance to next phase
      } else {
        console.log('Final Application Submitted:', this.kycForm.value);
      }
    }
  }
}