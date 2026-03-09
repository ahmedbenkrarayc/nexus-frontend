import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { SkillService } from '../../core/services/skill.service';
import { SkillActions } from './skill.actions';
import { catchError, map, of, switchMap, tap } from 'rxjs';
import { Router } from '@angular/router';
import { extractErrorMessage } from '../../core/utils/error-handler.util';


@Injectable()
export class SkillEffects {
  private readonly actions$ = inject(Actions);
  private readonly skillService = inject(SkillService);
  private readonly router = inject(Router);

  loadSkills$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SkillActions.loadSkills),
      switchMap(() =>
        this.skillService.getAllSkills().pipe(
          map(skills => SkillActions.loadSkillsSuccess({ skills })),
          catchError(err => of(SkillActions.loadSkillsFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  loadActiveSkills$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SkillActions.loadActiveSkills),
      switchMap(() =>
        this.skillService.getActiveSkills().pipe(
          map(skills => SkillActions.loadActiveSkillsSuccess({ skills })),
          catchError(err => of(SkillActions.loadActiveSkillsFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  loadSkill$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SkillActions.loadSkill),
      switchMap(({ id }) =>
        this.skillService.getSkillById(id).pipe(
          map(skill => SkillActions.loadSkillSuccess({ skill })),
          catchError(err => of(SkillActions.loadSkillFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  createSkill$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SkillActions.createSkill),
      switchMap(({ skill }) =>
        this.skillService.createSkill(skill).pipe(
          map(createdSkill => SkillActions.createSkillSuccess({ skill: createdSkill })),
          tap(() => this.router.navigate(['/admin/skills'])),
          catchError(err => of(SkillActions.createSkillFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  updateSkill$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SkillActions.updateSkill),
      switchMap(({ id, skill }) =>
        this.skillService.updateSkill(id, skill).pipe(
          map(updatedSkill => SkillActions.updateSkillSuccess({ skill: updatedSkill })),
          tap(() => this.router.navigate(['/admin/skills'])),
          catchError(err => of(SkillActions.updateSkillFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  deleteSkill$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SkillActions.deleteSkill),
      switchMap(({ id }) =>
        this.skillService.deleteSkill(id).pipe(
          map(() => SkillActions.deleteSkillSuccess({ id })),
          catchError(err => of(SkillActions.deleteSkillFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );
}
