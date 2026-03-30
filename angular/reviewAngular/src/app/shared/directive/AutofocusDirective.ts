import { Directive, AfterViewInit, ElementRef, inject } from '@angular/core';

@Directive({
    selector: '[appAutofocus]',
    standalone: true
})
export class AutofocusDirective implements AfterViewInit {
    private el = inject(ElementRef);

    ngAfterViewInit(): void {
        // ให้ Focus ไปที่ Element นั้นๆ ทันที
        this.el.nativeElement.focus();
    }
}