import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Campus } from '../../shared/models/campus.model';

export const CampusActions = createActionGroup({
  source: 'Campus',
  events: {
    'Load Campuses': emptyProps(),
    'Load Campuses Success': props<{ campuses: Campus[] }>(),
    'Load Campuses Failure': props<{ error: string }>(),

    'Load Campus': props<{ id: number }>(),
    'Load Campus Success': props<{ campus: Campus }>(),
    'Load Campus Failure': props<{ error: string }>(),

    'Create Campus': props<{ campus: Partial<Campus> }>(),
    'Create Campus Success': props<{ campus: Campus }>(),
    'Create Campus Failure': props<{ error: string }>(),

    'Update Campus': props<{ id: number; campus: Partial<Campus> }>(),
    'Update Campus Success': props<{ campus: Campus }>(),
    'Update Campus Failure': props<{ error: string }>(),

    'Toggle Campus Status': props<{ id: number; active: boolean }>(),
    'Toggle Campus Status Success': props<{ campus: Campus }>(),
    'Toggle Campus Status Failure': props<{ error: string }>(),
    
    'Remove Campus': props<{ id: number }>(),
    'Remove Campus Success': props<{ id: number }>(),
    'Remove Campus Failure': props<{ error: string }>(),
  }
});

