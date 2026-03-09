import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  ResourceManagerEmployeeListItem,
  ResourceManagerEmployeeDetails,
  ResourceManagerEmployeeEngagement,
  ResourceManagerEmployeeAbsence,
  ResourceManagerAllocationRequestListItem,
  ResourceManagerAllocationRequestDetails,
  ReviewAllocationRequestDecision
} from '../../shared/models/resource-manager.model';

@Injectable({
  providedIn: 'root'
})
export class ResourceManagerService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.coreApiUrl}/staffing/resource-manager`;

  listManagedEmployees(): Observable<ResourceManagerEmployeeListItem[]> {
    return this.http.get<ResourceManagerEmployeeListItem[]>(`${this.apiUrl}/employees`);
  }

  getManagedEmployeeDetails(employeeId: number): Observable<ResourceManagerEmployeeDetails> {
    return this.http.get<ResourceManagerEmployeeDetails>(`${this.apiUrl}/employees/${employeeId}`);
  }

  listEmployeeEngagements(employeeId: number): Observable<ResourceManagerEmployeeEngagement[]> {
    return this.http.get<ResourceManagerEmployeeEngagement[]>(`${this.apiUrl}/employees/${employeeId}/engagements`);
  }

  listEmployeeAbsences(employeeId: number): Observable<ResourceManagerEmployeeAbsence[]> {
    return this.http.get<ResourceManagerEmployeeAbsence[]>(`${this.apiUrl}/employees/${employeeId}/absences`);
  }

  listPendingAllocationRequests(): Observable<ResourceManagerAllocationRequestListItem[]> {
    return this.http.get<ResourceManagerAllocationRequestListItem[]>(`${this.apiUrl}/allocation-requests/pending`);
  }

  getAllocationRequestDetails(requestId: number): Observable<ResourceManagerAllocationRequestDetails> {
    return this.http.get<ResourceManagerAllocationRequestDetails>(`${this.apiUrl}/allocation-requests/${requestId}`);
  }

  approveRequest(requestId: number, decision?: ReviewAllocationRequestDecision): Observable<ResourceManagerAllocationRequestDetails> {
    return this.http.post<ResourceManagerAllocationRequestDetails>(`${this.apiUrl}/allocation-requests/${requestId}/approve`, decision || {});
  }

  rejectRequest(requestId: number, decision?: ReviewAllocationRequestDecision): Observable<ResourceManagerAllocationRequestDetails> {
    return this.http.post<ResourceManagerAllocationRequestDetails>(`${this.apiUrl}/allocation-requests/${requestId}/reject`, decision || {});
  }
}
