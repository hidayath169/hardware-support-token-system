
export enum Role {
  USER = 'user',
  TECHNICIAN = 'technician',
  ADMIN = 'admin',
}

export enum Priority {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High',
}

export enum Status {
  PENDING = 'Pending',
  IN_PROGRESS = 'In Progress',
  RESOLVED = 'Resolved',
  CLOSED = 'Closed',
}

export enum Department {
  IT = 'IT',
  MARKETING = 'Marketing',
  SALES = 'Sales',
  ACCOUNTS = 'Accounts',
  ENGINEERING = 'Engineering',
  NETWORK_OPS = 'Network Ops',
  HR = 'HR',
}

export interface Hardware {
  id: string; // internal id, e.g. 'hw-1'
  deviceId: string; // user-facing id, e.g. 'IT-LT-001'
  deviceName: string; // e.g. 'Dell XPS 15'
  deviceType: string;
  department: Department;
  assignedUserId: string; // maps to User.id
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface Log {
  id: string;
  technicianNote: string;
  timestamp: string;
  updatedBy: string;
}

export interface Token {
  id: string;
  tokenId: string;
  issueTitle: string;
  deviceType: string;
  hardwareDeviceId?: string; // e.g. 'IT-LT-001'
  description: string;
  priority: Priority;
  status: Status;
  createdAt: string;
  updatedAt: string;
  userId: string;
  userName: string;
  department: Department;
  assignedTo?: string; // Technician's user ID
  assignedTechnicianName?: string;
  logs: Log[];
  aiSuggestedFix?: string;
  aiCheckpoints?: string[];
}