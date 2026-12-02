
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';

interface FreelanceProject {
  id: number;
  title: string;
  client: string;
  description: string;
  budgetType: 'Fixed Price' | 'Hourly';
  budget: string;
  category: string;
  experienceLevel: string;
  duration: string;
  skills: string[];
  location: string;
  postedAt: Date;
  proposals: number;
  isSaved: boolean;
}

@Component({
  selector: 'app-freelance',
  standalone: true,
  imports: [FormsModule, DatePipe],
  templateUrl: './freelance.html',
  styleUrl: './freelance.css'
})
export class Freelance {
  searchTerm = '';
  selectedCategory = 'All';
  selectedBudgetType = 'All';
  selectedExperience = 'All';
  selectedDuration = 'All';

  selectedProject: FreelanceProject | null = null;

  projects: FreelanceProject[] = [
    {
      id: 1,
      title: 'Build a Business Management Dashboard',
      client: 'Digital Solutions Co.',
      description: 'Develop a responsive business dashboard with user management, analytics, charts and REST API integration. The backend APIs will be provided.',
      budgetType: 'Fixed Price',
      budget: '$800 - $1,200',
      category: 'Web Development',
      experienceLevel: 'Intermediate',
      duration: '1-3 months',
      skills: ['Angular', 'TypeScript', 'REST API', 'SCSS'],
      location: 'Worldwide',
      postedAt: new Date('2026-11-29'),
      proposals: 12,
      isSaved: false
    },
    {
      id: 2,
      title: 'Spring Boot Microservices Development',
      client: 'CloudTech Labs',
      description: 'Create and maintain RESTful microservices using Spring Boot. Work includes database integration, API development and Docker configuration.',
      budgetType: 'Fixed Price',
      budget: '$1,500 - $2,500',
      category: 'Backend Development',
      experienceLevel: 'Expert',
      duration: '3-6 months',
      skills: ['Java', 'Spring Boot', 'Microservices', 'Docker', 'SQL'],
      location: 'Remote',
      postedAt: new Date('2026-11-27'),
      proposals: 8,
      isSaved: true
    },
    {
      id: 3,
      title: 'Angular Website UI Improvements',
      client: 'Creative Agency',
      description: 'Improve an existing Angular application. Fix responsive layout issues, refine components and improve frontend performance.',
      budgetType: 'Hourly',
      budget: '$20 - $35 / hour',
      category: 'Frontend Development',
      experienceLevel: 'Intermediate',
      duration: 'Less than 1 month',
      skills: ['Angular', 'HTML', 'CSS', 'JavaScript'],
      location: 'Worldwide',
      postedAt: new Date('2026-11-25'),
      proposals: 19,
      isSaved: false
    },
    {
      id: 4,
      title: 'REST API Integration for Existing App',
      client: 'Startup Hub',
      description: 'Integrate third-party REST APIs into an existing web application. Implement error handling, authentication and API documentation.',
      budgetType: 'Hourly',
      budget: '$25 - $45 / hour',
      category: 'API Development',
      experienceLevel: 'Intermediate',
      duration: '1-3 months',
      skills: ['Java', 'Spring Boot', 'REST API', 'Postman'],
      location: 'Remote',
      postedAt: new Date('2026-11-23'),
      proposals: 6,
      isSaved: false
    },
    {
      id: 5,
      title: 'E-commerce Platform Development',
      client: 'Retail Ventures',
      description: 'Build an e-commerce platform with product catalog, shopping cart, admin panel and order management functionality.',
      budgetType: 'Fixed Price',
      budget: '$2,000 - $4,000',
      category: 'Full Stack Development',
      experienceLevel: 'Expert',
      duration: '3-6 months',
      skills: ['Angular', 'Java', 'Spring Boot', 'PostgreSQL'],
      location: 'Worldwide',
      postedAt: new Date('2026-11-21'),
      proposals: 24,
      isSaved: false
    },
    {
      id: 6,
      title: 'Database Design and Optimization',
      client: 'Enterprise Systems',
      description: 'Review existing database queries, improve indexing and optimize performance for a growing business application.',
      budgetType: 'Fixed Price',
      budget: '$500 - $900',
      category: 'Database Development',
      experienceLevel: 'Expert',
      duration: 'Less than 1 month',
      skills: ['PostgreSQL', 'SQL', 'Database Design'],
      location: 'Remote',
      postedAt: new Date('2026-11-19'),
      proposals: 10,
      isSaved: false
    }
  ];

  get filteredProjects(): FreelanceProject[] {
    const term = this.searchTerm.trim().toLowerCase();

    return this.projects.filter(project => {
      const matchesSearch = !term ||
        project.title.toLowerCase().includes(term) ||
        project.client.toLowerCase().includes(term) ||
        project.skills.some(skill => skill.toLowerCase().includes(term));

      const matchesCategory =
        this.selectedCategory === 'All' ||
        project.category === this.selectedCategory;

      const matchesBudget =
        this.selectedBudgetType === 'All' ||
        project.budgetType === this.selectedBudgetType;

      const matchesExperience =
        this.selectedExperience === 'All' ||
        project.experienceLevel === this.selectedExperience;

      const matchesDuration =
        this.selectedDuration === 'All' ||
        project.duration === this.selectedDuration;

      return matchesSearch &&
        matchesCategory &&
        matchesBudget &&
        matchesExperience &&
        matchesDuration;
    });
  }

  get savedProjectsCount(): number {
    return this.projects.filter(project => project.isSaved).length;
  }

  get fixedPriceProjectsCount(): number {
    return this.projects.filter(project =>
      project.budgetType === 'Fixed Price'
    ).length;
  }

  get hourlyProjectsCount(): number {
    return this.projects.filter(project =>
      project.budgetType === 'Hourly'
    ).length;
  }

  get categories(): string[] {
    return [...new Set(this.projects.map(project => project.category))];
  }

  toggleSave(project: FreelanceProject): void {
    project.isSaved = !project.isSaved;
  }

  openProjectDetails(project: FreelanceProject): void {
    this.selectedProject = project;
  }

  closeProjectDetails(): void {
    this.selectedProject = null;
  }

  submitProposal(project: FreelanceProject): void {
    // Proposal workflow will be implemented in a later milestone.
    this.selectedProject = null;
    alert(`Demo action: Proposal for "${project.title}" will be handled in a later milestone.`);
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.selectedCategory = 'All';
    this.selectedBudgetType = 'All';
    this.selectedExperience = 'All';
    this.selectedDuration = 'All';
  }
}
