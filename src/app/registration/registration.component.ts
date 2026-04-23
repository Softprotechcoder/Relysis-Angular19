import { Component, OnDestroy, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

export interface RegisteredUser {
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  // DEV-ONLY: plain-text credential stored for local auth. Remove before production.
  _devPassword: string;
  registeredAt: string;
}

function passwordStrengthValidator(control: AbstractControl) {
  const val: string = control.value || '';
  if (!val) return null;
  const strong = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(val);
  return strong ? null : { weakPassword: true };
}

@Component({
  selector: 'app-registration',
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.scss',
})
export class RegistrationComponent implements OnDestroy {
  form: FormGroup;
  showPopup  = signal(false);
  countdown  = signal(5);
  showPass   = signal(false);
  submitting = signal(false);

  private timer: ReturnType<typeof setInterval> | null = null;

  constructor(private fb: FormBuilder, private router: Router) {
    this.form = this.fb.group({
      userId:    ['', [Validators.required, Validators.minLength(3)]],
      firstName: ['', [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]],
      lastName:  ['', [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]],
      email:     ['', [Validators.required, Validators.email]],
      role:      ['', Validators.required],
      password:  ['', [Validators.required, Validators.minLength(8), passwordStrengthValidator]],
    });
  }

  get f() { return this.form.controls; }

  togglePass() { this.showPass.update((v) => !v); }

  onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);

    const user: RegisteredUser = {
      userId:       this.form.value.userId,
      firstName:    this.form.value.firstName,
      lastName:     this.form.value.lastName,
      email:        this.form.value.email,
      role:         this.form.value.role,
      _devPassword: this.form.value.password,
      registeredAt: new Date().toISOString(),
    };

    const existing: RegisteredUser[] = JSON.parse(localStorage.getItem('relysis_users') ?? '[]');
    existing.push(user);
    localStorage.setItem('relysis_users', JSON.stringify(existing));
    localStorage.setItem('relysis_last_registered', JSON.stringify(user));

    this.submitting.set(false);
    this.showPopup.set(true);
    this.startCountdown();
  }

  private startCountdown() {
    this.countdown.set(5);
    this.timer = setInterval(() => {
      this.countdown.update((n) => n - 1);
      if (this.countdown() === 0) {
        this.stopTimer();
        this.router.navigate(['/login']);
      }
    }, 1000);
  }

  private stopTimer() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  goToLogin() {
    this.stopTimer();
    this.router.navigate(['/login']);
  }

  ngOnDestroy() { this.stopTimer(); }
}
