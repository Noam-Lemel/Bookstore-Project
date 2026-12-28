import { Component, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-profile-page',
  imports: [AsyncPipe,ReactiveFormsModule],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.scss',
})
export class ProfilePage implements OnInit{
  profileForm!:FormGroup;
  isDeleteModalOpen=false;
  currentUser:User|null=null;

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
      this.currentUser=user;
    })
  }

  onSubmit(){
    const userDetails=this.profileForm.value;
    this.authService.updateUser(userDetails);
    this.router.navigate(['/books']);
  }
  handleDeleteButton(){
    this.isDeleteModalOpen=true;
  }
  deleteUser(){
    this.authService.deleteUser(this.currentUser!.id);
    this.authService.logout();
  }
}
