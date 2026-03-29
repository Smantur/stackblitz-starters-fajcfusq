
export interface DashboardStats {
    totalUsers: number;
    activeUsers: number;
    revenue: number;
    pendingTasks: number;
  }
  
  export interface Activity {
    id: number;
    title: string;
    status: 'Completed' | 'Pending' | 'In Progress';
    date: string;
  }
  