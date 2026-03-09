import { ApplicationConfig, provideBrowserGlobalErrorListeners, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { 
  UserReducer, UserEffects, 
  CampusReducer, CampusEffects, 
  SkillReducer, SkillEffects, 
  EmployeeManagementReducer, EmployeeManagementEffects,
  AbsenceReducer, AbsenceEffects,
  ResponsibilityReducer, ResponsibilityEffects,
  ProjectReducer, ProjectEffects,
  StaffingReducer, StaffingEffects,
  resourceManagerReducer, ResourceManagerEffects,
  selfServiceReducer, SelfServiceEffects
} from './store';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { errorInterceptor } from './core/interceptors/error-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),
    provideStore({ 
      user: UserReducer,
      campus: CampusReducer,
      skill: SkillReducer,
      employeeManagement: EmployeeManagementReducer,
      absence: AbsenceReducer,
      responsibility: ResponsibilityReducer,
      project: ProjectReducer,
      staffing: StaffingReducer,
      resourceManager: resourceManagerReducer,
      selfService: selfServiceReducer
    }),
    provideEffects([
      UserEffects, 
      CampusEffects, 
      SkillEffects, 
      EmployeeManagementEffects,
      AbsenceEffects,
      ResponsibilityEffects,
      ProjectEffects,
      StaffingEffects,
      ResourceManagerEffects,
      SelfServiceEffects
    ]),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() })
  ]
};
