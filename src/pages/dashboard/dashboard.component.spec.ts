// src/app/pages/dashboard/dashboard.component.spec.ts
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Router } from '@angular/router';
import { describe, beforeEach, it, expect, vi } from 'vitest';
import { DashboardComponent } from './dashboard.component';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  
  // Mock Router implementation
  const mockRouter = {
    navigate: vi.fn()
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardComponent],
      providers: [
        { provide: Router, useValue: mockRouter }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should construct the dashboard component profile cleanly', () => {
    expect(component).toBeTruthy();
  });

  it('should invoke router execution matrices when target cards are accessed', () => {
    component.navigateTo('emi-calculator');
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/emi-calculator']);
  });
});