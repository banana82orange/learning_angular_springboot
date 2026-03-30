import { Component, ChangeDetectionStrategy, ViewChild, ElementRef, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-revenue-chart',
  template: `<div class="chart-wrapper"><canvas #chartCanvas></canvas></div>`,
  styles: [`
    .chart-wrapper {
      position: relative;
      height: 300px;
      width: 100%;
      margin-top: 32px;
    }
    canvas {
      width: 100% !important;
      height: 100% !important;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RevenueChartComponent implements AfterViewInit {
  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;

  ngAfterViewInit() {
    this.createMockChart();
  }

  createMockChart() {
    const ctx = this.chartCanvas.nativeElement.getContext('2d');
    if (!ctx) return;

    // Creating a pure HTML5 Canvas mock chart matching the UI design,
    // since we skipped npm install for chart.js dependencies.
    
    const w = this.chartCanvas.nativeElement.width = this.chartCanvas.nativeElement.offsetWidth;
    const h = this.chartCanvas.nativeElement.height = this.chartCanvas.nativeElement.offsetHeight;
    
    // Data setup
    const months = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE'];
    const values = [50, 65, 55, 95, 68, 85];
    const maxVal = 100;
    
    const barWidth = 40;
    const gap = (w - (barWidth * months.length)) / (months.length + 1);
    
    ctx.clearRect(0, 0, w, h);
    
    // Draw Grid Lines (horizontal)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 1;
    for(let i=1; i<=4; i++) {
        const y = h - 30 - ((h-60) * (i/4));
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
    }

    // Draw Bars
    months.forEach((month, i) => {
      const x = gap + (i * (barWidth + gap));
      const barH = ((values[i] / maxVal) * (h - 80));
      const y = h - 30 - barH;
      
      // Select bar color based on item
      let fillColor = 'rgba(180, 79, 232, 0.4)';
      let isPeak = month === 'APRIL';
      let isCur = month === 'JUNE';
      
      if (isCur) {
        fillColor = 'rgba(0, 212, 232, 0.8)'; // Cyan for current month
      } else if (isPeak) {
        fillColor = 'rgba(180, 79, 232, 0.8)'; // Solid purple for peak
      }
      
      const gradient = ctx.createLinearGradient(x, y, x, h-30);
      gradient.addColorStop(0, fillColor);
      gradient.addColorStop(1, isCur ? 'rgba(0, 212, 232, 0.2)' : 'rgba(180, 79, 232, 0.1)');
      
      ctx.fillStyle = gradient;
      
      // Rounded bar
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barH, [8, 8, 0, 0]);
      ctx.fill();
      
      // Draw peak label
      if (isPeak) {
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.roundRect(x - 10, y - 45, barWidth + 20, 36, 6);
        ctx.fill();
        
        ctx.fillStyle = '#000';
        ctx.font = 'bold 11px Inter';
        ctx.textAlign = 'center';
        ctx.fillText('$192K', x + (barWidth/2), y - 25);
        ctx.font = '8px Inter';
        ctx.fillStyle = '#666';
        ctx.fillText('PEAK MONTH', x + (barWidth/2), y - 14);
      }
      
      // Draw hover glow via css shadow emulation for cyan bar
      if (isCur) {
        ctx.shadowColor = 'rgba(0, 212, 232, 0.5)';
        ctx.shadowBlur = 20;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        
        ctx.fillStyle = 'rgba(0, 212, 232, 0.1)';
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barH, [8, 8, 0, 0]);
        ctx.fill();
        ctx.shadowBlur = 0; // Reset
      }
      
      // Labels
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.font = '600 10px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(month, x + (barWidth/2), h - 10);
    });
  }
}
