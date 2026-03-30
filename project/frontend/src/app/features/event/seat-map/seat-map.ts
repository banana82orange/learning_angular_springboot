import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy, computed, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SeatComponent } from '../seat/seat';
import { Seat, SeatStatus } from '../../../core/models/event.model';

@Component({
  selector: 'app-seat-map',
  imports: [CommonModule, SeatComponent],
  templateUrl: './seat-map.html',
  styleUrl: './seat-map.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SeatMapComponent implements OnInit {
  @Input() maxSelectable = 6;
  @Output() selectionChange = new EventEmitter<Seat[]>();

  rows = 8;
  cols = 14;
  
  seats = signal<Seat[]>([]);
  selectedSeats = computed(() => this.seats().filter(s => s.status === 'selected'));

  ngOnInit() {
    this.generateMockSeats();
  }

  generateMockSeats() {
    const newSeats: Seat[] = [];
    const prices = [120, 100, 89, 89, 75, 75, 55, 55]; // Price by row

    for (let r = 1; r <= this.rows; r++) {
      for (let c = 1; c <= this.cols; c++) {
        // Create an aisle in the middle (cols 7 and 8 are slightly separated via CSS)
        // Mock some reserved and sold states
        let status: SeatStatus = 'available';
        const rand = Math.random();
        if (r < 3 && rand > 0.6) status = 'sold';
        else if (rand > 0.85) status = 'reserved';
        
        newSeats.push({
          id: `R${r}C${c}`,
          row: r,
          col: c,
          status,
          price: prices[r - 1],
          section: `Sector ${r < 4 ? 'VIP' : 'GA'}`
        });
      }
    }
    this.seats.set(newSeats);
  }

  toggleSeat(seatToToggle: Seat) {
    if (seatToToggle.status === 'sold' || seatToToggle.status === 'reserved') return;

    this.seats.update(currentSeats => {
      const isCurrentlySelected = seatToToggle.status === 'selected';
      const currentlySelectedCount = currentSeats.filter(s => s.status === 'selected').length;

      // Check max limit
      if (!isCurrentlySelected && currentlySelectedCount >= this.maxSelectable) {
        // Optional: emit an outside event or toast here
        return currentSeats;
      }

      return currentSeats.map(s => {
        if (s.id === seatToToggle.id) {
          return { ...s, status: isCurrentlySelected ? 'available' : 'selected' };
        }
        return s;
      });
    });

    this.selectionChange.emit(this.selectedSeats());
  }

  trackById(_: number, seat: Seat) { return seat.id; }
}
