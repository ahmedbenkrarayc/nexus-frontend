import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';
import { DashboardStatistics } from '../../shared/models/statistics/statistics.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class StatisticsService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.coreApiUrl}/statistics`;

  private statsCache$: Observable<DashboardStatistics> | null = null;

  getStatistics(): Observable<DashboardStatistics> {
    if (!this.statsCache$) {
      this.statsCache$ = this.http.get<DashboardStatistics>(this.apiUrl).pipe(
        shareReplay({ bufferSize: 1, refCount: false })
      );
    }
    return this.statsCache$;
  }

  /** Call this to force a fresh fetch on next getStatistics() call */
  invalidateCache(): void {
    this.statsCache$ = null;
  }
}
