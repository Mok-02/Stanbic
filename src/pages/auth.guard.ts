import { Injectable } from '@angular/core';
import { AuthStorageService } from './auth-storage.service';

import {
  CanActivate,
  Router
} from '@angular/router';

@Injectable({
  providedIn: 'root'
})

export class AuthGuard
implements CanActivate {

  constructor(
    private router: Router,
    private authStorage: AuthStorageService
  ) {}

  canActivate(): boolean {
    const token = this.authStorage.getToken();
    const userDetails = sessionStorage.getItem('userDetails');

    if (token || userDetails) {
      return true;
    }

    this.router.navigate(['/']);
    return false;
  }
}