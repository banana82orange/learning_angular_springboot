import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'thaiBaht',
  standalone: true,
})
export class ThaiBahtPipe implements PipeTransform {
  /**
   * @param value ค่าตัวเลขจาก Signal หรือตัวแปรธรรมดา
   * @param displaySymbol กำหนดว่าจะโชว์ ฿ หรือไม่ (default: true)
   */
  transform(value: number | string | null | undefined, displaySymbol: boolean = true): string {
    if (value === null || value === undefined || isNaN(Number(value))) {
      return '฿0.00';
    }

    const formatter = new Intl.NumberFormat('th-TH', {
      style: displaySymbol ? 'currency' : 'decimal',
      currency: 'THB',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

    return formatter.format(Number(value));
  }
}
