import { Component } from '@angular/core';
import { AppLayoutComponent } from '../../../shared/layout/app-layout/app-layout';

@Component({
  selector: 'app-employee-layout',
  imports: [AppLayoutComponent],
  templateUrl: './employee-layout.html',
  styleUrls: ['./employee-layout.css'],
})
export class EmployeeLayout {
  navItems = [
    {
      icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
      name: "Employee Dashboards",
      subItems: [
        { name: "Overview", path: "/employee" },
        { name: "Profile", path: "/employee/profile" }
      ]
    },
    {
      icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
      name: "My Self-Service",
      subItems: [
        { name: "My Projects", path: "/employee/projects" },
        { name: "My Requests", path: "/employee/requests" }
      ]
    },
    {
      icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20v-6M6 20V10M18 20V4"/></svg>`,
      name: "Status & Skills",
      subItems: [
        { name: "My Skills", path: "/employee/skills" },
        { name: "My Absences", path: "/employee/absences" }
      ]
    }
  ];
}
