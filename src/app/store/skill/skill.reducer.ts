import { createReducer, on } from '@ngrx/store';
import { initialSkillState } from './skill.state';
import { SkillActions } from './skill.actions';

export const SkillReducer = createReducer(
  initialSkillState,
  on(SkillActions.loadSkills, state => ({ ...state, loading: true, error: null })),
  on(SkillActions.loadSkillsSuccess, (state, { skills }) => ({ ...state, loading: false, skills })),
  on(SkillActions.loadSkillsFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(SkillActions.loadActiveSkillsSuccess, (state, { skills }) => ({ ...state, activeSkills: skills })),

  on(SkillActions.loadSkill, state => ({ ...state, loading: true, error: null })),
  on(SkillActions.loadSkillSuccess, (state, { skill }) => ({ ...state, loading: false, selectedSkill: skill })),
  on(SkillActions.loadSkillFailure, (state, { error }) => ({ ...state, loading: false, error })),

  on(SkillActions.createSkillSuccess, (state, { skill }) => ({ ...state, skills: [...state.skills, skill] })),
  on(SkillActions.updateSkillSuccess, (state, { skill }) => ({
    ...state,
    skills: state.skills.map(s => s.id === skill.id ? skill : s),
    selectedSkill: state.selectedSkill?.id === skill.id ? skill : state.selectedSkill
  })),
  on(SkillActions.deleteSkillSuccess, (state, { id }) => ({
    ...state,
    skills: state.skills.filter(s => s.id !== id)
  }))
);
