import { Directive, EventEmitter, HostListener, Input, Output, OnDestroy, OnInit } from '@angular/core';
import { Subject, Subscription } from 'rxjs';
import { debounceTime } from 'rxjs/operators';

@Directive({
    selector: '[appDebounceClick]',
    standalone: true
})
export class DebounceClickDirective implements OnInit, OnDestroy {
    @Input() debounceTime = 500; // ค่า Default ถ้าใน HTML ไม่ได้ส่งมา
    @Output() debounceClick = new EventEmitter();

    private clicks = new Subject();
    private subscription: Subscription = new Subscription();

    ngOnInit() {
        // สำคัญ: ต้องสร้าง Pipe ตรงนี้ เพื่อให้ได้ค่า debounceTime ที่ถูกต้องจาก HTML
        this.subscription = this.clicks.pipe(
            debounceTime(this.debounceTime)
        ).subscribe(e => {
            this.debounceClick.emit(e);
        });
    }

    @HostListener('click', ['$event'])
    clickEvent(event: MouseEvent) {
        event.preventDefault();
        event.stopPropagation();
        this.clicks.next(event); // ส่ง Event เข้า Subject
    }

    ngOnDestroy() {
        this.subscription.unsubscribe();
    }
}