import { createActionGroup, props } from '@ngrx/store';
import { Absence, CreateAbsenceRequest, UpdateAbsenceRequest } from '../../shared/models/absence.model';

export const AbsenceActions = createActionGroup({
  source: 'Absence Management',
  events: {
    'Load All Absences': props<{ search?: string; page?: number; size?: number }>(),
    'Load All Absences Success': props<{ 
      absences: Absence[]; 
      totalElements: number;
      totalPages: number;
      page: number;
      size: number;
      search?: string;
    }>(),
    'Load All Absences Failure': props<{ error: string }>(),

    'Load Employee Absences': props<{ employeeId: number; page?: number; size?: number }>(),
    'Load Employee Absences Success': props<{ 
      absences: Absence[]; 
      totalElements: number;
      totalPages: number;
      page: number;
      size: number;
    }>(),
    'Load Employee Absences Failure': props<{ error: string }>(),

    'Load Absence Details': props<{ id: number }>(),
    'Load Absence Details Success': props<{ absence: Absence }>(),
    'Load Absence Details Failure': props<{ error: string }>(),

    'Create Absence': props<{ request: CreateAbsenceRequest }>(),
    'Create Absence Success': props<{ absence: Absence }>(),
    'Create Absence Failure': props<{ error: string }>(),

    'Update Absence': props<{ id: number; request: UpdateAbsenceRequest }>(),
    'Update Absence Success': props<{ absence: Absence }>(),
    'Update Absence Failure': props<{ error: string }>(),

    'Delete Absence': props<{ id: number }>(),
    'Delete Absence Success': props<{ id: number }>(),
    'Delete Absence Failure': props<{ error: string }>(),
  }
});
