// src/app/core/services/loan-data.service.spec.ts
import { TestBed } from '@angular/core/testing';
import { describe, beforeEach, it, expect } from 'vitest';
import { LoanDataService, EmiCalculationDetails } from './loan.service';

describe('LoanDataService State Bridge Unit Tests', () => {
  let service: LoanDataService;

  // Set up standard mock payload matching your calculation outputs
  const mockEmiPayload: EmiCalculationDetails = {
    loanAmount: 40000,
    interestRate: 10.0,
    tenureYears: 1,
    emiAmount: 40000,
    totalInterest: 40000,
    totalPayable: 40000
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [LoanDataService]
    });
    service = TestBed.inject(LoanDataService);
  });

  it('should initialize the state cache with a null footprint', () => {
    expect(service).toBeTruthy();
    expect(service.getCalculationData()).toBeNull();
  });

  it('should successfully store and retrieve the calculation snapshot arrays', () => {
    // Inject mock calculation profile metrics
    service.setCalculationData(mockEmiPayload);

    const retrievedData = service.getCalculationData();
    expect(retrievedData).not.toBeNull();
    expect(retrievedData?.loanAmount).toBe(40000);
    expect(retrievedData?.interestRate).toBe(10.0);
    expect(retrievedData?.totalPayable).toBe(40000);
  });

  it('should completely wipe data frames when clearData is invoked', () => {
    // Prime the service state engine first
    service.setCalculationData(mockEmiPayload);
    
    // Trigger reset sequence
    service.clearData();

    expect(service.getCalculationData()).toBeNull();
  });
});