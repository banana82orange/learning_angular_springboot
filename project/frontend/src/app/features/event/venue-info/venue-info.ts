import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-venue-info',
  imports: [CommonModule],
  template: `
    <div class="venue-card mb-4">
      <div class="venue-header">
        <i class="bi bi-map-fill"></i>
        <span>Venue Information</span>
      </div>
      <div class="venue-content">
        <div class="venue-details">
          <h4>{{ venueName }}</h4>
          <p>{{ city }} &bull; {{ sector }}</p>
        </div>
        <div class="venue-map-placeholder">
          <i class="bi bi-geo-alt icon-marker"></i>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .venue-card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-lg);
      overflow: hidden;
    }
    .venue-header {
      padding: 14px 20px;
      display: flex;
      align-items: center;
      gap: 10px;
      background: rgba(255, 255, 255, 0.02);
      border-bottom: 1px solid var(--border-color);
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--accent-secondary);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .venue-content {
      padding: 20px;
    }
    .venue-details {
      margin-bottom: 16px;
      h4 { font-size: 1rem; color: var(--text-primary); margin: 0 0 4px; font-weight: 700; }
      p { font-size: 0.8rem; color: var(--text-secondary); margin: 0; }
    }
    .venue-map-placeholder {
      height: 120px;
      background: linear-gradient(135deg, rgba(0, 212, 232, 0.1), rgba(180, 79, 232, 0.1));
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: var(--radius-md);
      display: flex;
      align-items: center;
      justify-content: center;
      
      .icon-marker {
        font-size: 32px;
        color: var(--accent-secondary);
        opacity: 0.6;
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VenueInfoComponent {
  @Input() venueName = '';
  @Input() city = '';
  @Input() sector = '';
}
