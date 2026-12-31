import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { map, take } from 'rxjs';
import { GuardService } from '../services/guard-service';

export const guestGuard: CanActivateFn = (route, state) => {
  const { authService, router } = inject(GuardService);

  return authService.currentUser.pipe(
    take(1),
    map((user) => {
      if (user === null) return true;
      return router.createUrlTree(['/auth/profile']);
    }),
  );
};
