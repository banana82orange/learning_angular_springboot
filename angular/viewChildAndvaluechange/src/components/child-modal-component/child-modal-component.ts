import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-child-modal-component',
  imports: [CommonModule],
  templateUrl: './child-modal-component.html',
  styleUrl: './child-modal-component.css',
})
export class ChildModalComponent {
  isVisible = false;
  open() {
    this.isVisible = true;
    console.log('Modal opened via @ViewChild');
  }
  close() {
    this.isVisible = false;
    console.log('Modal closed via @ViewChild');
  }
}
