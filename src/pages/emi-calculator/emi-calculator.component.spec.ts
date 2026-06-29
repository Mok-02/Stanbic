import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EmiCalculatorComponent } from './emi-calculator.component';
import { LoanService } from 'src/pages/services/loan.service';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
// Explicitly import testing utilities from vitest
import { describe, beforeEach, it, expect, vi } from 'vitest';

describe('EmiCalculatorComponent', () => {
  let component: EmiCalculatorComponent;
  let fixture: ComponentFixture<EmiCalculatorComponent>;

  const mockLoanService = {
    calculateEmi: vi.fn()
  };
  const mockRouter = {
    navigate: vi.fn()
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmiCalculatorComponent, ReactiveFormsModule],
      providers: [
        { provide: LoanService, useValue: mockLoanService },
        { provide: Router, useValue: mockRouter }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EmiCalculatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
