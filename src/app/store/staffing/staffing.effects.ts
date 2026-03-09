import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { StaffingService } from '../../core/services/staffing.service';
import { StaffingActions } from './staffing.actions';
import { catchError, map, of, switchMap, tap } from 'rxjs';
import { extractErrorMessage } from '../../core/utils/error-handler.util';
import { Router } from '@angular/router';

@Injectable()
export class StaffingEffects {
  private readonly actions$ = inject(Actions);
  private readonly staffingService = inject(StaffingService);
  private readonly router = inject(Router);

  loadProjectTeam$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StaffingActions.loadProjectTeam),
      switchMap(({ projectId }) =>
        this.staffingService.listProjectTeam(projectId).pipe(
          map(team => StaffingActions.loadProjectTeamSuccess({ team })),
          catchError(err => of(StaffingActions.loadProjectTeamFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  loadAllocationRequests$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StaffingActions.loadAllocationRequests),
      switchMap(({ projectId }) =>
        this.staffingService.listAllocationRequests(projectId).pipe(
          map(requests => StaffingActions.loadAllocationRequestsSuccess({ requests })),
          catchError(err => of(StaffingActions.loadAllocationRequestsFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  createAllocationRequest$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StaffingActions.createAllocationRequest),
      switchMap(({ request }) =>
        this.staffingService.createAllocationRequest(request).pipe(
          map(allocationRequest => {
            void this.router.navigate(['/project-manager/projects', allocationRequest.projectId]);
            return StaffingActions.createAllocationRequestSuccess({ allocationRequest });
          }),
          catchError(err => of(StaffingActions.createAllocationRequestFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  searchCandidates$ = createEffect(() =>
    this.actions$.pipe(
      ofType(StaffingActions.searchCandidates),
      switchMap(({ projectId, request }) =>
        this.staffingService.searchCandidates(projectId, request).pipe(
          map(matches => StaffingActions.searchCandidatesSuccess({ matches })),
          catchError(err => of(StaffingActions.searchCandidatesFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );
}
