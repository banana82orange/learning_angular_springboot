import { Component, EventEmitter, Input, Output, output } from '@angular/core';

@Component({
  selector: 'app-input-text',
  imports: [],
  templateUrl: './input-text.html',
  styleUrl: './input-text.css',
})
export class InputText {
  @Input() input: string = 'input';
  @Output() onInputChange = new EventEmitter<void>();
  @Output() outputWithParameter = new EventEmitter<string>();
  newFormat = output<string>();

  sendParameter() {
    this.outputWithParameter.emit("hello from child component");
  }
  sendNewFormat() {
    this.newFormat.emit("hello from child component");
  }


  ngOnChanges(): void {
    console.log("ngOnChanges child component")
  }

  ngDoCheck(): void {
    console.log("ngDoCheck child component")
  }

  ngAfterContentInit(): void {
    console.log("ngAfterContentInit child component")
  }

  ngAfterContentChecked(): void {
    console.log("ngAfterContentChecked child component")
  }

  ngAfterViewInit(): void {
    console.log("ngAfterViewInit child component")
  }

  ngAfterViewChecked(): void {
    console.log("ngAfterViewChecked child component")
  }

  ngOnDestroy(): void {
    console.log("ngOnDestroy child component")
  }
}
