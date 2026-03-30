import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  icon: string;
  label: string;
  route: string;
  section: 'core' | 'management';
}

@Component({
  selector: 'app-dashboard-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './dashboard-layout.html',
  styleUrl: './dashboard-layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardLayout {
  sidebarOpen = signal(true);

  coreNav: NavItem[] = [
    { icon: 'bi-grid-1x2-fill', label: 'Dashboard', route: '/dashboard', section: 'core' },
    { icon: 'bi-music-note-beamed', label: 'Concerts', route: '/dashboard/concerts', section: 'core' },
    { icon: 'bi-ticket-perforated', label: 'Bookings', route: '/dashboard/bookings', section: 'core' },
    { icon: 'bi-bar-chart-line', label: 'Analytics', route: '/dashboard/analytics', section: 'core' },
  ];

  managementNav: NavItem[] = [
    { icon: 'bi-people', label: 'Customers', route: '/dashboard/customers', section: 'management' },
    { icon: 'bi-currency-dollar', label: 'Revenue', route: '/dashboard/revenue', section: 'management' },
    { icon: 'bi-gear', label: 'Settings', route: '/dashboard/settings', section: 'management' },
  ];

  toggleSidebar() {
    this.sidebarOpen.update(v => !v);
  }
}
