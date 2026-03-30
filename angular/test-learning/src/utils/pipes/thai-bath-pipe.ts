import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'thaiBath',
})
export class ThaiBathPipe implements PipeTransform {
  transform(value: string): string {
    return value + "new string";
  }
}
