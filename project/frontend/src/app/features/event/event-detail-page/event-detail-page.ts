import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeatMapComponent } from '../seat-map/seat-map';
import { OrderSummaryComponent } from '../order-summary/order-summary';
import { VenueInfoComponent } from '../venue-info/venue-info';
import { Event, Seat } from '@core/models/event.model';

@Component({
  selector: 'app-event-detail-page',
  imports: [CommonModule, SeatMapComponent, OrderSummaryComponent, VenueInfoComponent],
  templateUrl: './event-detail-page.html',
  styleUrl: './event-detail-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventDetailPage {
  event: Event = {
    id: '1', title: 'Neon Pulse 2024', artist: 'Neon Pulse', genre: 'Electronic',
    date: 'October 24, 2024', time: '20:00', venue: 'Cyber Arena', city: 'Neo City',
    price: 89, image: '', tags: ['Electronic', 'Live Event']
  };

  selectedSeats = signal<Seat[]>([]);
  maxSeats = 6;

  totalPrice = computed(() => {
    return this.selectedSeats().reduce((sum, seat) => sum + seat.price, 0);
  });

  constructor(private location: Location) { }

  goBack() { this.location.back(); }

  onSelectionChange(seats: Seat[]) {
    this.selectedSeats.set(seats);
  }
}
