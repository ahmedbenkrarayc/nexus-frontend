import { createReducer, on } from '@ngrx/store';
import { initialProjectState } from './project.state';
import { ProjectActions } from './project.actions';

export const ProjectReducer = createReducer(
  initialProjectState,
  
  on(ProjectActions.loadMyProjects, state => ({ ...state, loading: true, error: null })),
  on(ProjectActions.loadMyProjectsSuccess, (state, { response }) => ({ ...state, loading: false, myProjects: response })),
  on(ProjectActions.loadMyProjectsFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(ProjectActions.loadProjectDetails, state => ({ ...state, loading: true, error: null })),
  on(ProjectActions.loadProjectDetailsSuccess, (state, { project }) => ({ ...state, loading: false, currentProject: project })),
  on(ProjectActions.loadProjectDetailsFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(ProjectActions.createProject, state => ({ ...state, loading: true, error: null })),
  on(ProjectActions.createProjectSuccess, (state, { project }) => ({ ...state, loading: false, currentProject: project })),
  on(ProjectActions.createProjectFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(ProjectActions.updateProject, state => ({ ...state, loading: true, error: null })),
  on(ProjectActions.updateProjectSuccess, (state, { project }) => ({ ...state, loading: false, currentProject: project })),
  on(ProjectActions.updateProjectFailure, (state, { error }) => ({ ...state, loading: false, error }))
);
