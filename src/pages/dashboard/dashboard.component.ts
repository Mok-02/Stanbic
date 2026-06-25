import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormGroup, FormControl, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';

// Import Angular Material modules used in your template to fix the errors
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

// Interface matching the controls in your FormArray for strict type-checking
interface UserTaskForm {
  name: FormControl<string>;
  age: FormControl<string | number>;
  priority: FormControl<string | null>;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  // Using the modern inject() pattern standard in Angular 21+
  private readonly router = inject(Router);
  private readonly http = inject(HttpClient);

  profileImage = 'https://i.ibb.co/4pDNDk1/avatar.png';
  branchDetails: any;
  userDetails: any;
  editIndex: number | null = null;

  // Type-safe main form structure
  userForm = new FormGroup({
    users: new FormArray<FormGroup<UserTaskForm>>([])
  });

  ngOnInit(): void {
    this.fetchUserDetails();
  }

  // Safe getter for the users FormArray
  get users(): FormArray<FormGroup<UserTaskForm>> {
    return this.userForm.get('users') as FormArray<FormGroup<UserTaskForm>>;
  }

  // Type-safe control builder block
  createUser(): FormGroup<UserTaskForm> {
    return new FormGroup<UserTaskForm>({
      name: new FormControl<string>('', { nonNullable: true, validators: [Validators.required] }),
      age: new FormControl<string | number>('', { nonNullable: true, validators: [Validators.required] }),
      priority: new FormControl<string>('Medium')
    });
  }

  addUser(): void {
    this.users.push(this.createUser());
    this.editIndex = this.users.length - 1;
  }

  deleteUser(index: number): void {
    this.users.removeAt(index);
    if (this.editIndex === index) {
      this.editIndex = null;
    }
  }

  editUser(index: number): void {
    this.editIndex = index;
  }

  saveUser(): void {
    this.editIndex = null;
  }

  logout(): void {
    sessionStorage.removeItem('token');
    this.router.navigate(['/']);
  }

  goToBranchPage(): void {
    this.router.navigate(['/branch-details']);
  }

  fetchUserDetails(): void {
    this.http.get<any>('https://192.168.0.29:8766/ic-user/fetchUser?isProfile=true')
      .subscribe({
        next: (response) => {
          console.log(response);
          this.userDetails = response;
        },
        error: (error) => {
          console.error('ERROR:', error);
        }
      });
  }

  goToSettings(): void {
    this.router.navigate(['/settings']);
  }

  home(): void {
    this.router.navigate(['/home']);
  }
}