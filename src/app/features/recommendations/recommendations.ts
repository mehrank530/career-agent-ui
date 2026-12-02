
import { Component } from '@angular/core';

type RecommendationType = 'Job' | 'Freelance' | 'Skill' | 'Career';

interface Recommendation {
  id: number;
  type: RecommendationType;
  title: string;
  organization: string;
  description: string;
  matchScore: number;
  skills: string[];
  reason: string;
  category: string;
  actionLabel: string;
  isSaved: boolean;
}

interface SkillGap {
  name: string;
  currentLevel: number;
  targetLevel: number;
  importance: 'High' | 'Medium' | 'Low';
}

@Component({
  selector: 'app-recommendations',
  standalone: true,
  imports: [],
  templateUrl: './recommendations.html',
  styleUrl: './recommendations.css'
})
export class Recommendations {
  activeFilter: 'All' | RecommendationType = 'All';
  selectedRecommendation: Recommendation | null = null;

  recommendations: Recommendation[] = [
    {
      id: 1,
      type: 'Job',
      title: 'Senior Java Developer',
      organization: 'Tech Solutions Inc.',
      description: 'A backend engineering role focused on enterprise applications, REST APIs and scalable microservices.',
      matchScore: 94,
      skills: ['Java', 'Spring Boot', 'Microservices'],
      reason: 'Strong alignment with your backend development skills and professional experience.',
      category: 'Backend Development',
      actionLabel: 'View Opportunity',
      isSaved: false
    },
    {
      id: 2,
      type: 'Job',
      title: 'Angular Frontend Engineer',
      organization: 'Digital Ventures',
      description: 'Build responsive applications using Angular, TypeScript and modern frontend development practices.',
      matchScore: 89,
      skills: ['Angular', 'TypeScript', 'SCSS'],
      reason: 'Your frontend experience aligns with the technical requirements.',
      category: 'Frontend Development',
      actionLabel: 'View Opportunity',
      isSaved: false
    },
    {
      id: 3,
      type: 'Freelance',
      title: 'Develop a Business Management Portal',
      organization: 'Startup Hub',
      description: 'Build an administration portal with dashboards, user management and API integration.',
      matchScore: 91,
      skills: ['Angular', 'Java', 'REST API'],
      reason: 'This project combines your frontend and backend development capabilities.',
      category: 'Full Stack Development',
      actionLabel: 'View Project',
      isSaved: false
    },
    {
      id: 4,
      type: 'Skill',
      title: 'Learn Docker and Containerization',
      organization: 'Skill Development',
      description: 'Improve your ability to package applications and prepare them for consistent deployment environments.',
      matchScore: 86,
      skills: ['Docker', 'Containers', 'Deployment'],
      reason: 'Containerization is a valuable complementary skill for modern backend and microservices roles.',
      category: 'Technical Growth',
      actionLabel: 'Explore Skill',
      isSaved: false
    },
    {
      id: 5,
      type: 'Skill',
      title: 'Explore LangGraph and AI Agents',
      organization: 'AI Learning Path',
      description: 'Learn to build stateful AI agent workflows with tools, routing, memory and multi-step execution.',
      matchScore: 92,
      skills: ['Python', 'LangChain', 'LangGraph'],
      reason: 'AI agent development is directly relevant to the direction of this career-agent project.',
      category: 'Artificial Intelligence',
      actionLabel: 'Explore Skill',
      isSaved: false
    },
    {
      id: 6,
      type: 'Career',
      title: 'Improve Your Technical Portfolio',
      organization: 'Career Development',
      description: 'Showcase completed projects, architecture decisions, deployment experience and measurable outcomes.',
      matchScore: 88,
      skills: ['GitHub', 'Portfolio', 'Documentation'],
      reason: 'A strong portfolio can make your practical engineering experience easier for recruiters and clients to evaluate.',
      category: 'Career Growth',
      actionLabel: 'View Guidance',
      isSaved: false
    }
  ];

  skillGaps: SkillGap[] = [
    {
      name: 'Docker',
      currentLevel: 35,
      targetLevel: 80,
      importance: 'High'
    },
    {
      name: 'Cloud Deployment',
      currentLevel: 25,
      targetLevel: 75,
      importance: 'High'
    },
    {
      name: 'LangGraph',
      currentLevel: 20,
      targetLevel: 70,
      importance: 'Medium'
    },
    {
      name: 'System Design',
      currentLevel: 45,
      targetLevel: 85,
      importance: 'High'
    }
  ];

  get filteredRecommendations(): Recommendation[] {
    if (this.activeFilter === 'All') {
      return this.recommendations;
    }

    return this.recommendations.filter(
      item => item.type === this.activeFilter
    );
  }

  get totalRecommendations(): number {
    return this.recommendations.length;
  }

  get jobRecommendations(): number {
    return this.recommendations.filter(item => item.type === 'Job').length;
  }

  get freelanceRecommendations(): number {
    return this.recommendations.filter(item => item.type === 'Freelance').length;
  }

  get averageMatchScore(): number {
    if (this.recommendations.length === 0) return 0;

    const total = this.recommendations.reduce(
      (sum, item) => sum + item.matchScore,
      0
    );

    return Math.round(total / this.recommendations.length);
  }

  setFilter(filter: 'All' | RecommendationType): void {
    this.activeFilter = filter;
  }

  toggleSave(item: Recommendation): void {
    item.isSaved = !item.isSaved;
  }

  openDetails(item: Recommendation): void {
    this.selectedRecommendation = item;
  }

  closeDetails(): void {
    this.selectedRecommendation = null;
  }

  getMatchClass(score: number): string {
    if (score >= 85) return 'match-high';
    if (score >= 70) return 'match-medium';
    return 'match-low';
  }

  getImportanceClass(importance: string): string {
    return `importance-${importance.toLowerCase()}`;
  }

  refreshRecommendations(): void {
    // This is a UI demonstration. Real AI refresh will be implemented later.
    this.recommendations = [...this.recommendations].sort(
      (a, b) => b.matchScore - a.matchScore
    );
  }

  exploreRecommendation(item: Recommendation): void {
    this.openDetails(item);
  }
}
