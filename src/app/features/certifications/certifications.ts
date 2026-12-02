
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface CertificationRecord {
  id: number;
  name: string;
  issuingOrganization: string;
  issueDate: string;
  expiryDate: string;
  credentialId: string;
  credentialUrl: string;
  doesNotExpire: boolean;
  description: string;
}

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './certifications.html',
  styleUrl: './certifications.css'
})
export class Certifications {

  certifications: CertificationRecord[] = [
    {
      id: 1,
      name: 'AWS Certified Cloud Practitioner',
      issuingOrganization: 'Amazon Web Services',
      issueDate: '2024-05',
      expiryDate: '2027-05',
      credentialId: 'AWS-CCP-12345',
      credentialUrl: 'https://aws.amazon.com/certification/',
      doesNotExpire: false,
      description: 'Foundational knowledge of AWS Cloud concepts and services.'
    },
    {
      id: 2,
      name: 'Java Programming Certification',
      issuingOrganization: 'Oracle',
      issueDate: '2023-08',
      expiryDate: '',
      credentialId: 'ORACLE-JAVA-2023',
      credentialUrl: '',
      doesNotExpire: true,
      description: 'Demonstrates knowledge of Java programming fundamentals.'
    }
  ];

  form = {
    name: '',
    issuingOrganization: '',
    issueDate: '',
    expiryDate: '',
    credentialId: '',
    credentialUrl: '',
    doesNotExpire: false,
    description: ''
  };

  editingId: number | null = null;

  get totalCertifications(): number {
    return this.certifications.length;
  }

  get nonExpiringCertifications(): number {
    return this.certifications.filter(item => item.doesNotExpire).length;
  }

  get expiringCertifications(): number {
    return this.certifications.filter(item =>
      !item.doesNotExpire &&
      item.expiryDate &&
      new Date(item.expiryDate + '-01') >= new Date(
        new Date().getFullYear(),
        new Date().getMonth(),
        1
      )
    ).length;
  }

  saveCertification(): void {
    if (
      !this.form.name.trim() ||
      !this.form.issuingOrganization.trim() ||
      !this.form.issueDate
    ) {
      return;
    }

    if (this.form.doesNotExpire) {
      this.form.expiryDate = '';
    }

    const record: CertificationRecord = {
      ...this.form,
      id: this.editingId ?? Date.now()
    };

    if (this.editingId !== null) {
      this.certifications = this.certifications.map(item =>
        item.id === this.editingId ? record : item
      );
    } else {
      this.certifications = [record, ...this.certifications];
    }

    this.resetForm();
  }

  editCertification(item: CertificationRecord): void {
    this.editingId = item.id;
    this.form = { ...item };
  }

  deleteCertification(id: number): void {
    this.certifications = this.certifications.filter(
      item => item.id !== id
    );

    if (this.editingId === id) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.editingId = null;

    this.form = {
      name: '',
      issuingOrganization: '',
      issueDate: '',
      expiryDate: '',
      credentialId: '',
      credentialUrl: '',
      doesNotExpire: false,
      description: ''
    };
  }

  formatDate(value: string): string {
    if (!value) return 'Not specified';

    const [year, month] = value.split('-');

    return new Date(Number(year), Number(month) - 1)
      .toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric'
      });
  }

  getStatus(item: CertificationRecord): string {
    if (item.doesNotExpire || !item.expiryDate) {
      return 'No Expiry';
    }

    const expiry = new Date(item.expiryDate + '-01');
    const currentMonth = new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      1
    );

    return expiry < currentMonth ? 'Expired' : 'Active';
  }
}
