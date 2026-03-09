import { Skill } from '../../shared/models/skill.model';

export interface SkillState {
  skills: Skill[];
  activeSkills: Skill[];
  selectedSkill: Skill | null;
  loading: boolean;
  error: string | null;
}

export const initialSkillState: SkillState = {
  skills: [],
  activeSkills: [],
  selectedSkill: null,
  loading: false,
  error: null
};
