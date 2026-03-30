import { Directive, ElementRef, Input, HostListener } from '@angular/core';
import { FormControl } from '@angular/forms';

@Directive({
  selector: '[sitSugggestion]',
})
export class SugggestionDirective {
  @Input()
  visibleControl!: FormControl;

  @Input()
  hiddenControl!: FormControl;

  @Input()
  toUpper!: boolean;

  tempValue!: string | null;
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

  @HostListener('input', ['$event'])
  // input(e: { data: string; target: { value: string; }; }) {
  input(e: Event) {
    const event = e as InputEvent;
    const input = e.target as HTMLInputElement;

    if (this.toUpper && event.data) {
      const newKey: string = event.data;
      // const text: string = e.target.value;
      const text: string = input.value;
      if (text.length > 0) {
        input.value = `${text.substring(
          0,
          text.length - 1
        )}${newKey.toLocaleUpperCase()}`;
      }
      this.tempValue = this.visibleControl.value;
    }
  }
}
