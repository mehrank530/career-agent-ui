
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';

interface JobOpportunity {
  id: number;
  title: string;
  company: string;
  location: string;
  workMode: 'Remote' | 'Hybrid' | 'On-site';
  employmentType: string;
  salary: string;
  experience: string;
  industry: string;
  description: string;
  skills: string[];
  postedAt: Date;
  source: string;
  isSaved: boolean;
}

@Component({
  selector: 'app-opportunities',
  standalone: true,
  imports: [FormsModule, DatePipe],
  templateUrl: './opportunities.html',
  styleUrl: './opportunities.css'
})
export class Opportunities {
  searchTerm = '';
  selectedLocation = 'All';
  selectedWorkMode = 'All';
  selectedEmploymentType = 'All';
  selectedIndustry = 'All';
  selectedJob: JobOpportunity | null = null;

  jobs: JobOpportunity[] = [
    {
      id: 1,
      title: 'Senior Java Developer',
      company: 'Tech Solutions Inc.',
      location: 'Remote',
      workMode: 'Remote',
      employmentType: 'Full-time',
      salary: '$70,000 - $95,000',
      experience: '4-6 years',
      industry: 'Software Development',
      description: 'Develop scalable enterprise applications using Java and Spring Boot. Work with a collaborative engineering team to design and maintain backend services.',
      skills: ['Java', 'Spring Boot', 'Microservices', 'PostgreSQL'],
      postedAt: new Date('2026-11-28'),
      source: 'Demo Data',
      isSaved: false
    },
    {
      id: 2,
      title: 'Angular Frontend Engineer',
      company: 'Digital Ventures',
      location: 'Karachi, Pakistan',
      workMode: 'Hybrid',
      employmentType: 'Full-time',
      salary: 'PKR 250,000 - 350,000',
      experience: '3-5 years',
      industry: 'Information Technology',
      description: 'Build modern, responsive web applications using Angular and TypeScript. Collaborate with backend developers and product designers.',
      skills: ['Angular', 'TypeScript', 'RxJS', 'HTML', 'SCSS'],
      postedAt: new Date('2026-11-27'),
      source: 'Demo Data',
      isSaved: true
    },
    {
      id: 3,
      title: 'Full Stack Developer',
      company: 'CloudWorks',
      location: 'Worldwide',
      workMode: 'Remote',
      employmentType: 'Contract',
      salary: '$45 - $60 / hour',
      experience: '3+ years',
      industry: 'Information Technology',
      description: 'Develop full-stack applications and integrate REST APIs. Experience with modern frontend frameworks and backend technologies is required.',
      skills: ['Angular', 'Java', 'REST API', 'Docker'],
      postedAt: new Date('2026-11-25'),
      source: 'Demo Data',
      isSaved: false
    },
    {
      id: 4,
      title: 'Backend Software Engineer',
      company: 'FinTech Labs',
      location: 'Lahore, Pakistan',
      workMode: 'On-site',
      employmentType: 'Full-time',
      salary: 'PKR 200,000 - 300,000',
      experience: '2-4 years',
      industry: 'Banking & Finance',
      description: 'Design and develop secure backend services for financial products. Work with Java, Spring Boot, databases and cloud infrastructure.',
      skills: ['Java', 'Spring Boot', 'SQL', 'REST API'],
      postedAt: new Date('2026-11-22'),
      source: 'Demo Data',
      isSaved: false
    },
    {
      id: 5,
      title: 'Junior Software Developer',
      company: 'CodeBridge',
      location: 'Islamabad, Pakistan',
      workMode: 'Hybrid',
      employmentType: 'Full-time',
      salary: 'PKR 100,000 - 160,000',
      experience: '0-2 years',
      industry: 'Software Development',
      description: 'Join a development team building business applications. Assist with implementation, debugging and software maintenance.',
      skills: ['Java', 'SQL', 'JavaScript', 'Git'],
      postedAt: new Date('2026-11-20'),
      source: 'Demo Data',
      isSaved: false
    },
    {
      id: 6,
      title: 'Remote Java Consultant',
      company: 'Global Systems',
      location: 'Worldwide',
      workMode: 'Remote',
      employmentType: 'Freelance',
      salary: '$35 - $50 / hour',
      experience: '5+ years',
      industry: 'Consulting',
      description: 'Provide technical consulting and development support for enterprise Java applications. Work with distributed international teams.',
      skills: ['Java', 'Spring Boot', 'Microservices', 'AWS'],
      postedAt: new Date('2026-11-18'),
      source: 'Demo Data',
      isSaved: false
    }
  ];

  get filteredJobs(): JobOpportunity[] {
    const term = this.searchTerm.trim().toLowerCase();

    return this.jobs.filter(job => {
      const matchesSearch = !term ||
        job.title.toLowerCase().includes(term) ||
        job.company.toLowerCase().includes(term) ||
        job.skills.some(skill => skill.toLowerCase().includes(term));

      const matchesLocation =
        this.selectedLocation === 'All' ||
        job.location === this.selectedLocation;

      const matchesWorkMode =
        this.selectedWorkMode === 'All' ||
        job.workMode === this.selectedWorkMode;

      const matchesEmployment =
        this.selectedEmploymentType === 'All' ||
        job.employmentType === this.selectedEmploymentType;

      const matchesIndustry =
        this.selectedIndustry === 'All' ||
        job.industry === this.selectedIndustry;

      return matchesSearch &&
        matchesLocation &&
        matchesWorkMode &&
        matchesEmployment &&
        matchesIndustry;
    });
  }

  get savedJobsCount(): number {
    return this.jobs.filter(job => job.isSaved).length;
  }

  get remoteJobsCount(): number {
    return this.jobs.filter(job => job.workMode === 'Remote').length;
  }

  get recentJobsCount(): number {
    return this.jobs.filter(job => {
      const age = Date.now() - job.postedAt.getTime();
      return age <= 7 * 24 * 60 * 60 * 1000;
    }).length;
  }

  toggleSave(job: JobOpportunity): void {
    job.isSaved = !job.isSaved;
  }

  openJobDetails(job: JobOpportunity): void {
    this.selectedJob = job;
  }

  closeJobDetails(): void {
    this.selectedJob = null;
  }

  applyForJob(job: JobOpportunity): void {
    // Application workflow will be connected in a later milestone.
    this.selectedJob = null;
    alert(`Demo action: Application for "${job.title}" will be handled in a later milestone.`);
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedLocation = 'All';
    this.selectedWorkMode = 'All';
    this.selectedEmploymentType = 'All';
    this.selectedIndustry = 'All';
  }

  get locations(): string[] {
    return [...new Set(this.jobs.map(job => job.location))];
  }

  get industries(): string[] {
    return [...new Set(this.jobs.map(job => job.industry))];
  }
}
