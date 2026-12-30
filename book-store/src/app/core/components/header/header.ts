import { Component, OnDestroy, OnInit } from '@angular/core';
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
  user: User | null = null;
  userSub = new Subscription();
  constructor(
    private authService: AuthService,
    public router: Router,
  ) {}
  ngOnInit(): void {
    this.userSub = this.authService.currentUser.subscribe((currentUser) => {
      this.user = currentUser;
    });
  }
  logout() {
    this.authService.logout();
  }
  ngOnDestroy(): void {
    this.userSub.unsubscribe();
  }
}
