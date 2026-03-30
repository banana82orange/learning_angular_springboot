import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, HostBinding, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Seat } from '../../../core/models/event.model';

@Component({
  selector: 'app-seat',
  imports: [CommonModule],
  template: `
    <div class="seat-inner"></div>
    <!-- Optional: Tooltip could go here -->
  `,
  styleUrl: './seat.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SeatComponent {
  @Input({ required: true }) seat!: Seat;
  @Output() seatClick = new EventEmitter<void>();

  @HostBinding('class') get statusClass() {
    return `status-${this.seat.status}`;
  }

  @HostBinding('title') get tooltip() {
    return `${this.seat.id} - $${this.seat.price} (${this.seat.status})`;
  }

  @HostListener('click')
  onClick() {
    this.seatClick.emit();
  }
}
