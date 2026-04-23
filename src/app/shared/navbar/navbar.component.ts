import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

export interface Course {
  label: string;
  path: string;
  badge?: string;
}

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  menuOpen        = signal(false);
  scrolled        = signal(false);
  coursesOpen     = signal(false);
  mobileCoursesOpen = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 20);
  }

  @HostListener('document:click', ['$event'])
  onDocClick(e: MouseEvent) {
    const target = e.target as HTMLElement;
    if (!target.closest('.has-dropdown')) {
      this.coursesOpen.set(false);
    }
  }

  toggleMenu() {
    this.menuOpen.update((v) => !v);
  }

  closeMenu() {
    this.menuOpen.set(false);
    this.coursesOpen.set(false);
    this.mobileCoursesOpen.set(false);
  }

  toggleCourses(e: MouseEvent) {
    e.stopPropagation();
    this.coursesOpen.update((v) => !v);
  }

  toggleMobileCourses() {
    this.mobileCoursesOpen.update((v) => !v);
  }

  navLinks = [
    { label: 'Home',        path: '/' },
    { label: 'About',       path: '/about' },
    { label: 'Services',    path: '/services' },
    { label: 'AI Services', path: '/ai-services' },
    { label: 'Videos',      path: '/videos' },
    { label: 'Contact',     path: '/contact' },
  ];

  courses: Course[] = [
    { label: 'Angular Fundamentals',   path: '/courses/angular-fundamentals',   badge: 'Popular' },
    { label: 'React Masterclass',       path: '/courses/react-masterclass' },
    { label: 'Node.js & Express',       path: '/courses/nodejs-express' },
    { label: 'UI/UX Design',            path: '/courses/ui-ux-design',           badge: 'New' },
    { label: 'Data Science with Python',path: '/courses/data-science' },
    { label: 'DevOps & CI/CD',          path: '/courses/devops',                 badge: 'New' },
  ];
}
