import { Directive, ElementRef, Input, HostListener } from '@angular/core';
import { FormControl } from '@angular/forms';

@Directive({
  selector: '[autocompleteClear]',
})
export class AutocompleteClearDirective {
  @Input()
  visibleControl!: FormControl;

  @Input()
  hiddenControl!: FormControl;

  @Input()
  toUpper!: boolean;

  tempValue: any;

  constructor(private el: ElementRef) { }

  @HostListener('keyup', ['$event'])
  keyup(e: KeyboardEvent) {
    if (e.keyCode !== 13 && this.tempValue != this.visibleControl.value) {
      this.hiddenControl.setValue(null);
    }
  }

  @HostListener('click', ['$event'])
  // click(e: KeyboardEvent) {
  click(e: MouseEvent) {
    this.tempValue = this.visibleControl.value;
  }

  @HostListener('focus', ['$event'])
  // focus(e: KeyboardEvent) {
  focus(e: FocusEvent) {
    this.tempValue = this.visibleControl.value;
  }

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    this.tempValue = this.visibleControl.value;
  }

  @HostListener('keypress', ['$event'])
  onKeyPress(event: KeyboardEvent) {
    this.tempValue = this.visibleControl.value;
  }

  @HostListener('blur', ['$event'])
  // blur(e: KeyboardEvent) {
  blur(e: FocusEvent) {
    if (!this.hiddenControl.value) {
      this.visibleControl.setValue(null);
    } else if (!this.visibleControl.value) {
      this.hiddenControl.setValue(null);
    }
  }

  @HostListener('change', ['$event'])
  // change(e: KeyboardEvent) {
  change(e: Event) {
    if (this.visibleControl.value !== this.el.nativeElement.value) {
      this.visibleControl.setValue(null);
    }
  }

  // @HostListener('input', ['$event'])
  // input(e: any): void {
  //   // input(event: Event): void {
  //   // if (!(event instanceof InputEvent)) return;
  //   // const inputElement = event.target as HTMLInputElement;
  //   // if (!inputElement) return;
  //   // if (this.toUpper && event.data) {
  //   //   const newKey: string = event.data;
  //   //   const currentValue: string = inputElement.value;

  //   //   if (currentValue.length > 0) {
  //   //     inputElement.value = currentValue.slice(0, -1) + newKey.toLocaleUpperCase();
  //   //   }

  //   //   this.tempValue = this.visibleControl.value;
  //   //   console.log('input', this.tempValue);
  //   // }
  //   console.log('input', e['data']);

  //   if (this.toUpper && e['data']) {
  //     const newKey: string = e['data'];
  //     const text: string = e.target.value;
  //     if (text.length > 0)
  //       e.target.value = `${text.substring(
  //         0,
  //         text.length - 1
  //       )}${newKey.toLocaleUpperCase()}`;
  //     this.tempValue = this.visibleControl.value;
  //   }
  //   console.log('input2', this.tempValue);

  // }
  @HostListener('input', ['$event'])
  input(event: Event): void {
    if (!(event instanceof InputEvent)) return;
    const inputElement = event.target as HTMLInputElement;
    if (!inputElement) return;
    if (this.toUpper && event.data) {
      const newKey: string = event.data;
      const currentValue: string = inputElement.value;

      if (currentValue.length > 0) {
        inputElement.value = currentValue.slice(0, -1) + newKey.toLocaleUpperCase();
      }

      this.tempValue = this.visibleControl.value;
      console.log('input', this.tempValue);
    }


  }
}
