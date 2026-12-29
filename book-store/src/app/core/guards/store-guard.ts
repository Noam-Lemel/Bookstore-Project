import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../feachers/auth/services/auth-service';
import { inject } from '@angular/core';
import { map, take } from 'rxjs';

export const storeGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.currentUser.pipe(
    take(1),
    map((user) => {
      if (user?.role === 'admin') return router.createUrlTree(['admin/books']);
      return true;
    }),
  );
};
