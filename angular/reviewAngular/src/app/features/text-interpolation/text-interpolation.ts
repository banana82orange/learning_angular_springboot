import { Component, computed, effect, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-text-interpolation',
  imports: [MatButtonModule],
  templateUrl: './text-interpolation.html',
  styleUrl: './text-interpolation.css',
})
export class TextInterpolation {
  title: string = 'text interpolation';
  age: number = 25;
  isStudent: boolean = true;
  message: string = '';
  message2 = signal<string>('Hello from TextInterpolation');
  coutner = signal<number>(0);
  effect = effect(() => {
    console.log('effect :' + String(this.coutner()));
  });
  computedMessage = computed(() => {
    return 'computedMessage :' + String(this.coutner());
  });
  getGreeting(): void {
    this.title = 'text interpolation 2';
    this.message = 'Hello from TextInterpolation';
    this.message2.set('Hello from TextInterpolation 2 :' + String(this.coutner()));
    this.coutner.set(this.coutner() + 1);
  }

  changeColor(): String {
    return this.coutner() > 5 ? 'red' : 'green';
  }

}
