import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthStorageService {
  private readonly tokenKey = 'token';
  private readonly tokenTypeKey = 'tokenType';
  private readonly tokenValidityKey = 'tokenValidity';
  private readonly userDetailsKey = 'userDetails';

  setAuth(token: string, tokenType?: string, validityInSecs?: number, userDetails?: any): void {
    sessionStorage.setItem(this.tokenKey, token);

    if (tokenType) {
      sessionStorage.setItem(this.tokenTypeKey, tokenType);
    }

    if (validityInSecs !== undefined && validityInSecs !== null) {
      sessionStorage.setItem(this.tokenValidityKey, validityInSecs.toString());
    }

    if (userDetails) {
      sessionStorage.setItem(this.userDetailsKey, JSON.stringify(userDetails));
    }
  }

  getToken(): string | null {
    return sessionStorage.getItem(this.tokenKey);
  }

  getTokenType(): string | null {
    return sessionStorage.getItem(this.tokenTypeKey);
  }

  getTokenValidity(): string | null {
    return sessionStorage.getItem(this.tokenValidityKey);
  }

  getAuthorizationHeader(): string | null {
    const token = this.getToken();
    if (!token) {
      return null;
    }

    const tokenType = this.getTokenType() || 'Bearer';
    return `${tokenType} ${token}`;
  }

  clearAuth(): void {
    sessionStorage.removeItem(this.tokenKey);
    sessionStorage.removeItem(this.tokenTypeKey);
    sessionStorage.removeItem(this.tokenValidityKey);
    sessionStorage.removeItem(this.userDetailsKey);
  }
}
