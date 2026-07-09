import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment.development';
import { AuthStorageService } from '../auth-storage.service';

export interface EmiCalculationDetails {
  loanAmount: number;
  interestRate: number;
  tenureYears: number;
  emiAmount: number;
  totalInterest: number;
  totalPayable: number;
}

@Injectable({
  providedIn: 'root'
})
export class LoanService {
  constructor(
    private http: HttpClient,
    private authStorage: AuthStorageService
  ) {}

  calculateEmi(payload: any): Observable<any> {
    let headers = new HttpHeaders();
    if (environment.apiKeyHeader && environment.apiKeyValue) {
      headers = headers.set(environment.apiKeyHeader, environment.apiKeyValue);
    }

    const authorizationHeader = this.authStorage.getAuthorizationHeader();
    if (authorizationHeader) {
      headers = headers.set('Authorization', authorizationHeader);
    }

    return this.http.post<any>(
      `${environment.apiBaseUrl}${environment.loan.emiCalculation}`,
      payload,
      { headers }
    );
  }
}

@Injectable({
  providedIn: 'root'
})
export class LoanDataService {
  private calculationSnapshot: EmiCalculationDetails | null = null;

  setCalculationData(data: EmiCalculationDetails): void {
    this.calculationSnapshot = data;
  }

  getCalculationData(): EmiCalculationDetails | null {
    return this.calculationSnapshot;
  }

  clearData(): void {
    this.calculationSnapshot = null;
  }
}
