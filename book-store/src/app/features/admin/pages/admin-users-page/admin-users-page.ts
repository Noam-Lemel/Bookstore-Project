import { ChangeDetectorRef, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { User } from '../../../auth/models/user.model';
import { Subscription } from 'rxjs';
import { AuthService } from '../../../auth/services/auth-service';

@Component({
  selector: 'app-admin-users-page',
  imports: [],
  templateUrl: './admin-users-page.html',
  styleUrl: './admin-users-page.scss',
})
export class AdminUsersPage implements OnInit, OnDestroy {
  private authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  users: User[] = [];
  usersSub = new Subscription();
  showSaved = false;
  ngOnInit(): void {
    this.usersSub = this.authService.users.subscribe((users) => {
      this.users = users.filter((user) => user.role !== 'admin');
    });
  }
  saveDiscount(userId: number, discount: string) {
    this.authService.saveUserDiscount(userId, Number(discount));
    this.showSaved = true;
    setTimeout(() => {
      this.showSaved = false;
      this.cdr.markForCheck();
    }, 2000);
  }
  ngOnDestroy(): void {
    this.usersSub.unsubscribe();
  }
}
