
import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard')
            .then(m => m.Dashboard)
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/profile/profile')
            .then(m => m.Profile)
      },
      {
        path: 'skills',
        loadComponent: () =>
          import('./features/skills/skills').then(m => m.Skills)
      },
      {
        path: 'experience',
        loadComponent: () =>
          import('./features/experience/experience').then(m => m.Experience)
      },
      {
        path: 'education',
        loadComponent: () =>
          import('./features/education/education').then(m => m.Education)
      },
      {
        path: 'certifications',
        loadComponent: () =>
          import('./features/certifications/certifications')
            .then(m => m.Certifications)
      },
      {
        path: 'resumes',
        loadComponent: () =>
          import('./features/resumes/resumes').then(m => m.Resumes)
      },
      {
        path: 'preferences',
        loadComponent: () =>
          import('./features/preferences/preferences').then(m => m.Preferences)
      },
      {
        path: 'opportunities',
        loadComponent: () =>
          import('./features/opportunities/opportunities')
            .then(m => m.Opportunities)
      },
      {
        path: 'freelance',
        loadComponent: () =>
          import('./features/freelance/freelance')
            .then(m => m.Freelance)
      },
      {
        path: 'recommendations',
        loadComponent: () =>
          import('./features/recommendations/recommendations')
            .then(m => m.Recommendations)
      },
      {
        path: 'applications',
        loadComponent: () =>
          import('./features/applications/applications')
            .then(m => m.Applications)
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/settings/settings')
            .then(m => m.Settings)
      },
      {
        path: '**',
        redirectTo: 'dashboard'
      }
    ]
  }
];
