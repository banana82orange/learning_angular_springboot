import { Component, model, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-currency-input-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './currency-input-component.html',
  styleUrl: './currency-input-component.css',
})
export class CurrencyInputComponent {
  value = model<number>(0);
  isEditing = model(false);
  displayValue = computed(() => {
    if (this.isEditing()) return this.value().toString();

    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB'
    }).format(this.value());
  });

  onFocus(e: any) {
    this.isEditing.set(true);
  }

  onBlur(e: any) {
    this.isEditing.set(false);
  }
  onInput(e: any) {
    const val = e.target.value.replace(/[^0-9.]/g, '');
    this.value.set(Number(val));
  }
}
