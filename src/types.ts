export type Role = "Viewer" | "Analyst" | "Admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: "active" | "inactive";
  createdAt: string;
}

export interface FinanceRecord {
  id: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  date: string;
  notes?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface DatabaseShape {
  users: User[];
  records: FinanceRecord[];
}
