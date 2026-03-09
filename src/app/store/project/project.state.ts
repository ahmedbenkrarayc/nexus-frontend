import { Project, ProjectPageResponse } from '../../shared/models/project.model';

export interface ProjectState {
  myProjects: ProjectPageResponse | null;
  currentProject: Project | null;
  loading: boolean;
  error: string | null;
}

export const initialProjectState: ProjectState = {
  myProjects: null,
  currentProject: null,
  loading: false,
  error: null
};
