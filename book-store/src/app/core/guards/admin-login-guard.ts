import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../features/auth/services/auth-service';
import { map, take } from 'rxjs';
import { GuardService } from '../services/guard-service';

export const adminLoginGuard: CanActivateFn = (route, state) => {
  const { authService, router } = inject(GuardService);

  return authService.currentAdmin.pipe(
    take(1),
    map((user) => {
      if (user) return router.createUrlTree(['/admin/books']);
      return true;
    }),
  );
};
