import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType, ROOT_EFFECTS_INIT } from '@ngrx/effects';
import { AuthService } from '../../core/services/auth.service';
import { EmployeeService } from '../../core/services/employee.service';
import { StatisticsService } from '../../core/services/statistics.service';
import { UserActions } from './user.actions';
import { BehaviorSubject, catchError, exhaustMap, filter, map, of, switchMap, tap } from 'rxjs';
import { Router } from '@angular/router';
import { extractErrorMessage } from '../../core/utils/error-handler.util';

@Injectable()
export class UserEffects {
  private readonly actions$ = inject(Actions);
  private readonly authService = inject(AuthService);
  private readonly employeeService = inject(EmployeeService);
  private readonly statisticsService = inject(StatisticsService);
  private readonly router = inject(Router);

  initAuth$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ROOT_EFFECTS_INIT),
      map(() => UserActions.loadCurrentUser())
    )
  );

  loginUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.loginUser),
      exhaustMap(({ loginRequest }) =>
        this.authService.login(loginRequest).pipe(
          map(() => UserActions.loginUserSuccess()),
          catchError(err => of(UserActions.loginUserFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  loadUserAfterLogin$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.loginUserSuccess),
      map(() => UserActions.loadCurrentUser())
    )
  );

  loadCurrentUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.loadCurrentUser),
      switchMap(() =>
        this.authService.getCurrentUser().pipe(
          map(user => UserActions.loadCurrentUserSuccess({ user })),
          catchError(err => {
            console.error('Load user error:', err);
            // If it's 401, it's just a normal not-logged-in state, so we don't show an error.
            if (err.status === 401) {
              return of(UserActions.loadCurrentUserFailure({ error: null }));
            }
            return of(UserActions.loadCurrentUserFailure({ error: extractErrorMessage(err) }));
          })
        )
      )
    )
  );

  loadEmployeeOnUserLoaded$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.loadCurrentUserSuccess),
      map(({ user }) => UserActions.loadEmployee({ userId: user.userId }))
    )
  );

  loadEmployee$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.loadEmployee),
      switchMap(({ userId }) =>
        this.employeeService.getEmployeeByAuthUserId(userId).pipe(
          map(employee => UserActions.loadEmployeeSuccess({ employee })),
          catchError(err => {
            console.error('Load employee error:', err);
            return of(UserActions.loadEmployeeFailure({ error: extractErrorMessage(err) }));
          })
        )
      )
    )
  );


  private readonly shouldRedirectAfterLoad$ = new BehaviorSubject(false);

  flagLoginRedirect$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.loginUserSuccess),
      tap(() => this.shouldRedirectAfterLoad$.next(true))
    ),
    { dispatch: false }
  );

  redirectAfterLogin$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.loadCurrentUserSuccess),
      filter(() => this.shouldRedirectAfterLoad$.value),
      tap((action: { user: { roles: string[] } }) => {
        this.shouldRedirectAfterLoad$.next(false);
        const roles = action.user.roles;
        if (roles.includes('ADMIN')) {
          void this.router.navigate(['/admin']);
        } else if (roles.includes('HR_MANAGER')) {
          void this.router.navigate(['/human-resource']);
        } else if (roles.includes('RESOURCE_MANAGER')) {
          void this.router.navigate(['/resource-manager']);
        } else if (roles.includes('PROJECT_MANAGER')) {
          void this.router.navigate(['/project-manager']);
        } else if (roles.includes('EMPLOYEE')) {
          void this.router.navigate(['/employee']);
        }
      })
    ),
    { dispatch: false }
  );


  logoutUser$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.logoutUser),
      tap(() => {
        this.statisticsService.invalidateCache();
        void this.router.navigate(['/login'], { replaceUrl: true });
      }),
      exhaustMap(() =>
        this.authService.logout().pipe(
          map(() => UserActions.logoutUserSuccess()),
          catchError(err => {
            console.error('Logout error:', err);
            return of(UserActions.logoutUserFailure({ error: extractErrorMessage(err) }));
          })
        )
      )
    )
  );

  // Fallback redirection for success/failure sessions
  clearSessionOnLogout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UserActions.logoutUserSuccess, UserActions.logoutUserFailure),
      tap(() => {
        void this.router.navigate(['/login'], { replaceUrl: true });
      })
    ),
    { dispatch: false }
  );
}
