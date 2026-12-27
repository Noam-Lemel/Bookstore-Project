import { Component, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile-page',
  imports: [AsyncPipe,ReactiveFormsModule],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.scss',
})
export class ProfilePage implements OnInit{
  profileForm!:FormGroup;

  constructor(private fb:FormBuilder,public authService:AuthService, private router:Router){}
  ngOnInit(): void {
    this.profileForm=this.fb.group({
      fullname:this.fb.control('',[Validators.required,Validators.minLength(4)]),
      email:this.fb.control('',[Validators.required,Validators.email]),
      password:this.fb.control('',[Validators.required,Validators.minLength(4)]),
      phonenumber:this.fb.control('',[Validators.required,Validators.pattern(/^0\d{8,9}$/)]),
      adress:this.fb.control('',[Validators.required])
    });
    this.authService.currentUser.subscribe(user=>{
      if(user)this.profileForm.patchValue(user);
    })
  }

  onSubmit(){
    const userDetails=this.profileForm.value;
    this.authService.updateUser(userDetails);
    this.router.navigate(['/books']);
  }
}
