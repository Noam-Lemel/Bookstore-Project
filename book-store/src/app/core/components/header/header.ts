import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../features/auth/services/auth-service';
import { User } from '../../../features/auth/models/user.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit, OnDestroy {
  private authService = inject(AuthService);
  router = inject(Router);

  user: User | null = null;
  userSub = new Subscription();
  admin: User | null = null;
  adminSub = new Subscription();
  get isAdmin(): boolean {
    return this.router.url.startsWith('/admin');
  }
  get shownUser() {
    return this.isAdmin ? this.admin : this.user;
  }
  ngOnInit(): void {
    this.userSub = this.authService.currentUser.subscribe((currentUser) => {
      this.user = currentUser;
    });
    this.adminSub = this.authService.currentAdmin.subscribe((currentAdmin) => {
      this.admin = currentAdmin;
    });
  }
  logout() {
    this.authService.logout(this.isAdmin);
  }
  ngOnDestroy(): void {
    this.userSub.unsubscribe();
    this.adminSub.unsubscribe();
  }
}
