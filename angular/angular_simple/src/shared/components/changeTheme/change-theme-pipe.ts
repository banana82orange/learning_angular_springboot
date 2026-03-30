import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'changeTheme',
})
export class ChangeThemePipe implements PipeTransform {
  transform(value: boolean): string {
    return value ? 'light_mode' : 'dark_mode';
  }
}
