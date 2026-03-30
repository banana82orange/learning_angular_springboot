import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private number = signal<number>(0);
  private tag = signal<string>('');
  setNumber(id: number) {
    this.number.update((value) => value + id);
    console.log('tag', this.tag(), 'setNumber', this.number());
  }
  setTag(tag: string) {
    this.tag.set(tag);
    console.log('setTag', this.tag());
  }
  getNumber() {
    return this.number();
  }
  getTag() {
    return this.tag();
  }
}
