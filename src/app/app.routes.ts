import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./landing-page/landing-page.component').then((m) => m.LandingPageComponent),
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'services',
    loadComponent: () =>
      import('./services/services.component').then((m) => m.ServicesComponent),
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./contact/contact.component').then((m) => m.ContactComponent),
  },
  {
    path: 'courses',
    loadComponent: () =>
      import('./courses/courses.component').then((m) => m.CoursesComponent),
  },
  {
    path: 'courses/:slug',
    loadComponent: () =>
      import('./courses/courses.component').then((m) => m.CoursesComponent),
  },
  {
    path: 'ai-services',
    loadComponent: () =>
      import('./ai-services/ai-services.component').then((m) => m.AiServicesComponent),
  },
  {
    path: 'videos',
    loadComponent: () =>
      import('./videos/videos.component').then((m) => m.VideosComponent),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'registration',
    loadComponent: () =>
      import('./registration/registration.component').then((m) => m.RegistrationComponent),
  },
  {
    path: 'student-portal',
    loadComponent: () =>
      import('./student-portal/student-portal.component').then((m) => m.StudentPortalComponent),
  },
  {
    path: 'teacher-portal',
    loadComponent: () =>
      import('./teacher-portal/teacher-portal.component').then((m) => m.TeacherPortalComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
