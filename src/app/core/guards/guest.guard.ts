import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { Store } from '@ngrx/store';
import { combineLatest, filter, map, take } from 'rxjs';
import { selectIsAuthenticated, selectIsInitialized } from '../../store/user/user.selectors';

export const guestGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);

  return combineLatest([
    store.select(selectIsAuthenticated),
    store.select(selectIsInitialized)
  ]).pipe(
    filter(([_, initialized]) => initialized),  // wait until first auth check is done
    take(1),
    map(([isAuthenticated]) => {
      if (!isAuthenticated) {
        return true;
      }
      return router.createUrlTree(['/admin']);
    })
  );
};
