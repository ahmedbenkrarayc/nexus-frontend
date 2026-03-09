import { createActionGroup, props } from '@ngrx/store';
import { Responsibility, EmployeeUnderRM, AssignRMRequest, ChangeRMRequest } from '../../shared/models/responsibility.model';

export const ResponsibilityActions = createActionGroup({
  source: 'Responsibility Management',
  events: {
    'Assign Resource Manager': props<{ employeeId: number; request: AssignRMRequest }>(),
    'Assign Resource Manager Success': props<{ responsibility: Responsibility }>(),
    'Assign Resource Manager Failure': props<{ error: string }>(),

    'Change Resource Manager': props<{ employeeId: number; request: ChangeRMRequest }>(),
    'Change Resource Manager Success': props<{ responsibility: Responsibility }>(),
    'Change Resource Manager Failure': props<{ error: string }>(),

    'Load Current RM Responsibility': props<{ employeeId: number }>(),
    'Load Current RM Responsibility Success': props<{ responsibility: Responsibility }>(),
    'Load Current RM Responsibility Failure': props<{ error: string }>(),

    'Load Employees Under RM': props<{ resourceManagerId: number }>(),
    'Load Employees Under RM Success': props<{ employees: EmployeeUnderRM[] }>(),
    'Load Employees Under RM Failure': props<{ error: string }>(),
  }
});
