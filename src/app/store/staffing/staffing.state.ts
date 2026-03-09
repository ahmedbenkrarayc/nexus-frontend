import { 
  ProjectTeamMemberResponse, 
  AllocationRequestResponse, 
  CandidateMatchResponse 
} from '../../shared/models/staffing.model';

export interface StaffingState {
  projectTeam: ProjectTeamMemberResponse[];
  allocationRequests: AllocationRequestResponse[];
  currentRequestDetails: AllocationRequestResponse | null;
  candidateMatches: CandidateMatchResponse[];
  loading: boolean;
  error: string | null;
}

export const initialStaffingState: StaffingState = {
  projectTeam: [],
  allocationRequests: [],
  currentRequestDetails: null,
  candidateMatches: [],
  loading: false,
  error: null
};
