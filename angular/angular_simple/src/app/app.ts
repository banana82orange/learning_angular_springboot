import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { SimplePage } from '../pages/simple-page/simple-page'
// import { Second } from '../pages/second/second'
// import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-simple');
}
