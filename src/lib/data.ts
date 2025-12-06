export type Bill = {
  id: string;
  userId: string;
  invoiceNumber: string;
  date: string;
  dueDate: string;
  usage: number; // in cubic meters
  amount: number;
  status: "Paid" | "Due" | "Overdue";
};

export const billingHistory: Bill[] = [
  {
    id: "1",
    userId: "1",
    invoiceNumber: "INV-2024001",
    date: "2024-07-01",
    dueDate: "2024-07-15",
    usage: 25,
    amount: 75.5,
    status: "Due",
  },
  {
    id: "2",
    userId: "2",
    invoiceNumber: "INV-2024002",
    date: "2024-06-01",
    dueDate: "2024-06-15",
    usage: 22,
    amount: 68.2,
    status: "Paid",
  },
  {
    id: "3",
    userId: "1",
    invoiceNumber: "INV-2024003",
    date: "2024-05-01",
    dueDate: "2024-05-15",
    usage: 30,
    amount: 90.0,
    status: "Paid",
  },
  {
    id: "4",
    userId: "4",
    invoiceNumber: "INV-2024004",
    date: "2024-04-01",
    dueDate: "2024-04-15",
    usage: 18,
    amount: 55.8,
    status: "Paid",
  },
    {
    id: "5",
    userId: "1",
    invoiceNumber: "INV-2024005",
    date: "2024-03-01",
    dueDate: "2024-03-15",
    usage: 28,
    amount: 86.8,
    status: "Paid",
  },
];

export const usageData = [
  { month: "Jan", usage: 20 },
  { month: "Feb", usage: 24 },
  { month: "Mar", usage: 28 },
  { month: "Apr", usage: 18 },
  { month: "May", usage: 30 },
  { month: "Jun", usage: 22 },
  { month: "Jul", usage: 25 },
];

export type User = {
    id?: string;
    name: string;
    email: string;
    address: string;
    status: "Active" | "Inactive";
    joinDate: string;
    password?: string;
}

export const users: User[] = [
    { id: '1', name: 'John Doe', email: 'john@example.com', address: '123 Water St, Oceantown', status: 'Active', joinDate: '2023-01-15', password: 'password123' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', address: '456 Flow Ave, River City', status: 'Active', joinDate: '2023-02-20', password: 'password123' },
    { id: '3', name: 'Peter Jones', email: 'peter@example.com', address: '789 Spring Rd, Lakepoint', status: 'Inactive', joinDate: '2023-03-10', password: 'password123' },
    { id: '4', name: 'Mary Johnson', email: 'mary@example.com', address: '101 Brook Ln, Streamville', status: 'Active', joinDate: '2023-04-05', password: 'password123' },
]

export const currentBillingRates = {
    ratePerCubicMeter: 3.1,
    serviceCharge: 5.0
}

export type IotReading = {
  id: string;
  userId: string;
  timestamp: string;
  reading: number; // in cubic meters
  deviceId: string;
};

export const iotReadings: IotReading[] = [
  { id: '1', userId: '1', deviceId: 'device-001', timestamp: '2024-07-20T10:00:00Z', reading: 151.9 },
  { id: '2', userId: '1', deviceId: 'device-001', timestamp: '2024-07-20T11:00:00Z', reading: 152.6 },
  { id: '3', userId: '2', deviceId: 'device-002', timestamp: '2024-07-20T12:00:00Z', reading: 153.1 },
  { id: '4', userId: '1', deviceId: 'device-001', timestamp: '2024-07-20T13:00:00Z', reading: 153.8 },
  { id: '5', userId: '3', deviceId: 'device-003', timestamp: '2024-07-20T14:00:00Z', reading: 154.5 },
  { id: '6', userId: '1', deviceId: 'device-001', timestamp: '2024-07-20T15:00:00Z', reading: 155.2 },
];
