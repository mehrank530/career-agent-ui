
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface EducationRecord {
  id: number;
  degree: string;
  institution: string;
  fieldOfStudy: string;
  location: string;
  grade: string;
  startDate: string;
  endDate: string;
  currentlyStudying: boolean;
  description: string;
}

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './education.html',
  styleUrl: './education.css'
})
export class Education {

  educations: EducationRecord[] = [
    {
      id: 1,
      degree: 'Bachelor of Science',
      institution: 'Example University',
      fieldOfStudy: 'Computer Science',
      location: 'Pakistan',
      grade: '3.5 CGPA',
      startDate: '2018-09',
      endDate: '2022-06',
      currentlyStudying: false,
      description: 'Studied software development, databases, data structures and computer networks.'
    },
    {
      id: 2,
      degree: 'Master of Science',
      institution: 'Example Institute',
      fieldOfStudy: 'Software Engineering',
      location: 'Pakistan',
      grade: '',
      startDate: '2025-09',
      endDate: '',
      currentlyStudying: true,
      description: 'Currently pursuing advanced studies in software engineering.'
    }
  ];

  form = {
    degree: '',
    institution: '',
    fieldOfStudy: '',
    location: '',
    grade: '',
    startDate: '',
    endDate: '',
    currentlyStudying: false,
    description: ''
  };

  editingId: number | null = null;

  get totalEducation(): number {
    return this.educations.length;
  }

  get currentStudies(): number {
    return this.educations.filter(item => item.currentlyStudying).length;
  }

  saveEducation(): void {
    if (
      !this.form.degree.trim() ||
      !this.form.institution.trim() ||
      !this.form.startDate
    ) {
      return;
    }

    if (this.form.currentlyStudying) {
      this.form.endDate = '';
    }

    const record: EducationRecord = {
      ...this.form,
      id: this.editingId ?? Date.now()
    };

    if (this.editingId !== null) {
      this.educations = this.educations.map(item =>
        item.id === this.editingId ? record : item
      );
    } else {
      this.educations = [record, ...this.educations];
    }

    this.resetForm();
  }

  editEducation(item: EducationRecord): void {
    this.editingId = item.id;
    this.form = { ...item };
  }

  deleteEducation(id: number): void {
    this.educations = this.educations.filter(item => item.id !== id);

    if (this.editingId === id) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.editingId = null;

    this.form = {
      degree: '',
      institution: '',
      fieldOfStudy: '',
      location: '',
      grade: '',
      startDate: '',
      endDate: '',
      currentlyStudying: false,
      description: ''
    };
  }

  formatDate(value: string): string {
    if (!value) return 'Present';

    const [year, month] = value.split('-');

    return new Date(Number(year), Number(month) - 1)
      .toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric'
      });
  }
}
