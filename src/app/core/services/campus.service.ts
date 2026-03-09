import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Campus } from '../../shared/models/campus.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CampusService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.coreApiUrl}/organizations/campuses`;

  getAllCampuses(): Observable<Campus[]> {
    return this.http.get<Campus[]>(this.apiUrl);
  }

  getCampusById(id: number): Observable<Campus> {
    return this.http.get<Campus>(`${this.apiUrl}/${id}`);
  }

  createCampus(campus: Partial<Campus>): Observable<Campus> {
    return this.http.post<Campus>(this.apiUrl, campus);
  }

  updateCampus(id: number, campus: Partial<Campus>): Observable<Campus> {
    return this.http.put<Campus>(`${this.apiUrl}/${id}`, campus);
  }

  activateCampus(id: number): Observable<Campus> {
    return this.http.post<Campus>(`${this.apiUrl}/${id}/activate`, {});
  }

  deactivateCampus(id: number): Observable<Campus> {
    return this.http.post<Campus>(`${this.apiUrl}/${id}/deactivate`, {});
  }

  removeCampus(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

