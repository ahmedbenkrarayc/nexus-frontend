import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of } from 'rxjs';
import { EmployeeSelfServiceService } from '../../core/services/employee-self-service.service';
import { SelfServiceActions } from './self-service.actions';

@Injectable()
export class SelfServiceEffects {
  private readonly actions$ = inject(Actions);
  private readonly service = inject(EmployeeSelfServiceService);

  loadEngagements$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SelfServiceActions.loadEngagements),
      mergeMap(() =>
        this.service.getEngagements().pipe(
          map((engagements) => SelfServiceActions.loadEngagementsSuccess({ engagements })),
          catchError((error) => of(SelfServiceActions.loadEngagementsFailure({ error: error.message })))
        )
      )
    )
  );

  loadProjectDetails$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SelfServiceActions.loadProjectDetails),
      mergeMap(({ projectId }) =>
        this.service.getProjectDetails(projectId).pipe(
          map((project) => SelfServiceActions.loadProjectDetailsSuccess({ project })),
          catchError((error) => of(SelfServiceActions.loadProjectDetailsFailure({ error: error.message })))
        )
      )
    )
  );

  loadRequests$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SelfServiceActions.loadRequests),
      mergeMap(() =>
        this.service.getRequests().pipe(
          map((requests) => SelfServiceActions.loadRequestsSuccess({ requests })),
          catchError((error) => of(SelfServiceActions.loadRequestsFailure({ error: error.message })))
        )
      )
    )
  );

  loadRequestDetails$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SelfServiceActions.loadRequestDetails),
      mergeMap(({ requestId }) =>
        this.service.getRequestDetails(requestId).pipe(
          map((request) => SelfServiceActions.loadRequestDetailsSuccess({ request })),
          catchError((error) => of(SelfServiceActions.loadRequestDetailsFailure({ error: error.message })))
        )
      )
    )
  );

  loadSkills$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SelfServiceActions.loadSkills),
      mergeMap(() =>
        this.service.getSkills().pipe(
          map((skills) => SelfServiceActions.loadSkillsSuccess({ skills })),
          catchError((error) => of(SelfServiceActions.loadSkillsFailure({ error: error.message })))
        )
      )
    )
  );

  loadAbsences$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SelfServiceActions.loadAbsences),
      mergeMap(() =>
        this.service.getAbsences().pipe(
          map((absences) => SelfServiceActions.loadAbsencesSuccess({ absences })),
          catchError((error) => of(SelfServiceActions.loadAbsencesFailure({ error: error.message })))
        )
      )
    )
  );
}
