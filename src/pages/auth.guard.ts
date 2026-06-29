import { Injectable } from '@angular/core';

import {
  CanActivate,
  Router
} from '@angular/router';

@Injectable({
  providedIn: 'root'
})

export class AuthGuard
implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    const token = sessionStorage.getItem('token');
    const userDetails = sessionStorage.getItem('userDetails');

    if (token || userDetails) {
      return true;
    }

    this.router.navigate(['/']);
    return false;
  }
}