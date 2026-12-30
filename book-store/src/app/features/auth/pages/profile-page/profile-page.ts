import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';
import { User } from '../../models/user.model';
import { Subscription } from 'rxjs';
import { FormField } from '../../../../share/components/form-field/form-field';

@Component({
  selector: 'app-profile-page',
  imports: [AsyncPipe, ReactiveFormsModule, FormField],
  templateUrl: './profile-page.html',
  styleUrl: './profile-page.scss',
})
export class ProfilePage implements OnInit, OnDestroy {
  profileForm!: FormGroup;
  isDeleteModalOpen = false;
  currentUser: User | null = null;
  isEditModalOpen = false;
  showSaved = false;
  userSub = new Subscription();

  constructor(
    private fb: FormBuilder,
    public authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}
  ngOnInit(): void {
    this.profileForm = this.fb.group({
      fullname: this.fb.control('', [Validators.required, Validators.minLength(4)]),
      email: this.fb.control('', [Validators.required, Validators.email]),
      password: this.fb.control('', [Validators.required, Validators.minLength(4)]),
      phonenumber: this.fb.control('', [Validators.required, Validators.pattern(/^0\d{8,9}$/)]),
      address: this.fb.control('', [Validators.required]),
    });
    this.userSub = this.authService.currentUser.subscribe((user) => {
      if (user) this.profileForm.patchValue(user);
      this.currentUser = user;
    });
  }

  onSubmit() {
    const userDetails = this.profileForm.value;
    this.authService.updateUser(userDetails);
    this.finishSubmit();
  }
  finishSubmit() {
    this.isEditModalOpen = false;
    this.showSaved = true;
    setTimeout(() => {
      this.showSaved = false;
      this.cdr.markForCheck();
    }, 2000);
  }
  handleDeleteButton() {
    this.isDeleteModalOpen = true;
  }
  handleEditButton() {
    this.profileForm.patchValue(this.currentUser!);
    this.isEditModalOpen = true;
  }
  deleteUser() {
    this.authService.deleteUser(this.currentUser!.id);
    this.authService.logout();
  }
  ngOnDestroy(): void {
    this.userSub.unsubscribe();
  }
}
