import { ChangeDetectionStrategy, Component, input, Input, Output, output, signal } from '@angular/core';
import { InputText } from '../../shared/components/input-text/input-text';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatLabel } from "@angular/material/form-field";

@Component({
  selector: 'app-cli-life-cycle',
  standalone: true,
  imports: [InputText, MatCardModule, MatButtonModule, MatLabel],
  templateUrl: './cli-life-cycle.html',
  styleUrl: './cli-life-cycle.css',
  // changeDetection: ChangeDetectionStrategy.OnPush
})
export class CliLifeCycle {
  @Input() input: string = 'input';
  newInput = input<string>("");

  title: string = 'CLI Life Cycle';
  coutner = signal<number>(0);

  simpleText: string = "hello";
  onInputChange() {
    console.log(this.input);
  }
  onIncrement() {
    this.coutner.set(this.coutner() + 1);
    this.simpleText = "hello" + this.coutner();
  }
  constructor() {
    console.log("constructor")
  }

  ngOnInit(): void {
    console.log("ngOnInit parent component")
  }

  ngOnChanges(): void {
    console.log("ngOnChanges parent component")
  }

  ngDoCheck(): void {
    console.log("ngDoCheck parent component")
  }

  ngAfterContentInit(): void {
    console.log("ngAfterContentInit parent component")
  }

  ngAfterContentChecked(): void {
    console.log("ngAfterContentChecked parent component")
  }

  ngAfterViewInit(): void {
    console.log("ngAfterViewInit parent component")
  }

  ngAfterViewChecked(): void {
    console.log("ngAfterViewChecked parent component")
  }

  ngOnDestroy(): void {
    console.log("ngOnDestroy parent component")
  }

}
