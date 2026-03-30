import { Component } from '@angular/core';
import { InputText } from '@components/input-text/input-text';

@Component({
  selector: 'app-component-interaction',
  imports: [InputText],
  templateUrl: './component-interaction.html',
  styleUrl: './component-interaction.css',
})
export class ComponentInteraction {
  title: string = 'component interaction';
  simpleText: string = "hello";
  dataFromChild: string = "";
  emitEvent() {
    console.log("emit event");
  }
  emitEventWithParameter(data: string) {
    this.dataFromChild = data;
    console.log("emit event", data);
  }
}
