import { inject, Injectable } from '@angular/core';
import { AuthService } from '../../features/auth/services/auth-service';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class GuardService {
  authService = inject(AuthService);
  router = inject(Router);
}
