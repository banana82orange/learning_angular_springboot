import { Component, EventEmitter, input, output } from '@angular/core';

@Component({
  selector: 'app-text-box',
  imports: [],
  templateUrl: './text-box.html',
  styleUrl: './text-box.css',
})
export class TextBox {
  username = input(<string>(""))
  email = input(<string>(""))
  resule = output<string>();

  onPress() {
    this.resule.emit("something new")
  }

}
