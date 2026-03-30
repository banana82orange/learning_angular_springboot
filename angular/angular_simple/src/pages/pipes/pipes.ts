import { Component, inject, signal, computed, effect, ViewChild, ElementRef } from '@angular/core';
import { ThaiBahtPipe } from '../../shared/components/thaiBathPipes/thai-baht-pipe';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { startWith } from 'rxjs';
import { CurrencyInputComponent } from '../../shared/components/currency-input-component/currency-input-component';
import { ThemeService } from '../../services/Theme.Service';
@Component({
  selector: 'app-pipes',
  imports: [ReactiveFormsModule, ThaiBahtPipe, CurrencyInputComponent],
  templateUrl: './pipes.html',
  styleUrl: './pipes.css',
})
export class Pipes {
  @ViewChild('inputRef', { static: true }) inputRef!: ElementRef<HTMLInputElement>;
  themeService = inject(ThemeService);

  private fb = inject(NonNullableFormBuilder);
  price = signal(0);
  priceModel = signal(0);
  priceForm = this.fb.group({
    amount: [0, [Validators.required, Validators.min(0)]]
  });
  isFocused = signal(false);

  priceSignal = toSignal(
    this.priceForm.controls.amount.valueChanges.pipe(
      startWith(this.priceForm.controls.amount.value)
    ),
    { initialValue: 0 }
  );
  constructor() {
    effect(() => {
      const input = this.inputRef?.nativeElement;
      if (!input) return;

      const newVal = this.formattedAmount();
      const { selectionStart, selectionEnd } = input;

      // update ค่าเฉพาะถ้าแตกต่างจริง ๆ
      if (input.value !== newVal) {
        const diff = newVal.length - input.value.length;
        input.value = newVal;

        // restore cursor position (ประมาณการ)
        const pos = (selectionStart ?? 0) + diff;
        input.setSelectionRange(pos, pos);
      }
    });
  }

  formattedAmount = computed(() => {
    const value = this.priceModel();
    if (this.isFocused()) {
      return value === 0 ? '' : value.toString();
    }
    return new Intl.NumberFormat('th-TH', {
      style: 'currency',
      currency: 'THB',
      minimumFractionDigits: 0,
    }).format(this.priceModel());
  });

  onInput(e: Event) {
    const input = e.target as HTMLInputElement;
    const raw = input.value.replace(/[^\d.]/g, '');
    this.priceModel.set(parseFloat(raw) || 0);
    console.log(this.priceModel());
  }
}
