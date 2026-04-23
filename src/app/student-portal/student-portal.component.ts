import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RegisteredUser } from '../registration/registration.component';

@Component({
  selector: 'app-student-portal',
  imports: [CommonModule],
  templateUrl: './student-portal.component.html',
  styleUrl: './student-portal.component.scss',
})
export class StudentPortalComponent implements OnInit {
  user = signal<RegisteredUser | null>(null);
  activeTab = signal<'dashboard' | 'courses' | 'progress'>('dashboard');

  enrolledCourses = [
    { title: 'Angular Fundamentals',    progress: 68, icon: '⚡', instructor: 'Priya Sharma' },
    { title: 'Data Science with Python', progress: 34, icon: '🐍', instructor: 'Rahul Nair' },
    { title: 'UI/UX Design',             progress: 12, icon: '🎨', instructor: 'Ananya Iyer' },
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    const session = localStorage.getItem('relysis_session');
    if (!session) { this.router.navigate(['/login']); return; }
    const parsed: RegisteredUser = JSON.parse(session);
    if (parsed.role !== 'Student') { this.router.navigate(['/login']); return; }
    this.user.set(parsed);
  }

  logout() {
    localStorage.removeItem('relysis_session');
    this.router.navigate(['/login']);
  }
}
