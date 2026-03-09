export interface SkillCount {
  name: string;
  count: number;
}

export interface AdminStats {
  totalEmployees: number;
  totalProjects: number;
  totalCampuses: number;
  totalUnits: number;
  totalSkillsCount: number;
  projectsByStatus: { [key: string]: number };
}

export interface HrStats {
  totalEmployees: number;
  activeAbsences: number;
  recentHiresCount: number;
  employeesPerCampus: { [key: string]: number };
  absencesByType: { [key: string]: number };
  topSkills: SkillCount[];
}

export interface EmployeeStats {
  activeProjects: number;
  skillCount: number;
  totalAbsenceDays: number;
  pendingRequests: number;
  upcomingAbsencesCount: number;
  myProjectsByStatus: { [key: string]: number };
}

export interface ProjectManagerStats {
  myActiveProjects: number;
  pendingAllocationRequests: number;
  totalResources: number;
  uniqueResourceCount: number;
  myProjectsByStatus: { [key: string]: number };
}

export interface ResourceManagerStats {
  managedEmployees: number;
  activeRequests: number;
  utilizationRate: number;
  benchCount: number;
  topTeamSkills: SkillCount[];
}

export interface DashboardStatistics {
  adminStats: AdminStats | null;
  hrStats: HrStats | null;
  employeeStats: EmployeeStats | null;
  pmStats: ProjectManagerStats | null;
  rmStats: ResourceManagerStats | null;
}
