// features/auth/login/login.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { Header } from '../../components/header/header';
import { AuthFooter } from '../auth-footer/auth-footer';
import { TextField } from '../../components/controls/text-field/text-field';
// import { ToastService } from '../../../core/services/toast.service';

@Component({
  imports: [Header, AuthFooter, ReactiveFormsModule, TextField],
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login implements OnInit {
  form!: FormGroup;
  isModalOpen: boolean = false;
  lockIcon = '/assets/images/lock-01.png';
  userIcon = '/assets/images/user-02.png';
  userInputType = 'text';
  emailInputType = 'email';
  passwordInputType = 'password';
  userPlaceholder = 'Username';
  phonePlaceholder = 'Phone Number (Optional)';
  emailPlaceholder = 'Email';
  passwordPlaceholder = 'Password';
  userClassName = '';
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    // private toastService: ToastService,
  ) {}

  ngOnInit(): void {
    // Redirect if already logged in
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/product']);
    }

    this.form = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    const { username, password } = this.form.value;

    this.authService.login(username, password).subscribe({
      next: (data) => {
        // this.toastService.success(data.message || 'Login successful');
        this.router.navigate(['/product']);
      },
      error: (error) => {
        // this.toastService.error(error.message || 'Login failed');
      },
    });
  }
}
