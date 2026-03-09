import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Skill } from '../../shared/models/skill.model';

export const SkillActions = createActionGroup({
  source: 'Skill',
  events: {
    'Load Skills': emptyProps(),
    'Load Skills Success': props<{ skills: Skill[] }>(),
    'Load Skills Failure': props<{ error: string }>(),

    'Load Active Skills': emptyProps(),
    'Load Active Skills Success': props<{ skills: Skill[] }>(),
    'Load Active Skills Failure': props<{ error: string }>(),

    'Load Skill': props<{ id: number }>(),
    'Load Skill Success': props<{ skill: Skill }>(),
    'Load Skill Failure': props<{ error: string }>(),

    'Create Skill': props<{ skill: Partial<Skill> }>(),
    'Create Skill Success': props<{ skill: Skill }>(),
    'Create Skill Failure': props<{ error: string }>(),

    'Update Skill': props<{ id: number; skill: Partial<Skill> }>(),
    'Update Skill Success': props<{ skill: Skill }>(),
    'Update Skill Failure': props<{ error: string }>(),

    'Delete Skill': props<{ id: number }>(),
    'Delete Skill Success': props<{ id: number }>(),
    'Delete Skill Failure': props<{ error: string }>(),
  }
});
