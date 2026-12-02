
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface PreferenceOptions {
  jobTitles: string[];
  employmentTypes: string[];
  workModes: string[];
  locations: string[];
  industries: string[];
  minSalary: number | null;
  maxSalary: number | null;
  salaryCurrency: string;
  willingToRelocate: boolean;
  noticePeriod: string;
  additionalNotes: string;
}

@Component({
  selector: 'app-preferences',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './preferences.html',
  styleUrl: './preferences.css'
})
export class Preferences {
  preferences: PreferenceOptions = {
    jobTitles: ['Software Engineer'],
    employmentTypes: ['Full-time'],
    workModes: ['Remote'],
    locations: [],
    industries: [],
    minSalary: null,
    maxSalary: null,
    salaryCurrency: 'USD',
    willingToRelocate: false,
    noticePeriod: 'Immediately',
    additionalNotes: ''
  };

  readonly employmentTypeOptions = [
    'Full-time',
    'Part-time',
    'Contract',
    'Internship',
    'Freelance'
  ];

  readonly workModeOptions = [
    'Remote',
    'Hybrid',
    'On-site'
  ];

  readonly industryOptions = [
    'Information Technology',
    'Software Development',
    'Banking & Finance',
    'E-commerce',
    'Healthcare',
    'Education',
    'Telecommunications',
    'Consulting',
    'Other'
  ];

  jobTitleInput = '';
  locationInput = '';

  successMessage = '';
  errorMessage = '';

  addJobTitle(): void {
    const title = this.jobTitleInput.trim();

    if (!title) return;

    if (this.preferences.jobTitles.some(
      item => item.toLowerCase() === title.toLowerCase()
    )) {
      this.errorMessage = 'This job title has already been added.';
      this.successMessage = '';
      return;
    }

    this.preferences.jobTitles = [...this.preferences.jobTitles, title];
    this.jobTitleInput = '';
    this.clearMessages();
  }

  removeJobTitle(title: string): void {
    this.preferences.jobTitles =
      this.preferences.jobTitles.filter(item => item !== title);
  }

  addLocation(): void {
    const location = this.locationInput.trim();

    if (!location) return;

    if (this.preferences.locations.some(
      item => item.toLowerCase() === location.toLowerCase()
    )) {
      this.errorMessage = 'This location has already been added.';
      this.successMessage = '';
      return;
    }

    this.preferences.locations = [...this.preferences.locations, location];
    this.locationInput = '';
    this.clearMessages();
  }

  removeLocation(location: string): void {
    this.preferences.locations =
      this.preferences.locations.filter(item => item !== location);
  }

  toggleEmploymentType(type: string, checked: boolean): void {
    this.preferences.employmentTypes = this.updateSelection(
      this.preferences.employmentTypes,
      type,
      checked
    );
  }

  toggleWorkMode(mode: string, checked: boolean): void {
    this.preferences.workModes = this.updateSelection(
      this.preferences.workModes,
      mode,
      checked
    );
  }

  toggleIndustry(industry: string, checked: boolean): void {
    this.preferences.industries = this.updateSelection(
      this.preferences.industries,
      industry,
      checked
    );
  }

  private updateSelection(
    current: string[],
    value: string,
    checked: boolean
  ): string[] {
    if (checked) {
      return current.includes(value) ? current : [...current, value];
    }

    return current.filter(item => item !== value);
  }

  savePreferences(): void {
    if (this.preferences.minSalary !== null &&
        this.preferences.maxSalary !== null &&
        this.preferences.minSalary > this.preferences.maxSalary) {
      this.errorMessage = 'Minimum salary cannot be greater than maximum salary.';
      this.successMessage = '';
      return;
    }

    this.errorMessage = '';
    this.successMessage = 'Your career preferences have been saved for this session.';

    // Backend API integration will be added after verifying the actual API contract.
  }

  resetPreferences(): void {
    this.preferences = {
      jobTitles: [],
      employmentTypes: [],
      workModes: [],
      locations: [],
      industries: [],
      minSalary: null,
      maxSalary: null,
      salaryCurrency: 'USD',
      willingToRelocate: false,
      noticePeriod: 'Immediately',
      additionalNotes: ''
    };

    this.jobTitleInput = '';
    this.locationInput = '';
    this.clearMessages();
  }

  private clearMessages(): void {
    this.errorMessage = '';
    this.successMessage = '';
  }

  get selectedPreferenceCount(): number {
    return this.preferences.jobTitles.length
      + this.preferences.employmentTypes.length
      + this.preferences.workModes.length
      + this.preferences.locations.length
      + this.preferences.industries.length;
  }
}
