import { Component, ElementRef, ViewChild } from '@angular/core';
import { ViewChildCom } from '@components/view-child-com/view-child-com';
import { AutofocusDirective } from '@directive/AutofocusDirective';
import { DebounceClickDirective } from '@directive/DebounceClickDirective';

@Component({
  selector: 'app-viewchild-parent',
  imports: [ViewChildCom, AutofocusDirective, DebounceClickDirective],
  templateUrl: './viewchild-parent.html',
  styleUrl: './viewchild-parent.css',
})
export class ViewchildParent {
  @ViewChild('childElement') childOBJ!: ViewChildCom;
  @ViewChild('myinput') inputElement!: ElementRef;
  counter: number = 0;
  constructor() {
  }

  checkChild() {
    this.counter++;
    this.childOBJ.changeText(this.counter);
    console.log(this.childOBJ.textInsideChild);
    this.inputElement.nativeElement.value = "edit by elementRef " + this.counter;
  }
}
