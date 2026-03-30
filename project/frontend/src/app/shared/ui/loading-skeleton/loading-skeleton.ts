import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-skeleton',
  imports: [CommonModule],
  template: `
    <div class="skeleton-grid" [style.--cols]="cols">
      @for (item of items; track $index) {
        <div class="skeleton-card">
          <div class="skeleton img-skeleton"></div>
          <div class="skeleton-body">
            <div class="skeleton line long"></div>
            <div class="skeleton line medium"></div>
            <div class="skeleton line short"></div>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .skeleton-grid {
      display: grid;
      grid-template-columns: repeat(var(--cols, 4), 1fr);
      gap: 20px;
    }
    .skeleton-card {
      border-radius: 18px;
      overflow: hidden;
      background: var(--bg-card);
      border: 1px solid var(--border-color);
    }
    .img-skeleton {
      height: 180px;
      width: 100%;
      background: linear-gradient(90deg, var(--bg-tertiary) 25%, var(--bg-card-hover) 50%, var(--bg-tertiary) 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
    }
    .skeleton-body { padding: 14px; display: flex; flex-direction: column; gap: 8px; }
    .line {
      height: 12px;
      border-radius: 6px;
      background: linear-gradient(90deg, var(--bg-tertiary) 25%, var(--bg-card-hover) 50%, var(--bg-tertiary) 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
    }
    .long { width: 90%; }
    .medium { width: 65%; }
    .short { width: 45%; }
    @keyframes shimmer {
      0% { background-position: -200% 0; }
      100% { background-position: 200% 0; }
    }
    @media (max-width: 768px) {
      .skeleton-grid { grid-template-columns: repeat(2, 1fr); }
    }
    @media (max-width: 480px) {
      .skeleton-grid { grid-template-columns: 1fr; }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoadingSkeletonComponent {
  @Input() count = 4;
  @Input() cols = 4;
  get items() { return Array(this.count).fill(0); }
}
