import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Project, CreateProjectRequest, UpdateProjectRequest, ProjectPageResponse } from '../../shared/models/project.model';

export const ProjectActions = createActionGroup({
  source: 'Project',
  events: {
    'Load My Projects': props<{ page: number; size: number }>(),
    'Load My Projects Success': props<{ response: ProjectPageResponse }>(),
    'Load My Projects Failure': props<{ error: string | null }>(),

    'Load Project Details': props<{ projectId: number }>(),
    'Load Project Details Success': props<{ project: Project }>(),
    'Load Project Details Failure': props<{ error: string | null }>(),

    'Create Project': props<{ request: CreateProjectRequest }>(),
    'Create Project Success': props<{ project: Project }>(),
    'Create Project Failure': props<{ error: string | null }>(),

    'Update Project': props<{ projectId: number; request: UpdateProjectRequest }>(),
    'Update Project Success': props<{ project: Project }>(),
    'Update Project Failure': props<{ error: string | null }>(),
  }
});
