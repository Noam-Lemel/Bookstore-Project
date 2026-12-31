import { Component, OnInit, inject } from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  FormBuilder,
  Validators,
  AbstractControl,
} from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';
import { FormField } from '../../../../share/components/form-field/form-field';

@Component({
  selector: 'app-signup-page',
  imports: [ReactiveFormsModule, FormField],
  templateUrl: './signup-page.html',
  styleUrl: './signup-page.scss',
})
export class SignupPage implements OnInit {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  signupForm: FormGroup = new FormGroup({});
  usernameTaken = false;
  ngOnInit(): void {
    this.signupForm = this.fb.group(
      {
        fullname: this.fb.control('', [Validators.required, Validators.minLength(4)]),
        username: this.fb.control('', [Validators.required, Validators.minLength(4)]),
        email: this.fb.control('', [Validators.required, Validators.email]),
        password: this.fb.control('', [Validators.required, Validators.minLength(4)]),
        repassword: this.fb.control('', [Validators.required]),
        phonenumber: this.fb.control('', [Validators.required, Validators.pattern(/^0\d{8,9}$/)]),
        address: this.fb.control('', [Validators.required]),
      },
      { validators: this.passwordsMatch },
    );
  }
  onSubmit() {
    const { repassword, ...userDetails } = this.signupForm.value;
    const success = this.authService.addUser(userDetails);
    if (success) this.router.navigate(['/books']);
    else this.usernameTaken = true;
  }
  passwordsMatch(formGroup: AbstractControl) {
    const password = formGroup.get('password')?.value;
    const repassword = formGroup.get('repassword')?.value;
    return password === repassword ? null : { passwordsMismatch: true };
  }
}
