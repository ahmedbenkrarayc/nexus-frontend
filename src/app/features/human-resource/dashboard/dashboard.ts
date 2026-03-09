import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgApexchartsModule } from 'ng-apexcharts';
import { StatisticsService } from '../../../core/services/statistics.service';
import { HrStats, DashboardStatistics, SkillCount } from '../../../shared/models/statistics/statistics.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NgApexchartsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard implements OnInit {
  private readonly statisticsService = inject(StatisticsService);
  hrStats: HrStats | null = null;
  loading = true;

  // Chart Options
  public campusChartOptions: any;
  public skillsChartOptions: any;

  ngOnInit(): void {
    this.statisticsService.getStatistics().subscribe({
      next: (stats: DashboardStatistics) => {
        this.hrStats = stats.hrStats;
        if (this.hrStats) {
          this.initCharts();
        }
        this.loading = false;
      },
      error: () => (this.loading = false)
    });
  }

  private initCharts(): void {
    if (!this.hrStats) return;

    // Campus Distribution Chart
    const campusLabels = Object.keys(this.hrStats.employeesPerCampus);
    const campusData = Object.values(this.hrStats.employeesPerCampus);

    this.campusChartOptions = {
      series: campusData,
      chart: {
        type: 'donut',
        height: 350,
      },
      labels: campusLabels,
      colors: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'],
      plotOptions: {
        pie: {
          donut: {
            size: '70%',
          }
        }
      },
      legend: {
        position: 'bottom'
      }
    };

    // Top Skills Chart
    const skillLabels = this.hrStats.topSkills.map((s: SkillCount) => s.name);
    const skillData = this.hrStats.topSkills.map((s: SkillCount) => s.count);

    this.skillsChartOptions = {
      series: [{
        name: 'Employees',
        data: skillData
      }],
      chart: {
        type: 'bar',
        height: 350,
        toolbar: { show: false }
      },
      plotOptions: {
        bar: {
          borderRadius: 4,
          horizontal: true,
        }
      },
      dataLabels: { enabled: false },
      xaxis: {
        categories: skillLabels,
      },
      colors: ['#6366F1']
    };
  }
}
