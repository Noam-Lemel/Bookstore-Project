import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { FormField } from '../../../../share/components/form-field/form-field';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, RouterLink, FormField],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage implements OnInit {
  loginForm!: FormGroup;
  loginFailed = false;
  isAdminPage = false;
  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    private router: Router,
  ) {}
  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: this.fb.control('', Validators.required),
      password: this.fb.control('', Validators.required),
    });
    this.isAdminPage = this.router.url.startsWith('/admin');
  }
  onSubmit() {
    const { username, password } = this.loginForm.value;
    this.loginFailed = !this.authService.login(
      username,
      password,
      this.isAdminPage ? 'admin' : 'customer',
    );
    if (!this.loginFailed) {
      if (this.isAdminPage) this.router.navigate(['/admin/books']);
      else this.router.navigate(['/books']);
    }
  }
}
