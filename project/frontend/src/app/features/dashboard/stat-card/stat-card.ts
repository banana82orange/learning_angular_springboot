import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatCard } from '../../../core/models/event.model';

@Component({
  selector: 'app-stat-card',
  imports: [CommonModule],
  template: `
    <div class="stat-card">
      <div class="stat-header">
        <div class="icon-wrap">
          <i class="bi {{ stat.icon }}"></i>
        </div>
        @if (stat.badge) {
          <span class="stat-badge">{{ stat.badge }}</span>
        }
        @if (stat.trend) {
          <div class="trend" [class.positive]="stat.trendPositive" [class.negative]="!stat.trendPositive">
            <i class="bi" [class.bi-graph-up-arrow]="stat.trendPositive" [class.bi-graph-down-arrow]="!stat.trendPositive"></i>
            {{ stat.trend }}
            <span class="trend-sub">VS LAST MONTH</span>
          </div>
        }
      </div>
      <div class="stat-body">
        <p class="stat-label">{{ stat.label }}</p>
        <h3 class="stat-value">{{ stat.value }}</h3>
      </div>
    </div>
  `,
  styleUrl: './stat-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StatCardComponent {
  @Input({ required: true }) stat!: StatCard;
}
