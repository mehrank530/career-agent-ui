
import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';

interface ResumeFileRecord {
  id: number;
  name: string;
  size: number;
  uploadedAt: Date;
  isPrimary: boolean;
  file: File;
}

@Component({
  selector: 'app-resumes',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './resumes.html',
  styleUrl: './resumes.css'
})
export class Resumes {

  resumes: ResumeFileRecord[] = [];

  errorMessage = '';
  successMessage = '';

  readonly maxFileSize = 10 * 1024 * 1024;

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    this.errorMessage = '';
    this.successMessage = '';

    if (!file) return;

    const extension = file.name.split('.').pop()?.toLowerCase();
    const allowedExtensions = ['pdf', 'doc', 'docx'];

    if (!extension || !allowedExtensions.includes(extension)) {
      this.errorMessage = 'Please select a PDF, DOC or DOCX file.';
      input.value = '';
      return;
    }

    if (file.size > this.maxFileSize) {
      this.errorMessage = 'File size must not exceed 10 MB.';
      input.value = '';
      return;
    }

    const isFirstResume = this.resumes.length === 0;

    const resume: ResumeFileRecord = {
      id: Date.now(),
      name: file.name,
      size: file.size,
      uploadedAt: new Date(),
      isPrimary: isFirstResume,
      file
    };

    this.resumes = [...this.resumes, resume];

    this.successMessage = `${file.name} added successfully.`;

    input.value = '';
  }

  setPrimary(id: number): void {
    this.resumes = this.resumes.map(resume => ({
      ...resume,
      isPrimary: resume.id === id
    }));

    this.successMessage = 'Primary resume updated.';
    this.errorMessage = '';
  }

  downloadResume(resume: ResumeFileRecord): void {
    const url = URL.createObjectURL(resume.file);
    const link = document.createElement('a');

    link.href = url;
    link.download = resume.name;
    link.click();

    URL.revokeObjectURL(url);
  }

  deleteResume(id: number): void {
    const resume = this.resumes.find(item => item.id === id);

    if (!resume) return;

    const wasPrimary = resume.isPrimary;

    this.resumes = this.resumes.filter(item => item.id !== id);

    if (wasPrimary && this.resumes.length > 0) {
      this.resumes = this.resumes.map((item, index) => ({
        ...item,
        isPrimary: index === 0
      }));
    }

    this.successMessage = 'Resume deleted successfully.';
    this.errorMessage = '';
  }

  get totalResumes(): number {
    return this.resumes.length;
  }

  get primaryResume(): ResumeFileRecord | undefined {
    return this.resumes.find(item => item.isPrimary);
  }

  get totalStorageUsed(): number {
    return this.resumes.reduce((total, item) => total + item.size, 0);
  }

  formatFileSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  getFileType(fileName: string): string {
    const extension = fileName.split('.').pop()?.toLowerCase();

    if (extension === 'pdf') return 'PDF';
    if (extension === 'doc' || extension === 'docx') return 'Word';

    return 'Document';
  }
}
