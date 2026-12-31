import { inject } from '@angular/core';
import { CanActivateChildFn } from '@angular/router';
import { map, take } from 'rxjs';
import { GuardService } from '../services/guard-service';

export const adminGuard: CanActivateChildFn = (route, state) => {
  const { authService, router } = inject(GuardService);

  return authService.currentAdmin.pipe(
    take(1),
    map((user) => {
      if (user) return true;
      return router.createUrlTree(['/admin']);
    }),
  );
};
