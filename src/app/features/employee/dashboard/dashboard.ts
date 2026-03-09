import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StatisticsService } from '../../../core/services/statistics.service';
import { EmployeeStats, DashboardStatistics } from '../../../shared/models/statistics/statistics.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard implements OnInit {
  private readonly statisticsService = inject(StatisticsService);
  employeeStats: EmployeeStats | null = null;
  loading = true;

  ngOnInit(): void {
    this.statisticsService.getStatistics().subscribe({
      next: (stats: DashboardStatistics) => {
        this.employeeStats = stats.employeeStats;
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }
}
