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
  activeTab: 'basic' | 'address' = 'basic';

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.kycForm = this.fb.group({
      // Basic Info Panel Inputs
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

      // Address Panel Inputs
      residentialAddress: ['', Validators.required],
      city: ['', Validators.required],
      zipCode: ['', Validators.required]
    });
  }

  switchTab(tab: 'basic' | 'address'): void {
    this.activeTab = tab;
  }

  // Calculate dynamic progress across all filled inputs
  get formProgress(): number {
    if (!this.kycForm) return 0;
    const controls = this.kycForm.controls;
    const totalFields = Object.keys(controls).length;
    let validFields = 0;

    for (const name in controls) {
      if (controls[name].valid) {
        validFields++;
      }
    }
    return Math.round((validFields / totalFields) * 100);
  }

  get dashOffset(): number {
    const strokePerimeter = 2 * Math.PI * 16; 
    return strokePerimeter - (this.formProgress / 100) * strokePerimeter;
  }

  onSubmit(): void {
    if (this.activeTab === 'basic') {
      // Step 1 check completed, safely forward user to step 2 view
      this.switchTab('address');
    } else if (this.kycForm.valid) {
      // Final submission payload processed here
      console.log('Complete Form Data payload:', this.kycForm.value);
    }
  }
}