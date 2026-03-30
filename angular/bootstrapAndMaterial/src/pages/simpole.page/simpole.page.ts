import { Component, OnInit, signal, computed } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
@Component({
  selector: 'app-simpole.page',
  imports: [CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule],
  templateUrl: './simpole.page.html',
  styleUrl: './simpole.page.css',
})
export class SimpolePage {
  myControl = new FormControl('');

  // 2. รายการข้อมูลทั้งหมด
  options: string[] = ['Angular', 'React', 'Vue', 'Svelte', 'Next.js', 'Nuxt.js'];

  // 3. ตัวแปรเก็บรายการที่กรองแล้ว (ใช้ Signal เพื่อประสิทธิภาพ)
  filteredOptions = signal<string[]>(this.options);

  constructor() {
    this.myControl.valueChanges.pipe(takeUntilDestroyed()).subscribe(value => {
      this.filter(value || '');
    });
  }
  ngOnInit() {

  }

  private filter(value: string) {
    const filterValue = value.toLowerCase();
    const result = this.options.filter(option =>
      option.toLowerCase().includes(filterValue)
    );
    this.filteredOptions.set(result);
  }
  onEnter(event: any) {
    console.log(event);
  }
}
