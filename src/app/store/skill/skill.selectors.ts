import { createFeatureSelector, createSelector } from '@ngrx/store';
import { SkillState } from './skill.state';

export const selectSkillState = createFeatureSelector<SkillState>('skill');

export const selectAllSkills = createSelector(
  selectSkillState,
  state => state.skills
);

export const selectActiveSkills = createSelector(
  selectSkillState,
  state => state.activeSkills
);

export const selectSelectedSkill = createSelector(
  selectSkillState,
  state => state.selectedSkill
);

export const selectSkillLoading = createSelector(
  selectSkillState,
  state => state.loading
);

export const selectSkillError = createSelector(
  selectSkillState,
  state => state.error
);
