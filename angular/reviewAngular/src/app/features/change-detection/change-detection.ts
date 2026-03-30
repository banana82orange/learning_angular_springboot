import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-change-detection',
  imports: [MatCardModule],
  templateUrl: './change-detection.html',
  styleUrl: './change-detection.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChangeDetection {
  count = 0;
  status = 'Waiting...';
  countingWithButton = 0;
  intervalId: any;
  constructor(private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.intervalId = setInterval(() => {
      this.count++;
      this.status = 'Updated at ' + new Date().toLocaleTimeString();
      console.log('ค่าเปลี่ยนเป็น:', this.count);
      this.cdr.markForCheck();
    }, 2000);
  }
  increment() {
    this.countingWithButton++;
    this.cdr.markForCheck();
  }
  manualCheck() {
    this.cdr.markForCheck();
  }
  ngOnDestroy() {
    clearInterval(this.intervalId);
  }
}
