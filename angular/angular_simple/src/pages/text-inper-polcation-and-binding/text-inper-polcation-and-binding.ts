import { Component, signal, computed } from '@angular/core';

@Component({
  selector: 'app-text-inper-polcation-and-binding',
  imports: [],
  templateUrl: './text-inper-polcation-and-binding.html',
  styleUrl: './text-inper-polcation-and-binding.css',
})
export class TextInperPolcationAndBinding {
  title = 'Points Tracker';
  count = signal(0);
  history = signal<number[]>([]);

  statusColor = computed(() => this.count() > 5 ? 'green' : 'black');

  increment() {
    this.count.update(v => v + 1);
    this.history.update(h => [...h, this.count()]);
  }

  reset() {
    this.count.set(0);
    this.history.set([]);
  }

}
