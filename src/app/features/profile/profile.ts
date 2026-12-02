
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {

  private fb = inject(FormBuilder);

  isEditMode = true;

  profileForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],

    headline: ['', Validators.required],
    summary: [''],

    country: [''],
    city: [''],

    yearsOfExperience: [0],
    currentJobTitle: [''],
    currentCompany: [''],

    profilePictureUrl: [''],
    linkedInUrl: [''],
    githubUrl: [''],
    portfolioUrl: ['']
  });

  get fullName(): string {
    const first = this.profileForm.get('firstName')?.value || '';
    const last = this.profileForm.get('lastName')?.value || '';

    return `${first} ${last}`.trim() || 'Your Name';
  }

  get profileInitials(): string {
    const first = this.profileForm.get('firstName')?.value || '';
    const last = this.profileForm.get('lastName')?.value || '';

    return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase() || 'U';
  }

  toggleEdit(): void {
    this.isEditMode = !this.isEditMode;
  }

  onSubmit(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    // Backend integration will be added after confirming
    // the actual Profile Service API contract.
  }
}
