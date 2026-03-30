import { Directive, effect, ElementRef, HostBinding, HostListener, inject, input, Renderer2, signal } from '@angular/core';

@Directive({
  selector: '[appChnageColor]',
})
export class ChnageColor {
  //for inject ref element to this class 
  private el = inject(ElementRef);
  private renderer = inject(Renderer2); //for safe from xss

  //set for input initial value
  maincolor = input(<string>('red'))
  subColor = input(<number[]>([255, 0, 255, 1]))
  currentColor = signal<string>('black');

  constructor() {
    effect(() => {
      this.currentColor.set(this.maincolor())
    }
    )
  }
  @HostBinding('style.backgroundColor') get bgColor() {
    return this.currentColor();
  }
  @HostListener('mouseenter') onMouseEnter() {
    this.currentColor.set(this.maincolor())
    this.renderer.setStyle(
      this.el.nativeElement,
      'color',
      'white'
    );
  }
  @HostListener('mouseleave') onMouseLeave() {
    this.currentColor.set('yellow')
    this.currentColor.set(this.maincolor())
    const [r, g, b, a] = this.subColor();

    const rgbaString = `rgba(${r}, ${g}, ${b}, ${a})`;
    this.renderer.setStyle(
      this.el.nativeElement,
      'color',
      rgbaString
    );
  }
  // @HostListener('click')
}
