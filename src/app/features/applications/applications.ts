
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';

type ApplicationStatus =
  | 'Applied'
  | 'Under Review'
  | 'Interview'
  | 'Shortlisted'
  | 'Offer'
  | 'Rejected'
  | 'Withdrawn';

type ApplicationType = 'Job' | 'Freelance';

interface ApplicationRecord {
  id: number;
  title: string;
  organization: string;
  type: ApplicationType;
  status: ApplicationStatus;
  appliedDate: string;
  lastUpdated: string;
  salaryOrBudget: string;
  contactPerson: string;
  notes: string;
}

@Component({
  selector: 'app-applications',
  standalone: true,
  imports: [FormsModule, DatePipe],
  templateUrl: './applications.html',
  styleUrl: './applications.css'
})
export class Applications {
  activeFilter = 'All';
  searchTerm = '';
  selectedApplication: ApplicationRecord | null = null;
  showForm = false;
  isEditMode = false;

  readonly statuses: ApplicationStatus[] = [
    'Applied',
    'Under Review',
    'Interview',
    'Shortlisted',
    'Offer',
    'Rejected',
    'Withdrawn'
  ];

  applications: ApplicationRecord[] = [
    {
      id: 1,
      title: 'Senior Java Developer',
      organization: 'Tech Solutions Inc.',
      type: 'Job',
      status: 'Interview',
      appliedDate: '2026-11-20',
      lastUpdated: '2026-11-28',
      salaryOrBudget: '$70,000 - $95,000',
      contactPerson: 'HR Team',
      notes: 'Technical interview scheduled. Prepare Java and Spring Boot topics.'
    },
    {
      id: 2,
      title: 'Angular Frontend Engineer',
      organization: 'Digital Ventures',
      type: 'Job',
      status: 'Under Review',
      appliedDate: '2026-11-22',
      lastUpdated: '2026-11-25',
      salaryOrBudget: 'PKR 250,000 - 350,000',
      contactPerson: 'Recruitment Team',
      notes: 'Application submitted through company career portal.'
    },
    {
      id: 3,
      title: 'Business Management Dashboard',
      organization: 'Startup Hub',
      type: 'Freelance',
      status: 'Applied',
      appliedDate: '2026-11-25',
      lastUpdated: '2026-11-25',
      salaryOrBudget: '$800 - $1,200',
      contactPerson: 'Project Client',
      notes: 'Proposal submitted with project timeline and estimated cost.'
    },
    {
      id: 4,
      title: 'Spring Boot Microservices',
      organization: 'CloudTech Labs',
      type: 'Freelance',
      status: 'Shortlisted',
      appliedDate: '2026-11-18',
      lastUpdated: '2026-11-27',
      salaryOrBudget: '$1,500 - $2,500',
      contactPerson: 'Hiring Manager',
      notes: 'Client requested additional details about microservices experience.'
    },
    {
      id: 5,
      title: 'Backend Software Engineer',
      organization: 'FinTech Labs',
      type: 'Job',
      status: 'Rejected',
      appliedDate: '2026-11-10',
      lastUpdated: '2026-11-19',
      salaryOrBudget: 'PKR 200,000 - 300,000',
      contactPerson: 'HR Team',
      notes: 'Received rejection notification.'
    }
  ];

  form: Omit<ApplicationRecord, 'id'> = this.createEmptyForm();

  private createEmptyForm(): Omit<ApplicationRecord, 'id'> {
    const today = new Date().toISOString().slice(0, 10);

    return {
      title: '',
      organization: '',
      type: 'Job',
      status: 'Applied',
      appliedDate: today,
      lastUpdated: today,
      salaryOrBudget: '',
      contactPerson: '',
      notes: ''
    };
  }

  get filteredApplications(): ApplicationRecord[] {
    const term = this.searchTerm.trim().toLowerCase();

    return this.applications.filter(application => {
      const matchesFilter =
        this.activeFilter === 'All' ||
        application.status === this.activeFilter ||
        application.type === this.activeFilter;

      const matchesSearch =
        !term ||
        application.title.toLowerCase().includes(term) ||
        application.organization.toLowerCase().includes(term);

      return matchesFilter && matchesSearch;
    });
  }

  get totalApplications(): number {
    return this.applications.length;
  }

  get activeApplications(): number {
    return this.applications.filter(application =>
      !['Rejected', 'Withdrawn', 'Offer'].includes(application.status)
    ).length;
  }

  get interviewCount(): number {
    return this.applications.filter(application =>
      application.status === 'Interview'
    ).length;
  }

  get offerCount(): number {
    return this.applications.filter(application =>
      application.status === 'Offer'
    ).length;
  }

  setFilter(filter: string): void {
    this.activeFilter = filter;
  }

  getStatusClass(status: ApplicationStatus): string {
    return 'status-' + status.toLowerCase().replace(/\s+/g, '-');
  }

  openAddForm(): void {
    this.form = this.createEmptyForm();
    this.isEditMode = false;
    this.showForm = true;
  }

  editApplication(application: ApplicationRecord): void {
    this.form = {
      title: application.title,
      organization: application.organization,
      type: application.type,
      status: application.status,
      appliedDate: application.appliedDate,
      lastUpdated: application.lastUpdated,
      salaryOrBudget: application.salaryOrBudget,
      contactPerson: application.contactPerson,
      notes: application.notes
    };

    this.selectedApplication = application;
    this.isEditMode = true;
    this.showForm = true;
  }

  saveApplication(): void {
    if (!this.form.title.trim() || !this.form.organization.trim()) {
      return;
    }

    this.form.lastUpdated = new Date().toISOString().slice(0, 10);

    if (this.isEditMode && this.selectedApplication) {
      this.applications = this.applications.map(application =>
        application.id === this.selectedApplication!.id
          ? { ...this.form, id: application.id }
          : application
      );
    } else {
      const newApplication: ApplicationRecord = {
        ...this.form,
        id: Date.now()
      };

      this.applications = [newApplication, ...this.applications];
    }

    this.closeForm();
  }

  closeForm(): void {
    this.showForm = false;
    this.isEditMode = false;
    this.selectedApplication = null;
    this.form = this.createEmptyForm();
  }

  deleteApplication(id: number): void {
    const confirmed = confirm('Are you sure you want to delete this application?');

    if (!confirmed) return;

    this.applications = this.applications.filter(item => item.id !== id);
    this.closeForm();
  }

  viewApplication(application: ApplicationRecord): void {
    this.selectedApplication = application;
    this.showForm = false;
  }

  closeDetails(): void {
    this.selectedApplication = null;
  }
}
