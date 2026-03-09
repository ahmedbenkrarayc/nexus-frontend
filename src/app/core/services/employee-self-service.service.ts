import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
    EmployeeEngagementResponse,
    EmployeeProjectDetailsResponse,
    EmployeeAllocationRequestResponse,
    EmployeeSkillResponse,
    AbsenseResponse
} from '../../shared/models/employee-self-service.model';

@Injectable({
    providedIn: 'root'
})
export class EmployeeSelfServiceService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = `${environment.coreApiUrl}/employees/me`;

    getEngagements(): Observable<EmployeeEngagementResponse[]> {
        return this.http.get<EmployeeEngagementResponse[]>(`${this.apiUrl}/engagements`);
    }

    getProjectDetails(projectId: number): Observable<EmployeeProjectDetailsResponse> {
        return this.http.get<EmployeeProjectDetailsResponse>(`${this.apiUrl}/projects/${projectId}`);
    }

    getRequests(): Observable<EmployeeAllocationRequestResponse[]> {
        return this.http.get<EmployeeAllocationRequestResponse[]>(`${this.apiUrl}/requests`);
    }

    getRequestDetails(requestId: number): Observable<EmployeeAllocationRequestResponse> {
        return this.http.get<EmployeeAllocationRequestResponse>(`${this.apiUrl}/requests/${requestId}`);
    }

    getSkills(): Observable<EmployeeSkillResponse[]> {
        return this.http.get<EmployeeSkillResponse[]>(`${this.apiUrl}/skills`);
    }

    getAbsences(): Observable<AbsenseResponse[]> {
        return this.http.get<AbsenseResponse[]>(`${this.apiUrl}/absences`);
    }
}
