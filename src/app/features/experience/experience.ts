
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface WorkExperience {
  id: number;
  jobTitle: string;
  company: string;
  location: string;
  employmentType: string;
  startDate: string;
  endDate: string;
  currentlyWorking: boolean;
  description: string;
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class Experience {

  experiences: WorkExperience[] = [
    {
      id: 1,
      jobTitle: 'Senior Software Engineer',
      company: 'ABC Technologies',
      location: 'Karachi, Pakistan',
      employmentType: 'Full-time',
      startDate: '2023-01',
      endDate: '',
      currentlyWorking: true,
      description: 'Developing enterprise applications using Java, Spring Boot and Angular. Working with REST APIs and microservices.'
    },
    {
      id: 2,
      jobTitle: 'Software Engineer',
      company: 'XYZ Solutions',
      location: 'Hyderabad, Pakistan',
      employmentType: 'Full-time',
      startDate: '2020-06',
      endDate: '2022-12',
      currentlyWorking: false,
      description: 'Developed backend services, integrated APIs and worked with relational databases.'
    }
  ];

  form = {
    jobTitle: '',
    company: '',
    location: '',
    employmentType: 'Full-time',
    startDate: '',
    endDate: '',
    currentlyWorking: false,
    description: ''
  };

  editingId: number | null = null;

  get totalExperience(): number {
    return this.experiences.length;
  }

  get currentPosition(): WorkExperience | undefined {
    return this.experiences.find(item => item.currentlyWorking);
  }

  saveExperience(): void {
    if (
      !this.form.jobTitle.trim() ||
      !this.form.company.trim() ||
      !this.form.startDate
    ) {
      return;
    }

    if (this.form.currentlyWorking) {
      this.form.endDate = '';
    }

    const experience: WorkExperience = {
      ...this.form,
      id: this.editingId ?? Date.now()
    };

    if (this.editingId !== null) {
      this.experiences = this.experiences.map(item =>
        item.id === this.editingId ? experience : item
      );
    } else {
      this.experiences = [experience, ...this.experiences];
    }

    this.resetForm();
  }

  editExperience(item: WorkExperience): void {
    this.editingId = item.id;
    this.form = { ...item };
  }

  deleteExperience(id: number): void {
    this.experiences = this.experiences.filter(item => item.id !== id);

    if (this.editingId === id) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.editingId = null;

    this.form = {
      jobTitle: '',
      company: '',
      location: '',
      employmentType: 'Full-time',
      startDate: '',
      endDate: '',
      currentlyWorking: false,
      description: ''
    };
  }

  formatDate(value: string): string {
    if (!value) return 'Present';

    const [year, month] = value.split('-');
    const date = new Date(Number(year), Number(month) - 1);

    return date.toLocaleDateString('en-US', {
      month: 'short',
      year: 'numeric'
    });
  }

  getDuration(item: WorkExperience): string {
    const start = new Date(item.startDate + '-01');
    const end = item.currentlyWorking
      ? new Date()
      : new Date(item.endDate + '-01');

    if (!item.startDate || (!item.currentlyWorking && !item.endDate)) {
      return '';
    }

    const months =
      (end.getFullYear() - start.getFullYear()) * 12 +
      end.getMonth() - start.getMonth() + 1;

    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;

    const parts: string[] = [];

    if (years > 0) parts.push(`${years} yr${years > 1 ? 's' : ''}`);
    if (remainingMonths > 0) {
      parts.push(`${remainingMonths} mo${remainingMonths > 1 ? 's' : ''}`);
    }

    return parts.join(' ') || 'Less than a month';
  }
}
