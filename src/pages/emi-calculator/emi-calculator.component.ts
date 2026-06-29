import { Component } from '@angular/core';
import { LoanService, LoanDataService } from '../services/loan.service';
import {
  FormGroup,
  FormControl,
  Validators
} from '@angular/forms';
import { environment } from 'src/environments/environment.development';
import { Router } from '@angular/router';

@Component({
  selector: 'app-emi-calculator',
  templateUrl: './emi-calculator.component.html',
  styleUrls: ['./emi-calculator.component.scss']
})
export class EmiCalculatorComponent {

  principalPercent = 0;
  interestPercent = 0;
  emiResult: any;
  errorMessage = '';
  emiForm = new FormGroup({

    principleAmount: new FormControl(
      2000,
      Validators.required
    ),

    numberOfMonths: new FormControl(
      13,
      Validators.required
    ),

    firstRepaymentDate: new FormControl(
      '2026-06-04',
      Validators.required
    )

  });

  constructor(
    private loanService: LoanService,
    private loanDataService: LoanDataService,
    private router: Router
  ) {}
  
  applyNow() {
    this.router.navigate(['/loan-details']);
  }

  calculateEmi() {
    const payload = {
      principleAmount: this.emiForm.value.principleAmount,
      interestRate: 10.55,
      numberOfMonths: this.emiForm.value.numberOfMonths,
      firstRepaymentDate: this.emiForm.value.firstRepaymentDate
    };

    this.loanService.calculateEmi(payload).subscribe({
      next: (response) => {
        const data = response?.data || response;
        this.applyEmiResult(data);
      },
      error: (error) => {
        console.warn('EMI API failed, using local fallback calculation', error);
        this.errorMessage = 'Using preview EMI calculation because backend request failed.';
        const fallback = this.calculateLocalEmi(
          Number(this.emiForm.value.principleAmount),
          10.55,
          Number(this.emiForm.value.numberOfMonths)
        );
        this.applyEmiResult(fallback);
      }
    });
  }

  private applyEmiResult(data: any): void {
    const emiData = {
      principal: Number(data.principal ?? data.loanAmount ?? this.emiForm.value.principleAmount),
      totalInterest: Number(data.totalInterest ?? data.interest ?? 0),
      monthlyPayment: Number(data.monthlyPayment ?? data.emiAmount ?? 0),
      totalRepaymentAmount: Number(data.totalRepaymentAmount ?? data.totalPayable ?? 0),
      numberOfMonths: Number(this.emiForm.value.numberOfMonths),
      interestRate: 10.55
    };

    this.emiResult = emiData;
    const total = emiData.totalRepaymentAmount;
    this.principalPercent = total ? Math.round((emiData.principal / total) * 100) : 0;
    this.interestPercent = 100 - this.principalPercent;

    sessionStorage.setItem('emiData', JSON.stringify(emiData));

    this.loanDataService.setCalculationData({
      loanAmount: emiData.principal,
      interestRate: emiData.interestRate,
      tenureYears: Number(this.emiForm.value.numberOfMonths) / 12,
      emiAmount: emiData.monthlyPayment,
      totalInterest: emiData.totalInterest,
      totalPayable: emiData.totalRepaymentAmount
    });
  }

  private calculateLocalEmi(principal: number, annualRate: number, numberOfMonths: number) {
    const monthlyRate = (annualRate / 12) / 100;
    let monthlyPayment = 0;

    if (monthlyRate === 0) {
      monthlyPayment = principal / numberOfMonths;
    } else {
      monthlyPayment = (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfMonths)) /
        (Math.pow(1 + monthlyRate, numberOfMonths) - 1);
    }

    const totalPayable = monthlyPayment * numberOfMonths;
    const totalInterest = totalPayable - principal;

    return {
      principal,
      totalInterest: Math.round(totalInterest),
      monthlyPayment: Math.round(monthlyPayment),
      totalRepaymentAmount: Math.round(totalPayable)
    };
  }

}