export interface Absence {
  id: number;
  employeeId: number;
  employeeName: string;
  type: string;
  start: string;
  end: string;
  approved: boolean;
  comment?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface AbsencePageResponse {
  content: Absence[];
  totalElements: number;
  totalPages: number;
  page: number;
  size: number;
  first: boolean;
  last: boolean;
}

export interface CreateAbsenceRequest {
  employeeId: number;
  type: string;
  start: string;
  end: string;
  comment?: string;
}

export interface UpdateAbsenceRequest {
  type: string;
  start: string;
  end: string;
  approved: boolean;
  comment?: string;
}
