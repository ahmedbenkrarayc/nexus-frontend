import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { 
  CreateAllocationRequest, 
  AllocationRequestResponse, 
  SearchCandidatesRequest, 
  CandidateMatchResponse, 
  ProjectTeamMemberResponse 
} from '../../shared/models/staffing.model';

export const StaffingActions = createActionGroup({
  source: 'Staffing',
  events: {
    'Load Project Team': props<{ projectId: number }>(),
    'Load Project Team Success': props<{ team: ProjectTeamMemberResponse[] }>(),
    'Load Project Team Failure': props<{ error: string | null }>(),

    'Load Allocation Requests': props<{ projectId?: number }>(),
    'Load Allocation Requests Success': props<{ requests: AllocationRequestResponse[] }>(),
    'Load Allocation Requests Failure': props<{ error: string | null }>(),

    'Create Allocation Request': props<{ request: CreateAllocationRequest }>(),
    'Create Allocation Request Success': props<{ allocationRequest: AllocationRequestResponse }>(),
    'Create Allocation Request Failure': props<{ error: string | null }>(),

    'Search Candidates': props<{ projectId: number; request: SearchCandidatesRequest }>(),
    'Search Candidates Success': props<{ matches: CandidateMatchResponse[] }>(),
    'Search Candidates Failure': props<{ error: string | null }>(),
  }
});
