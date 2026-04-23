import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RegisteredUser } from '../registration/registration.component';

@Component({
  selector: 'app-teacher-portal',
  imports: [CommonModule],
  templateUrl: './teacher-portal.component.html',
  styleUrl: './teacher-portal.component.scss',
})
export class TeacherPortalComponent implements OnInit {
  user = signal<RegisteredUser | null>(null);
  activeTab = signal<'dashboard' | 'courses' | 'students'>('dashboard');

  myCourses = [
    { title: 'Angular Fundamentals',    students: 142, rating: 4.8, icon: '⚡', status: 'Published' },
    { title: 'DevOps & CI/CD',           students:  87, rating: 4.6, icon: '🔧', status: 'Published' },
    { title: 'Advanced TypeScript',      students:  34, rating: 4.9, icon: '📘', status: 'Draft' },
  ];

  recentStudents = [
    { name: 'Anjali Mehta',   course: 'Angular Fundamentals',  progress: 72 },
    { name: 'Rohan Kapoor',   course: 'DevOps & CI/CD',         progress: 45 },
    { name: 'Sneha Reddy',    course: 'Angular Fundamentals',  progress: 91 },
    { name: 'Vikram Patel',   course: 'Advanced TypeScript',   progress: 18 },
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    const session = localStorage.getItem('relysis_session');
    if (!session) { this.router.navigate(['/login']); return; }
    const parsed: RegisteredUser = JSON.parse(session);
    if (parsed.role !== 'Teacher') { this.router.navigate(['/login']); return; }
    this.user.set(parsed);
  }

  logout() {
    localStorage.removeItem('relysis_session');
    this.router.navigate(['/login']);
  }
}
