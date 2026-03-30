import { Component, Input, ChangeDetectionStrategy, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Seat } from '../../../core/models/event.model';

@Component({
  selector: 'app-order-summary',
  imports: [CommonModule],
  templateUrl: './order-summary.html',
  styleUrl: './order-summary.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderSummaryComponent {
  @Input({ required: true }) selectedSeats: Seat[] = [];
  @Input({ required: true }) totalPrice = 0;

  processingFee = computed(() => {
    return this.selectedSeats.length > 0 ? this.totalPrice * 0.05 : 0; // 5% fee
  });

  get finalTotal() {
    return this.totalPrice + this.processingFee();
  }

  get seatsSummary() {
    if (!this.selectedSeats.length) return 'No seats selected';
    const first = this.selectedSeats[0];
    const section = first.section;
    const items = this.selectedSeats.map(s => `${s.row}-${s.col}`).join(', ');
    return `${section}, Row/Seats ${items}`;
  }
}
