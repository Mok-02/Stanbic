import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LoginComponent } from './login/login.component';
import { SigninComponent } from './signin/signin.component';
import { AuthGuard } from './auth.guard';
import { BranchDetailsComponent } from './branch-details/branch-details.component';
import { SettingsComponent } from './settings/settings.component';
import { EmiCalculatorComponent } from './emi-calculator/emi-calculator.component';

const routes: Routes = [
  { path: '', component: SigninComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signin', component: SigninComponent },
  { path: 'home', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'logout', component: LoginComponent },
  { path: 'emi-calculator', component: EmiCalculatorComponent },
  {
    path: 'kyc-application',
    loadComponent: () =>
      import('./kyc-application/kyc-application.component').then(m => m.KycApplicationComponent)
  },
  {
    path: 'loan-details',
    loadComponent: () =>
      import('./loan-details/loan-details.component').then(m => m.LoanDetailsComponent)
  },
  { path: 'settings', component: SettingsComponent, canActivate: [AuthGuard] },
  { path: 'branch-details', component: BranchDetailsComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}