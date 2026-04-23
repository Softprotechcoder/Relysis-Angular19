import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-landing-page',
  imports: [CommonModule],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss',
})
export class LandingPageComponent {
  appName = environment.appName;

  features = [
    {
      icon: '⚡',
      title: 'Lightning Fast',
      desc: 'Blazing performance powered by cutting-edge architecture.',
    },
    {
      icon: '🔒',
      title: 'Secure by Design',
      desc: 'Enterprise-grade security baked in from day one.',
    },
    {
      icon: '🌐',
      title: 'Scalable',
      desc: 'Grows seamlessly from startup to enterprise scale.',
    },
    {
      icon: '🎯',
      title: 'Precision Analytics',
      desc: 'Actionable insights delivered in real time.',
    },
  ];

  stats = [
    { value: '99.9%', label: 'Uptime' },
    { value: '200ms', label: 'Avg Response' },
    { value: '50K+', label: 'Active Users' },
    { value: '4.9★', label: 'User Rating' },
  ];
}
