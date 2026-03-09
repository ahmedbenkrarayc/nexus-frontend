import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, switchMap, tap } from 'rxjs/operators';
import { ResponsibilityService } from '../../core/services/responsibility.service';
import { ResponsibilityActions } from './responsibility.actions';
import { Router } from '@angular/router';
import { extractErrorMessage } from '../../core/utils/error-handler.util';

@Injectable()
export class ResponsibilityEffects {
  private readonly actions$ = inject(Actions);
  private readonly responsibilityService = inject(ResponsibilityService);
  private readonly router = inject(Router);

  loadCurrentResponsibility$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ResponsibilityActions.loadCurrentRMResponsibility),
      switchMap(({ employeeId }) =>
        this.responsibilityService.getCurrentResourceManagerResponsibility(employeeId).pipe(
          map(responsibility => ResponsibilityActions.loadCurrentRMResponsibilitySuccess({ responsibility })),
          catchError(error => of(ResponsibilityActions.loadCurrentRMResponsibilityFailure({ error: extractErrorMessage(error) })))
        )
      )
    )
  );

  loadEmployeesUnderRM$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ResponsibilityActions.loadEmployeesUnderRM),
      switchMap(({ resourceManagerId }) =>
        this.responsibilityService.listEmployeesUnderResourceManager(resourceManagerId).pipe(
          map(employees => ResponsibilityActions.loadEmployeesUnderRMSuccess({ employees })),
          catchError(error => of(ResponsibilityActions.loadEmployeesUnderRMFailure({ error: extractErrorMessage(error) })))
        )
      )
    )
  );

  assignResourceManager$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ResponsibilityActions.assignResourceManager),
      switchMap(({ employeeId, request }) =>
        this.responsibilityService.assignResourceManager(employeeId, request).pipe(
          map(responsibility => ResponsibilityActions.assignResourceManagerSuccess({ responsibility })),
          catchError(error => of(ResponsibilityActions.assignResourceManagerFailure({ error: extractErrorMessage(error) })))
        )
      )
    )
  );

  changeResourceManager$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ResponsibilityActions.changeResourceManager),
      switchMap(({ employeeId, request }) =>
        this.responsibilityService.changeResourceManager(employeeId, request).pipe(
          map(responsibility => ResponsibilityActions.changeResourceManagerSuccess({ responsibility })),
          catchError(error => of(ResponsibilityActions.changeResourceManagerFailure({ error: extractErrorMessage(error) })))
        )
      )
    )
  );

  assignChangeRMSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ResponsibilityActions.assignResourceManagerSuccess, ResponsibilityActions.changeResourceManagerSuccess),
      tap(() => this.router.navigate(['/human-resource/responsibilities']))
    ),
    { dispatch: false }
  );
}
