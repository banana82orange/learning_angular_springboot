import { Component, input, output, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, switchMap, tap, of, catchError, Observable } from 'rxjs';

@Component({
    selector: 'app-reusable-autocomplete',
    standalone: true,
    imports: [ReactiveFormsModule],
    template: `
    <div class="autocomplete">
      <input [formControl]="searchControl" [placeholder]="placeholder()">

      @if (isLoading()) { <div class="loader">Loading...</div> }

      <ul>
        @for (item of results(); track item) {
          <li (click)="onSelect(item)">{{ labelKey() ? item[labelKey()!] : item }}</li>
        }
      </ul>
    </div>
  `
})
export class ReusableAutocompleteComponent {
    // --- Inputs ---
    // รับฟังก์ชันสำหรับ Search (บังคับส่ง)
    searchSource = input.required<(query: string) => Observable<any[]>>();
    placeholder = input('Search...');
    labelKey = input<string>(); // กรณีข้อมูลเป็น Object เช่น { name: 'Admin' } ให้ระบุ 'name'

    // --- Output ---
    selected = output<any>();

    searchControl = new FormControl('');
    isLoading = signal(false);

    // --- Logic ---
    // แปลง valueChanges เป็น Signal ผลลัพธ์
    results = toSignal(
        this.searchControl.valueChanges.pipe(
            debounceTime(100),
            distinctUntilChanged(),
            tap((val) => val ? this.isLoading.set(true) : null),
            switchMap(query => {
                if (!query || query.length < 2) {
                    this.isLoading.set(false);
                    return of([]);
                }
                // เรียกฟังก์ชันที่ถูกส่งเข้ามาจาก Input

                return this.searchSource()(query).pipe(
                    catchError(() => of([])),
                    tap(() => this.isLoading.set(false))
                );
            })
        ),
        { initialValue: [] }
    );

    onSelect(item: any) {
        this.selected.emit(item);
        // (Optional) เคลียร์ช่องค้นหา หรือใส่ค่าที่เลือกลงไป
        this.searchControl.setValue(this.labelKey() ? item[this.labelKey()!] : item, { emitEvent: false });
    }
}