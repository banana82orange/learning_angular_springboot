import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Event } from '@core/models/event.model';

@Component({
  selector: 'app-event-card',
  imports: [RouterLink, CommonModule],
  templateUrl: './event-card.html',
  styleUrl: './event-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventCardComponent {
  @Input({ required: true }) event!: Event;

  favorited = false;

  toggleFavorite(e: MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    this.favorited = !this.favorited;
  }
}
