import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatCardComponent } from '../stat-card/stat-card';
import { RevenueChartComponent } from '../revenue-chart/revenue-chart';
import { BookingTableComponent } from '../booking-table/booking-table';
import { StatCard } from '@core/models/event.model';

@Component({
  selector: 'app-dashboard-page',
  imports: [CommonModule, StatCardComponent, RevenueChartComponent, BookingTableComponent],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardPage {
  stats: StatCard[] = [
    { icon: 'bi-wallet2', label: 'Total Revenue', value: '$284,590', trend: '+12.4%', trendPositive: true },
    { icon: 'bi-ticket-detailed', label: 'Total Bookings', value: '12,842', trend: '+8.1%', trendPositive: true },
    { icon: 'bi-calendar-event', label: 'Upcoming Concerts', value: '48', trend: '', trendPositive: true, badge: 'ACTIVE' },
    { icon: 'bi-graph-up-arrow', label: 'Conversion Rate', value: '3.8%', trend: '', trendPositive: true },
  ];
}
