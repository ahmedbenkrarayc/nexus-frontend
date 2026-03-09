import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { BehaviorSubject, catchError, filter, switchMap, take, throwError } from 'rxjs';
import { Store } from '@ngrx/store';
import { UserActions } from '../../store/user/user.actions';

let isRefreshing = false;
const refreshDone$ = new BehaviorSubject<boolean>(false);

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const store = inject(Store);

  const clonedReq = req.clone({ withCredentials: true });

  return next(clonedReq).pipe(
    catchError((error) => {
      if (error instanceof HttpErrorResponse && error.status === 401) {
        // Never try to refresh on the login or refresh endpoints themselves
        const isAuthEndpoint = req.url.includes('/auth/login') || req.url.includes('/auth/refresh');

        if (!isAuthEndpoint) {
          if (!isRefreshing) {
            isRefreshing = true;
            refreshDone$.next(false);

            return authService.refreshToken().pipe(
              switchMap(() => {
                isRefreshing = false;
                refreshDone$.next(true);
                return next(clonedReq);
              }),
              catchError((refreshError) => {
                isRefreshing = false;
                refreshDone$.next(false);
                store.dispatch(UserActions.logoutUser());
                return throwError(() => refreshError);
              })
            );
          } else {
            // Another request is already refreshing — queue this one
            return refreshDone$.pipe(
              filter(done => done),
              take(1),
              switchMap(() => next(clonedReq))
            );
          }
        }
      }
      return throwError(() => error);
    })
  );
};

