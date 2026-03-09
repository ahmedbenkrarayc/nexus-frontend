import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  CreateAllocationRequest,
  AllocationRequestResponse,
  SearchCandidatesRequest,
  CandidateMatchResponse,
  ProjectTeamMemberResponse
} from '../../shared/models/staffing.model';

@Injectable({
  providedIn: 'root'
})
export class StaffingService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.coreApiUrl}/staffing`;

  listProjectTeam(projectId: number): Observable<ProjectTeamMemberResponse[]> {
    return this.http.get<ProjectTeamMemberResponse[]>(`${this.apiUrl}/projects/${projectId}/team`);
  }

  createAllocationRequest(request: CreateAllocationRequest): Observable<AllocationRequestResponse> {
    return this.http.post<AllocationRequestResponse>(`${this.apiUrl}/allocation-requests`, request);
  }

  listAllocationRequests(projectId?: number): Observable<AllocationRequestResponse[]> {
    let params = new HttpParams();
    if (projectId) {
      params = params.set('projectId', projectId.toString());
    }
    return this.http.get<AllocationRequestResponse[]>(`${this.apiUrl}/allocation-requests`, { params });
  }

  searchCandidates(projectId: number, request: SearchCandidatesRequest): Observable<CandidateMatchResponse[]> {
    return this.http.post<CandidateMatchResponse[]>(`${this.apiUrl}/projects/${projectId}/candidate-search`, request);
  }
}
