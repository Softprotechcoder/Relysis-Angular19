import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-videos',
  imports: [CommonModule],
  templateUrl: './videos.component.html',
  styleUrl: './videos.component.scss',
})
export class VideosComponent {
  videos = [
    { title: 'Angular 19 — Signals Deep Dive',         instructor: 'by Priya Sharma',    duration: '42 min', tag: 'Angular'     },
    { title: 'Building REST APIs with Node.js',         instructor: 'by Rahul Mehta',     duration: '38 min', tag: 'Node.js'     },
    { title: 'React Hooks Masterclass',                 instructor: 'by Sara Johnson',    duration: '55 min', tag: 'React'       },
    { title: 'CSS Grid & Flexbox in 30 Minutes',        instructor: 'by Alex Turner',     duration: '31 min', tag: 'CSS'         },
    { title: 'Intro to Machine Learning with Python',   instructor: 'by Dr. Kim Lee',     duration: '1h 12m', tag: 'AI / ML'     },
    { title: 'Docker & Kubernetes for Developers',      instructor: 'by Amit Verma',      duration: '1h 05m', tag: 'DevOps'      },
    { title: 'TypeScript — From Zero to Hero',          instructor: 'by Emma Clarke',     duration: '48 min', tag: 'TypeScript'  },
    { title: 'UI/UX Principles Every Dev Should Know',  instructor: 'by Nadia Okafor',    duration: '29 min', tag: 'Design'      },
  ];
}
