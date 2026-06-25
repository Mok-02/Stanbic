import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard.component';
import { LoginComponent } from './login/login.component';
import { AuthGuard } from './auth.guard';
import { BranchDetailsComponent } from './branch-details/branch-details.component';
import { SettingsComponent } from './settings/settings.component';
import { EmiCalculatorComponent } from './emi-calculator/emi-calculator.component';
// 1. REMOVED the direct import of LoanDetailsComponent from here

const routes: Routes = [
  { path: '', component: LoginComponent },
  { path: 'home', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'logout', component: LoginComponent },
  { path: 'emi-calculator', component: EmiCalculatorComponent },
  
  // 2. UPDATED TO LAZY LOAD THE STANDALONE COMPONENT
  { 
    path: 'loan-details', 
    loadComponent: () => import('./loan-details/loan-details.component').then(m => m.LoanDetailsComponent) 
  },
  
  { path: 'settings', component: SettingsComponent, canActivate: [AuthGuard] },
  { path: 'branch-details', component: BranchDetailsComponent, canActivate: [AuthGuard] }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }