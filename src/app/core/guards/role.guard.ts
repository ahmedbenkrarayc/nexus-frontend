import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { Store } from '@ngrx/store';
import { combineLatest, filter, map, take } from 'rxjs';
import { selectUser } from '../../store/user/user.selectors';
import { selectIsInitialized } from '../../store/user/user.selectors';

export const roleGuard = (allowedRoles: string[]): CanActivateFn => () => {
  const store = inject(Store);
  const router = inject(Router);

  return combineLatest([
    store.select(selectUser),
    store.select(selectIsInitialized)
  ]).pipe(
    filter(([_, initialized]) => initialized),
    take(1),
    map(([user]) => {
      if (!user) return router.createUrlTree(['/login']);

      const hasRole = user.roles.some(role => allowedRoles.includes(role));
      if (hasRole) return true;

      // Redirect to their actual dashboard if they have a different role
      const role = user.roles[0];
      if (role === 'ADMIN') return router.createUrlTree(['/admin']);
      if (role === 'HR_MANAGER') return router.createUrlTree(['/human-resource']);
      if (role === 'RESOURCE_MANAGER') return router.createUrlTree(['/resource-manager']);
      if (role === 'PROJECT_MANAGER') return router.createUrlTree(['/project-manager']);
      if (role === 'EMPLOYEE') return router.createUrlTree(['/employee']);

      return router.createUrlTree(['/login']);
    })
  );
};
