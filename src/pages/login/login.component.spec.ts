import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { of } from 'rxjs';
// Explicitly import testing utilities from vitest
import { describe, beforeEach, it, expect, vi } from 'vitest';
import { environment } from 'src/environments/environment.development';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;

  const mockRouter = {
    navigate: vi.fn()
  };
  const mockHttpClient = {
    post: vi.fn()
  };

  beforeEach(async () => {
    mockHttpClient.post.mockReset();
    mockHttpClient.post.mockReturnValue(of({}));

    await TestBed.configureTestingModule({
      imports: [LoginComponent, ReactiveFormsModule],
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: HttpClient, useValue: mockHttpClient }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should send the configured API key header when requesting an OTP', () => {
    environment.apiKeyHeader = 'X-API-KEY';
    environment.apiKeyValue = 'test-api-key';

    component.accountNumber = '1234567890';
    component.requestOtp();

    expect(mockHttpClient.post).toHaveBeenCalled();
    const [url, payload, options] = mockHttpClient.post.mock.calls[0];
    expect(url).toBe(`${environment.apiBaseUrl}${environment.auth.generateOtp}`);
    expect(payload).toEqual({ accountNumber: '1234567890' });
    expect(options?.headers).toBeInstanceOf(HttpHeaders);
    expect(options.headers.get(environment.apiKeyHeader)).toBe('test-api-key');
  });
});