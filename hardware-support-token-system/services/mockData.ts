import { User, Token, Role, Priority, Status, Hardware, Department } from '../types';

// 🧍‍♂️ USERS TABLE
export const MOCK_USERS: User[] = [
  { id: 'admin-1', name: 'Admin User', email: 'admin@smarthdesk.com', role: Role.ADMIN },
  { id: 'user-1', name: 'Ramesh Kumar', email: 'ramesh@company.com', role: Role.USER },
  { id: 'user-2', name: 'Sneha Patel', email: 'sneha@company.com', role: Role.USER },
  { id: 'tech-1', name: 'Akhil Raj', email: 'akhil@company.com', role: Role.TECHNICIAN },
  { id: 'tech-2', name: 'Divya Sharma', email: 'divya@company.com', role: Role.TECHNICIAN },
];

// 🖥️ HARDWARE TABLE
export const MOCK_HARDWARE: Hardware[] = [
  { id: 'hw-1', deviceId: 'IT-PC-001', deviceName: 'Dell Optiplex 3080', deviceType: 'Desktop Computer', department: Department.IT, assignedUserId: 'user-1' },
  { id: 'hw-2', deviceId: 'ACC-PRN-002', deviceName: 'HP LaserJet 1020', deviceType: 'Printer', department: Department.ACCOUNTS, assignedUserId: 'user-2' },
  { id: 'hw-3', deviceId: 'ENG-MON-003', deviceName: 'Lenovo Monitor', deviceType: 'Monitor', department: Department.ENGINEERING, assignedUserId: 'user-2' },
  { id: 'hw-4', deviceId: 'NET-RTR-004', deviceName: 'Cisco Router', deviceType: 'Router', department: Department.NETWORK_OPS, assignedUserId: '' }, // Shared device
  { id: 'hw-5', deviceId: 'HR-LAP-005', deviceName: 'HP Laptop', deviceType: 'Laptop', department: Department.HR, assignedUserId: 'user-1' },
];

// 🎫 TOKENS TABLE with integrated 📑 LOGS TABLE
export const MOCK_TOKENS: Token[] = [
  {
    id: 'token-1',
    tokenId: 'HW-2025-0001',
    issueTitle: 'System not booting',
    deviceType: 'Desktop',
    hardwareDeviceId: 'IT-PC-001',
    description: 'Dell Optiplex fails to start, showing black screen.',
    priority: Priority.HIGH,
    status: Status.RESOLVED,
    createdAt: '2025-09-28T10:00:00Z',
    updatedAt: '2025-09-29T11:00:00Z',
    userId: 'user-1',
    userName: 'Ramesh Kumar',
    department: Department.IT,
    assignedTo: 'tech-1',
    assignedTechnicianName: 'Akhil Raj',
    logs: [
      { id: 'log-1', technicianNote: 'Checked power supply; replaced PSU.', timestamp: '2025-09-28T14:00:00Z', updatedBy: 'Akhil Raj' },
      { id: 'log-2', technicianNote: 'System booted successfully.', timestamp: '2025-09-29T11:00:00Z', updatedBy: 'Akhil Raj' }
    ],
  },
  {
    id: 'token-2',
    tokenId: 'HW-2025-0002',
    issueTitle: 'Printer jam error',
    deviceType: 'Printer',
    hardwareDeviceId: 'ACC-PRN-002',
    description: 'Paper stuck in HP LaserJet; error light blinking.',
    priority: Priority.MEDIUM,
    status: Status.IN_PROGRESS,
    createdAt: '2025-09-29T09:00:00Z',
    updatedAt: '2025-09-30T15:00:00Z',
    userId: 'user-2',
    userName: 'Sneha Patel',
    department: Department.ACCOUNTS,
    assignedTo: 'tech-2',
    assignedTechnicianName: 'Divya Sharma',
    logs: [
        { id: 'log-3', technicianNote: 'Removed paper, still jammed in tray.', timestamp: '2025-09-30T15:00:00Z', updatedBy: 'Divya Sharma' }
    ],
  },
  {
    id: 'token-3',
    tokenId: 'HW-2025-0003',
    issueTitle: 'Network disconnection',
    deviceType: 'Router',
    hardwareDeviceId: 'NET-RTR-004',
    description: 'Wi-Fi disconnects every 10 minutes in Lab 2.',
    priority: Priority.HIGH,
    status: Status.PENDING,
    createdAt: '2025-10-01T11:00:00Z',
    updatedAt: '2025-10-01T12:00:00Z',
    userId: 'user-1',
    userName: 'Ramesh Kumar',
    department: Department.NETWORK_OPS,
    assignedTo: 'tech-1',
    assignedTechnicianName: 'Akhil Raj',
    logs: [
        { id: 'log-4', technicianNote: 'Assigned to Akhil Raj for investigation.', timestamp: '2025-10-01T12:00:00Z', updatedBy: 'Admin User' }
    ],
  },
  {
    id: 'token-4',
    tokenId: 'HW-2025-0004',
    issueTitle: 'Monitor flickering',
    deviceType: 'Monitor',
    hardwareDeviceId: 'ENG-MON-003',
    description: 'Screen flickers after 5 minutes of use.',
    priority: Priority.LOW,
    status: Status.RESOLVED,
    createdAt: '2025-09-25T14:00:00Z',
    updatedAt: '2025-09-26T10:00:00Z',
    userId: 'user-2',
    userName: 'Sneha Patel',
    department: Department.ENGINEERING,
    assignedTo: 'tech-2',
    assignedTechnicianName: 'Divya Sharma',
    logs: [
      { id: 'log-5', technicianNote: 'Adjusted display cable connection.', timestamp: '2025-09-26T10:00:00Z', updatedBy: 'Divya Sharma' }
    ],
  },
  {
    id: 'token-5',
    tokenId: 'HW-2025-0005',
    issueTitle: 'Laptop overheating',
    deviceType: 'Laptop',
    hardwareDeviceId: 'HR-LAP-005',
    description: 'HP laptop gets very hot and shuts down.',
    priority: Priority.HIGH,
    status: Status.IN_PROGRESS,
    createdAt: '2025-10-02T08:00:00Z',
    updatedAt: '2025-10-02T13:00:00Z',
    userId: 'user-1',
    userName: 'Ramesh Kumar',
    department: Department.HR,
    assignedTo: 'tech-1',
    assignedTechnicianName: 'Akhil Raj',
    logs: [
        { id: 'log-6', technicianNote: 'Cleaned fan; needs thermal paste replace.', timestamp: '2025-10-02T13:00:00Z', updatedBy: 'Akhil Raj' }
    ],
  },
];