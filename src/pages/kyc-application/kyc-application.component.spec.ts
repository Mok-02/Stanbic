import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { KycApplicationComponent } from './kyc-application.component';
import { beforeEach, describe, expect, it } from 'vitest';

describe('KycApplicationComponent', () => {
  let component: KycApplicationComponent;
  let fixture: ComponentFixture<KycApplicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule, KycApplicationComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(KycApplicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the KYC application component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default mocked data from document scan', () => {
    expect(component.kycForm.get('firstName')?.value).toBe('Rajesh');
    expect(component.kycForm.get('idNumber')?.value).toBe('9876543678');
  });

  it('should invalidate form if required values are cleared', () => {
    component.kycForm.get('firstName')?.setValue('');
    expect(component.kycForm.valid).toBeFalsy();
  });
});