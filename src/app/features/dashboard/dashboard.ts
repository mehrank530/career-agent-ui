
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  stats = [
    { title: 'My Skills', value: '0', icon: '✧', color: 'purple', change: 'Your professional skills' },
    { title: 'Job Opportunities', value: '0', icon: '▣', color: 'blue', change: 'Jobs discovered' },
    { title: 'Freelance Projects', value: '0', icon: '◇', color: 'orange', change: 'Projects discovered' },
    { title: 'AI Matches', value: '0', icon: '✦', color: 'green', change: 'Personalized matches' },
    { title: 'Applications', value: '0', icon: '▤', color: 'pink', change: 'Applications tracked' },
    { title: 'Interviews', value: '0', icon: '◷', color: 'cyan', change: 'Upcoming interviews' }
  ];
}
