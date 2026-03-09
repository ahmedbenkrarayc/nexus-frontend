import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Absence, AbsencePageResponse, CreateAbsenceRequest, UpdateAbsenceRequest } from '../../shared/models/absence.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AbsenceService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.coreApiUrl}/absences`;

  createAbsence(request: CreateAbsenceRequest): Observable<Absence> {
    return this.http.post<Absence>(this.apiUrl, request);
  }

  getAbsenceDetails(absenseId: number): Observable<Absence> {
    return this.http.get<Absence>(`${this.apiUrl}/${absenseId}`);
  }

  updateAbsence(absenseId: number, request: UpdateAbsenceRequest): Observable<Absence> {
    return this.http.put<Absence>(`${this.apiUrl}/${absenseId}`, request);
  }

  deleteAbsence(absenseId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${absenseId}`);
  }

  listAbsencesByEmployee(employeeId: number, page: number = 0, size: number = 20): Observable<AbsencePageResponse> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<AbsencePageResponse>(`${this.apiUrl}/employee/${employeeId}`, { params });
  }

  listAllAbsences(page: number = 0, size: number = 20, search?: string): Observable<AbsencePageResponse> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    if (search) {
      params = params.set('search', search);
    }
    return this.http.get<AbsencePageResponse>(this.apiUrl, { params });
  }
}
