import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatisticsService } from '../../../core/services/statistics.service';
import { ResourceManagerStats, DashboardStatistics } from '../../../shared/models/statistics/statistics.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard implements OnInit {
  private readonly statisticsService = inject(StatisticsService);
  rmStats: ResourceManagerStats | null = null;
  loading = true;

  ngOnInit(): void {
    this.statisticsService.getStatistics().subscribe({
      next: (stats: DashboardStatistics) => {
        this.rmStats = stats.rmStats;
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }
}
