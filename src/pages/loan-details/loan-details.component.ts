// src/app/pages/loan-details/loan-details.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { LoanDataService } from 'src/pages/services/loan.service';

@Component({
  selector: 'app-loan-details',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MatIconModule],
  templateUrl: './loan-details.component.html',
  styleUrls: ['./loan-details.component.scss']
})
export class LoanDetailsComponent implements OnInit {
  loanForm!: FormGroup;
  currentStage: number = 2; // Matches Stage 2 (Loan Details) active in your Figma sheet

  // Quantities bridged straight from the EMI calculator service
  calculatedAmount = 0;
  calculatedInterestPayable = 0;
  calculatedTenure = '1 year';
  calculatedPrincipal = 0;
  calculatedEmi = 0;
  calculatedTotalPayable = 0;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private loanDataService: LoanDataService
  ) {}

  ngOnInit(): void {
    // Intercept data from the active EMI calculator session
    const emiDetails = this.loanDataService.getCalculationData();
    if (emiDetails) {
      this.calculatedAmount = emiDetails.loanAmount;
      this.calculatedInterestPayable = emiDetails.totalInterest;
      this.calculatedTenure = `${emiDetails.tenureYears} ${emiDetails.tenureYears === 1 ? 'year' : 'years'}`;
      this.calculatedPrincipal = emiDetails.loanAmount;
      this.calculatedEmi = emiDetails.emiAmount;
      this.calculatedTotalPayable = emiDetails.totalPayable;
    } else {
      // Default fallback mocks matching your precise Figma picture values
      this.calculatedAmount = 400000;
      this.calculatedInterestPayable = 400000;
      this.calculatedTenure = '1 year';
      this.calculatedPrincipal = 400000;
      this.calculatedEmi = 400000;
      this.calculatedTotalPayable = 400000;
    }

    this.loanForm = this.fb.group({
      purposeOfLoan: ['Business Expansion', Validators.required],
      hasCollateral: ['No', Validators.required],
      hasExistingFacilities: ['No', Validators.required]
    });
  }

  nextStep(): void {
    if (this.loanForm.valid) {
      this.currentStage = 3; // Collapses view and opens Stage 3 (Document Upload)
      console.log('Loan stage 2 captured successfully:', this.loanForm.value);
    } else {
      this.loanForm.markAllAsTouched();
    }
  }

  goToNextStage(): void {
    if (this.currentStage < 9) {
      this.currentStage += 1;
    }
  }

  goToPreviousStage(): void {
    if (this.currentStage > 2) {
      this.currentStage -= 1;
    }
  }

  getStepClass(step: number): string {
    if (step < this.currentStage) {
      return 'step-node done';
    }
    if (step === this.currentStage) {
      return 'step-node active';
    }
    return 'step-node pending';
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}