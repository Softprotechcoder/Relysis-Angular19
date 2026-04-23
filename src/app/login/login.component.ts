import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RegisteredUser } from '../registration/registration.component';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  form: FormGroup;
  showPass    = signal(false);
  loginResult = signal<'success' | 'error' | null>(null);
  loggedUser  = signal<RegisteredUser | null>(null);

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      email:    ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });
  }

  get f() { return this.form.controls; }

  togglePass() { this.showPass.update((v) => !v); }

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }

    const { email, password } = this.form.value;
    const users: RegisteredUser[] = JSON.parse(localStorage.getItem('relysis_users') ?? '[]');
    const match = users.find((u) => u.email === email && u._devPassword === password);

    if (!match) {
      this.loginResult.set('error');
      return;
    }

    localStorage.setItem('relysis_session', JSON.stringify(match));
    this.loggedUser.set(match);
    this.loginResult.set('success');
  }

  proceed() {
    const user = this.loggedUser();
    if (!user) return;
    this.router.navigate([user.role === 'Teacher' ? '/teacher-portal' : '/student-portal']);
  }

  dismissError() { this.loginResult.set(null); }
}
