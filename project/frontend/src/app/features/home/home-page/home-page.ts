import { Component, ChangeDetectionStrategy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EventCardComponent } from '@shared/ui/event-card/event-card';
import { GenreFilterComponent } from '@shared/ui/genre-filter/genre-filter';
import { LoadingSkeletonComponent } from '@shared/ui/loading-skeleton/loading-skeleton';
// import { FooterComponent } from '../../../shared/components/footer/footer';
import { FooterComponent } from '@shared/components/footer/footer';
import { HeroBannerComponent } from '../hero-banner/hero-banner';
import { NewsletterSectionComponent } from '../newsletter-section/newsletter-section';
import { Event } from '@core/models/event.model';

@Component({
  selector: 'app-home-page',
  imports: [
    CommonModule, RouterLink,
    EventCardComponent, GenreFilterComponent,
    LoadingSkeletonComponent, FooterComponent,
    HeroBannerComponent, NewsletterSectionComponent,
  ],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  isLoading = signal(false);
  selectedGenre = signal('All Events');
  genres = ['All Events', 'Techno', 'House', 'Drum & Bass', 'Trance', 'Ambient'];

  allEvents: Event[] = [
    { id: '1', title: 'Midnight Pulse', artist: 'Echo Chamber', genre: 'Techno', date: 'Nov 12, 2024', time: '21:00', venue: 'The Warehouse, Block B', city: 'Neo City', price: 45, image: '', tags: ['Techno'] },
    { id: '2', title: 'Solar Flares', artist: 'The Glitch Mob', genre: 'House', date: 'Dec 03, 2024', time: '20:30', venue: 'Zenith Hall, East Wing', city: 'Neo City', price: 62, image: '', tags: ['House'] },
    { id: '3', title: 'Beyond The Horizon', artist: 'Odessa', genre: 'Trance', date: 'Jan 15, 2025', time: '22:00', venue: 'Oracle Arena', city: 'Downtown', price: 128, image: '', featured: true, tags: ['Trance'] },
    { id: '4', title: 'Digital Echoes', artist: 'Virtual Seti', genre: 'Ambient', date: 'Feb 02, 2025', time: '22:00', venue: 'Cyber Dome', city: 'Neo City', price: 55, image: '', tags: ['Ambient'] },
    { id: '5', title: 'Neon Pulse 2024', artist: 'Neon Pulse', genre: 'Techno', date: 'Oct 24, 2024', time: '20:00', venue: 'Cyber Arena', city: 'Neo City', price: 89, image: '', featured: true, tags: ['Electronic'] },
    { id: '6', title: 'Dark Matter', artist: 'Phase IX', genre: 'Drum & Bass', date: 'Mar 10, 2025', time: '21:30', venue: 'The Vault', city: 'Downtown', price: 38, image: '', tags: ['Drum & Bass'] },
    { id: '7', title: 'Neon Vortex 2024', artist: 'Headliner', genre: 'Techno', date: 'Oct 24-26, 2024', time: '20:00', venue: 'Cyber Arena', city: 'Downtown', price: 89, image: '', featured: true, tags: ['Techno'] },
    { id: '8', title: 'Crystal Waves', artist: 'Sable Shore', genre: 'Ambient', date: 'Apr 05, 2025', time: '19:00', venue: 'Crystal Pavilion', city: 'Neo City', price: 72, image: '', tags: ['Ambient'] },
  ];

  featuredEvent = computed(() => this.allEvents.find(e => e.featured) ?? this.allEvents[0]);

  filteredEvents = computed(() => {
    const g = this.selectedGenre();
    return g === 'All Events'
      ? this.allEvents.slice(0, 8)
      : this.allEvents.filter(e => e.genre === g || e.tags?.includes(g)).slice(0, 8);
  });

  onGenreChange(genre: string) {
    this.selectedGenre.set(genre);
  }

  trackByEventId(_: number, e: Event) { return e.id; }
}
