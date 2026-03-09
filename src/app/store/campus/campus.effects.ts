import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { CampusService } from '../../core/services/campus.service';
import { CampusActions } from './campus.actions';
import { catchError, map, of, switchMap, tap } from 'rxjs';
import { Router } from '@angular/router';
import { extractErrorMessage } from '../../core/utils/error-handler.util';


@Injectable()
export class CampusEffects {
  private readonly actions$ = inject(Actions);
  private readonly campusService = inject(CampusService);
  private readonly router = inject(Router);

  loadCampuses$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CampusActions.loadCampuses),
      switchMap(() =>
        this.campusService.getAllCampuses().pipe(
          map(campuses => CampusActions.loadCampusesSuccess({ campuses })),
          catchError(err => of(CampusActions.loadCampusesFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  loadCampus$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CampusActions.loadCampus),
      switchMap(({ id }) =>
        this.campusService.getCampusById(id).pipe(
          map(campus => CampusActions.loadCampusSuccess({ campus })),
          catchError(err => of(CampusActions.loadCampusFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  createCampus$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CampusActions.createCampus),
      switchMap(({ campus }) =>
        this.campusService.createCampus(campus).pipe(
          map(createdCampus => CampusActions.createCampusSuccess({ campus: createdCampus })),
          tap(() => this.router.navigate(['/admin/campuses'])),
          catchError(err => of(CampusActions.createCampusFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  updateCampus$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CampusActions.updateCampus),
      switchMap(({ id, campus }) =>
        this.campusService.updateCampus(id, campus).pipe(
          map(updatedCampus => CampusActions.updateCampusSuccess({ campus: updatedCampus })),
          tap(() => this.router.navigate(['/admin/campuses'])),
          catchError(err => of(CampusActions.updateCampusFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  toggleCampusStatus$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CampusActions.toggleCampusStatus),
      switchMap(({ id, active }) => {
        const obs = active ? this.campusService.activateCampus(id) : this.campusService.deactivateCampus(id);
        return obs.pipe(
          map(updatedCampus => CampusActions.toggleCampusStatusSuccess({ campus: updatedCampus })),
          catchError(err => of(CampusActions.toggleCampusStatusFailure({ error: extractErrorMessage(err) })))
        );
      })
    )
  );

  removeCampus$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CampusActions.removeCampus),
      switchMap(({ id }) =>
        this.campusService.removeCampus(id).pipe(
          map(() => CampusActions.removeCampusSuccess({ id })),
          catchError(err => of(CampusActions.removeCampusFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );
}

