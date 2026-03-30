import { Component } from '@angular/core';

@Component({
  selector: 'app-view-child-com',
  imports: [],
  templateUrl: './view-child-com.html',
  styleUrl: './view-child-com.css',
})
export class ViewChildCom {
  text: string = "hello";
  textInsideChild: string = "hello from child";
  changeText(counter: number) {
    this.text = "hello from child component " + counter;
    console.log(this.text);
  }
}
