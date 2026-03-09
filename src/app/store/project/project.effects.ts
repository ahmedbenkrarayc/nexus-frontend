import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ProjectService } from '../../core/services/project.service';
import { ProjectActions } from './project.actions';
import { catchError, map, of, switchMap } from 'rxjs';
import { extractErrorMessage } from '../../core/utils/error-handler.util';
import { Router } from '@angular/router';

@Injectable()
export class ProjectEffects {
  private readonly actions$ = inject(Actions);
  private readonly projectService = inject(ProjectService);
  private readonly router = inject(Router);

  loadMyProjects$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.loadMyProjects),
      switchMap(({ page, size }) =>
        this.projectService.listMyProjects(page, size).pipe(
          map(response => ProjectActions.loadMyProjectsSuccess({ response })),
          catchError(err => of(ProjectActions.loadMyProjectsFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  loadProjectDetails$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.loadProjectDetails),
      switchMap(({ projectId }) =>
        this.projectService.getProjectDetails(projectId).pipe(
          map(project => ProjectActions.loadProjectDetailsSuccess({ project })),
          catchError(err => of(ProjectActions.loadProjectDetailsFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  createProject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.createProject),
      switchMap(({ request }) =>
        this.projectService.createProject(request).pipe(
          map(project => {
            void this.router.navigate(['/project-manager/projects', project.id]);
            return ProjectActions.createProjectSuccess({ project });
          }),
          catchError(err => of(ProjectActions.createProjectFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );

  updateProject$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProjectActions.updateProject),
      switchMap(({ projectId, request }) =>
        this.projectService.updateProject(projectId, request).pipe(
          map(project => {
            void this.router.navigate(['/project-manager/projects', project.id]);
            return ProjectActions.updateProjectSuccess({ project });
          }),
          catchError(err => of(ProjectActions.updateProjectFailure({ error: extractErrorMessage(err) })))
        )
      )
    )
  );
}
