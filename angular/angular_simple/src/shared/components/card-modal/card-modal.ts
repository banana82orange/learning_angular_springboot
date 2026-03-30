import { Component, effect, input, computed, output } from '@angular/core';

@Component({
  selector: 'app-card-modal',
  imports: [],
  templateUrl: './card-modal.html',
  styleUrl: './card-modal.css',
})
export class CardModal {
  name = input<string>();
  email = input<string>();
  age = input<number>(0);
  agePlusTen = output<number>();
  agePlusTen1 = computed(() => {
    console.log(this.age());
    this.agePlusTen.emit(this.age() + 10);
    return this.age() + 10;
  });

  constructor() {
    effect(() => {
      this.agePlusTen.emit(this.age() + 10);
    })
  }
}
