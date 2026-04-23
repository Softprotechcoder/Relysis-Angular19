import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
interface Course {
  title: string;
  instructor: string;
  level: string;
  duration: string;
  badge?: string;
  icon: string;
}

@Component({
  selector: 'app-courses',
  imports: [CommonModule],
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.scss',
})
export class CoursesComponent {
  categories = ['All', 'Frontend', 'Backend', 'AI / ML', 'Design', 'DevOps'];
  selected   = 'All';

  allCourses: Course[] = [
    { title: 'Angular Fundamentals',          instructor: 'Priya Sharma',   level: 'Beginner',     duration: '12h', badge: 'Popular', icon: '🅰️', },
    { title: 'React Masterclass',             instructor: 'Sara Johnson',   level: 'Intermediate', duration: '18h', icon: '⚛️' },
    { title: 'Node.js & Express',             instructor: 'Rahul Mehta',    level: 'Intermediate', duration: '14h', icon: '🟩' },
    { title: 'UI/UX Design',                  instructor: 'Nadia Okafor',   level: 'Beginner',     duration: '10h', badge: 'New',     icon: '🎨' },
    { title: 'Data Science with Python',      instructor: 'Dr. Kim Lee',    level: 'Advanced',     duration: '22h', icon: '🐍' },
    { title: 'DevOps & CI/CD',                instructor: 'Amit Verma',     level: 'Advanced',     duration: '16h', badge: 'New',     icon: '⚙️' },
    { title: 'TypeScript Deep Dive',          instructor: 'Emma Clarke',    level: 'Intermediate', duration: '11h', icon: '🟦' },
    { title: 'Machine Learning A-Z',          instructor: 'Dr. Kim Lee',    level: 'Advanced',     duration: '28h', badge: 'Popular', icon: '🤖' },
  ];

  get courses() { return this.allCourses; }

  selectCategory(cat: string) { this.selected = cat; }
}
