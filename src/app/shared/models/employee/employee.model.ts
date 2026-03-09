export interface Employee {
  id: number;
  fname: string;
  lname: string;
  code: string;
  email: string;
  authUser: number;
  campusId: number;
  createdAt: string;
  updatedAt: string;
  skills?: { name: string; category: string; level: string; lastUpdatedAt: string }[];
}

