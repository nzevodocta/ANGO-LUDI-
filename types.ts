
export enum View {
  DASHBOARD = 'DASHBOARD',
  TASKS = 'TASKS',
  WITHDRAW = 'WITHDRAW',
  DEPOSIT = 'DEPOSIT',
  MARKET = 'MARKET',
  TEAM = 'TEAM',
  ADMIN = 'ADMIN',
  CONSULTING = 'CONSULTING',
  LOGIN = 'LOGIN'
}

export interface User {
  phone: string;
  name: string;
  password?: string;
  balance: number;
  vipLevel: number;
  isLoggedIn: boolean;
  isAdmin: boolean;
  isBanned?: boolean; // New: To support banning functionality
  tasksCompleted: number;
  lastTaskDate: string;
  bankInfo?: {
    fullname: string;
    iban: string;
    withdrawPass: string;
  };
}

export interface WithdrawalRequest {
  id: string;
  userPhone: string;
  userName: string;
  amount: number;
  iban: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  date: string;
}

export interface VipPlan {
  level: number;
  name: string;
  price: number;
  dailyEarnings: number;
  tasksPerDay: number;
}
