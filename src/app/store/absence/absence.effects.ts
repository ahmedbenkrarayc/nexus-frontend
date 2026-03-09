import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, switchMap, tap } from 'rxjs/operators';
import { AbsenceService } from '../../core/services/absence.service';
import { AbsenceActions } from './absence.actions';
import { Router } from '@angular/router';
import { extractErrorMessage } from '../../core/utils/error-handler.util';


@Injectable()
export class AbsenceEffects {
  private readonly actions$ = inject(Actions);
  private readonly absenceService = inject(AbsenceService);
  private readonly router = inject(Router);

  loadAllAbsences$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AbsenceActions.loadAllAbsences),
      switchMap(({ search, page, size }) =>
        this.absenceService.listAllAbsences(page, size, search).pipe(
          map(response => AbsenceActions.loadAllAbsencesSuccess({ 
            absences: response.content,
            totalElements: response.totalElements,
            totalPages: response.totalPages,
            page: response.page,
            size: response.size,
            search
          })),
          catchError(error => of(AbsenceActions.loadAllAbsencesFailure({ error: extractErrorMessage(error) })))
        )
      )
    )
  );

  loadEmployeeAbsences$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AbsenceActions.loadEmployeeAbsences),
      switchMap(({ employeeId, page, size }) =>
        this.absenceService.listAbsencesByEmployee(employeeId, page, size).pipe(
          map(response => AbsenceActions.loadEmployeeAbsencesSuccess({ 
            absences: response.content,
            totalElements: response.totalElements,
            totalPages: response.totalPages,
            page: response.page,
            size: response.size
          })),
          catchError(error => of(AbsenceActions.loadEmployeeAbsencesFailure({ error: extractErrorMessage(error) })))
        )
      )
    )
  );

  loadAbsenceDetails$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AbsenceActions.loadAbsenceDetails),
      switchMap(({ id }) =>
        this.absenceService.getAbsenceDetails(id).pipe(
          map(absence => AbsenceActions.loadAbsenceDetailsSuccess({ absence })),
          catchError(error => of(AbsenceActions.loadAbsenceDetailsFailure({ error: extractErrorMessage(error) })))
        )
      )
    )
  );

  createAbsence$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AbsenceActions.createAbsence),
      switchMap(({ request }) =>
        this.absenceService.createAbsence(request).pipe(
          map(absence => AbsenceActions.createAbsenceSuccess({ absence })),
          catchError(error => of(AbsenceActions.createAbsenceFailure({ error: extractErrorMessage(error) })))
        )
      )
    )
  );

  updateAbsence$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AbsenceActions.updateAbsence),
      switchMap(({ id, request }) =>
        this.absenceService.updateAbsence(id, request).pipe(
          map(absence => AbsenceActions.updateAbsenceSuccess({ absence })),
          catchError(error => of(AbsenceActions.updateAbsenceFailure({ error: extractErrorMessage(error) })))
        )
      )
    )
  );

  deleteAbsence$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AbsenceActions.deleteAbsence),
      switchMap(({ id }) =>
        this.absenceService.deleteAbsence(id).pipe(
          map(() => AbsenceActions.deleteAbsenceSuccess({ id })),
          catchError(error => of(AbsenceActions.deleteAbsenceFailure({ error: extractErrorMessage(error) })))
        )
      )
    )
  );

  createAbsenceSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AbsenceActions.createAbsenceSuccess),
      tap(() => this.router.navigate(['/human-resource/absences']))
    ),
    { dispatch: false }
  );

  updateAbsenceSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AbsenceActions.updateAbsenceSuccess),
      tap(() => this.router.navigate(['/human-resource/absences']))
    ),
    { dispatch: false }
  );
}
