import { createActionGroup, emptyProps, props } from '@ngrx/store';
import {
  EmployeeEngagementResponse,
  EmployeeProjectDetailsResponse,
  EmployeeAllocationRequestResponse,
  EmployeeSkillResponse,
  AbsenseResponse
} from '../../shared/models/employee-self-service.model';

export const SelfServiceActions = createActionGroup({
  source: 'SelfService',
  events: {
    'Load Engagements': emptyProps(),
    'Load Engagements Success': props<{ engagements: EmployeeEngagementResponse[] }>(),
    'Load Engagements Failure': props<{ error: string }>(),

    'Load Project Details': props<{ projectId: number }>(),
    'Load Project Details Success': props<{ project: EmployeeProjectDetailsResponse }>(),
    'Load Project Details Failure': props<{ error: string }>(),

    'Load Requests': emptyProps(),
    'Load Requests Success': props<{ requests: EmployeeAllocationRequestResponse[] }>(),
    'Load Requests Failure': props<{ error: string }>(),

    'Load Request Details': props<{ requestId: number }>(),
    'Load Request Details Success': props<{ request: EmployeeAllocationRequestResponse }>(),
    'Load Request Details Failure': props<{ error: string }>(),

    'Load Skills': emptyProps(),
    'Load Skills Success': props<{ skills: EmployeeSkillResponse[] }>(),
    'Load Skills Failure': props<{ error: string }>(),

    'Load Absences': emptyProps(),
    'Load Absences Success': props<{ absences: AbsenseResponse[] }>(),
    'Load Absences Failure': props<{ error: string }>()
  }
});
