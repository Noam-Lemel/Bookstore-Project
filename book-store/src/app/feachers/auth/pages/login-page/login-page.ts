import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.scss',
})
export class LoginPage implements OnInit{
  loginForm!:FormGroup;
  loginFailed=false;
  constructor(private authService:AuthService, private fb:FormBuilder){}
  ngOnInit(): void {
    this.loginForm=this.fb.group({
      username:this.fb.control('',Validators.required),
      password:this.fb.control('',Validators.required)
    });
  }
  onSubmit(){
    const {username,password}=this.loginForm.value;
    this.loginFailed=!this.authService.login(username,password);
  }
}
