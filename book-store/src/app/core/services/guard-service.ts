import { inject, Injectable } from '@angular/core';
import { AuthService } from '../../features/auth/services/auth-service';
import { Router } from '@angular/router';
import { User } from '../../features/auth/models/user.model';

@Injectable({
  providedIn: 'root',
})
export class GuardService {
  authService = inject(AuthService);
  router = inject(Router);
}
