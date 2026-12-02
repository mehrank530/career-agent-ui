
import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {
  @Input() collapsed = false;

  navigation = [
    { label: 'Dashboard', icon: '◫', route: '/dashboard' },
    { label: 'My Profile', icon: '◉', route: '/profile' },
    { label: 'Skills', icon: '✧', route: '/skills' },
    { label: 'Experience', icon: '▣', route: '/experience' },
    { label: 'Education', icon: '▤', route: '/education' },
    { label: 'Certifications', icon: '♧', route: '/certifications' },
    { label: 'Resume Manager', icon: '▧', route: '/resumes' },
    { label: 'Career Preferences', icon: '⚙', route: '/preferences' },
    { label: 'Job Opportunities', icon: '⌕', route: '/opportunities' },
    { label: 'Freelance Projects', icon: '◇', route: '/freelance' },
    { label: 'AI Recommendations', icon: '✦', route: '/recommendations' },
    { label: 'My Applications', icon: '▤', route: '/applications' }
  ];
}
