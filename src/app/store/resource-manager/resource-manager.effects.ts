import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ResourceManagerService } from '../../core/services/resource-manager.service';
import { ResourceManagerActions } from './resource-manager.actions';
import { catchError, map, of, switchMap, tap } from 'rxjs';
import { extractErrorMessage } from '../../core/utils/error-handler.util';
import { Router } from '@angular/router';

@Injectable()
export class ResourceManagerEffects {
  private readonly actions$ = inject(Actions);
  private readonly rmService = inject(ResourceManagerService);
  private readonly router = inject(Router);

  loadManagedEmployees$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ResourceManagerActions.loadManagedEmployees),
      switchMap(() =>
        this.rmService.listManagedEmployees().pipe(
          map(employees => ResourceManagerActions.loadManagedEmployeesSuccess({ employees })),
          catchError(err => of(ResourceManagerActions.loadManagedEmployeesFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  loadEmployeeDetails$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ResourceManagerActions.loadEmployeeDetails),
      switchMap(({ id }) =>
        this.rmService.getManagedEmployeeDetails(id).pipe(
          map(details => ResourceManagerActions.loadEmployeeDetailsSuccess({ details })),
          catchError(err => of(ResourceManagerActions.loadEmployeeDetailsFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  loadPendingRequests$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ResourceManagerActions.loadPendingRequests),
      switchMap(() =>
        this.rmService.listPendingAllocationRequests().pipe(
          map(requests => ResourceManagerActions.loadPendingRequestsSuccess({ requests })),
          catchError(err => of(ResourceManagerActions.loadPendingRequestsFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  loadRequestDetails$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ResourceManagerActions.loadRequestDetails),
      switchMap(({ id }) =>
        this.rmService.getAllocationRequestDetails(id).pipe(
          map(details => ResourceManagerActions.loadRequestDetailsSuccess({ details })),
          catchError(err => of(ResourceManagerActions.loadRequestDetailsFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  approveRequest$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ResourceManagerActions.approveRequest),
      switchMap(({ id, decision }) =>
        this.rmService.approveRequest(id, decision).pipe(
          map(() => {
            void this.router.navigate(['/resource-manager/requests']);
            return ResourceManagerActions.approveRequestSuccess({ id });
          }),
          catchError(err => of(ResourceManagerActions.approveRequestFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  rejectRequest$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ResourceManagerActions.rejectRequest),
      switchMap(({ id, decision }) =>
        this.rmService.rejectRequest(id, decision).pipe(
          map(() => {
            void this.router.navigate(['/resource-manager/requests']);
            return ResourceManagerActions.rejectRequestSuccess({ id });
          }),
          catchError(err => of(ResourceManagerActions.rejectRequestFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );
}
