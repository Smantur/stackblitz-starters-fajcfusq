import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  stats: DashboardStats = {
    totalUsers: 1200,
    activeUsers: 980,
    revenue: 56000,
    pendingTasks: 14,
  };

  activities: Activity[] = [
    {
      id: 1,
      title: 'Client onboarding',
      status: 'Completed',
      date: '2026-03-25',
    },
    {
      id: 2,
      title: 'Release deployment',
      status: 'In Progress',
      date: '2026-03-27',
    },
    {
      id: 3,
      title: 'Bug fixes',
      status: 'Pending',
      date: '2026-03-28',
    },
  ];

  
  get completionCount(): number {
    return this.activities.filter(a => a.status === 'Completed').length;
  }


}
