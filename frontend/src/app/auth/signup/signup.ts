import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth'; // Assuming you have an AuthService to handle API calls
import { ToastrService } from 'ngx-toastr'; // Using ngx-toastr for toast notifications

import { Header } from '../../components/header/header'; // Adjust path if necessary
import { TextField } from '../../components/controls/text-field/text-field'; // Adjust path if necessary
import { AuthFooter } from '../auth-footer/auth-footer'; // Adjust path if necessary
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-signup',
  imports: [Header, AuthFooter, TextField, ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'], // Adjust the CSS path
})
export class Signup implements OnInit {
  form!: FormGroup;
  lockIcon = '/assets/images/lock-01.png';
  userIcon = '/assets/images/user-02.png';
  mailIcon = '/assets/images/mail.png';
  phoneIcon = '/assets/images/phone.png';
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
    private router: Router,
    private auth: AuthService,
    // private toastr: ToastrService, // To use ngx-toastr for notifications
  ) {}

  ngOnInit(): void {
    const token = localStorage.getItem('accessToken');
    if (token) {
      this.router.navigate(['/']); // Redirect to the home page if user is already logged in
    }

    this.form = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    const { username, password, phone, email } = this.form.value;
    this.auth.signup({ username, password, phone, email }).subscribe(() => {
      this.form.reset();
      this.router.navigate(['/login']); // Redirect after successful login
    });
  }
}
