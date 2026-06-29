// src/app/pages/loan-details/loan-details.component.spec.ts
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Router } from '@angular/router';
import { describe, beforeEach, it, expect, vi } from 'vitest';
import { LoanDetailsComponent } from './loan-details.component';
import { LoanDataService } from 'src/pages/services/loan.service';

describe('LoanDetailsComponent Unit Validations', () => {
  let component: LoanDetailsComponent;
  let fixture: ComponentFixture<LoanDetailsComponent>;

  const mockRouter = { navigate: vi.fn() };
  const mockService = {
    getCalculationData: vi.fn(() => ({
      loanAmount: 40000,
      interestRate: 10.0,
      tenureYears: 1,
      emiAmount: 40000,
      totalInterest: 40000,
      totalPayable: 40000
    }))
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoanDetailsComponent],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: LoanDataService, useValue: mockService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoanDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should initialize successfully with service records intact', () => {
    expect(component).toBeTruthy();
    expect(component.calculatedAmount).toBe(400000);
  });

  it('should progress forward when completing step validations', () => {
    component.nextStep();
    expect(component.currentStage).toBe(3);
  });
});