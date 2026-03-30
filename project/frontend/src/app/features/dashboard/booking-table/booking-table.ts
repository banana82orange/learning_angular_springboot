import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-booking-table',
  imports: [CommonModule],
  templateUrl: './booking-table.html',
  styleUrl: './booking-table.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookingTableComponent {
  bookings = [
    { id: '#BK-8472', user: 'Alex Morgan', avatar: 'AM', event: 'Neon Pulse 2024', date: 'Oct 12, 14:30', qty: 2, amount: 178, status: 'Completed' },
    { id: '#BK-8473', user: 'Sarah Chen', avatar: 'SC', event: 'Midnight Pulse', date: 'Oct 12, 14:45', qty: 4, amount: 180, status: 'Processing' },
    { id: '#BK-8474', user: 'Marcus Thorne', avatar: 'MT', event: 'Solar Flares', date: 'Oct 12, 15:10', qty: 1, amount: 62, status: 'Completed' },
    { id: '#BK-8475', user: 'Elena Rostova', avatar: 'ER', event: 'Neon Pulse 2024', date: 'Oct 12, 15:22', qty: 6, amount: 534, status: 'Failed' },
    { id: '#BK-8476', user: 'David Kim', avatar: 'DK', event: 'Beyond Horizon', date: 'Oct 12, 16:05', qty: 2, amount: 256, status: 'Completed' },
  ];
}
