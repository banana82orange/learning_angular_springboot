import { Component, signal, Renderer2, Inject } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input'
import { DOCUMENT } from '@angular/common';
@Component({
  selector: 'app-main.page',
  imports: [MatToolbarModule, MatButtonModule, MatIconModule, MatInputModule],
  templateUrl: './main.page.html',
  styleUrl: './main.page.css',
})
export class MainPage {
  protected readonly darkMode = signal(true);
  isInteractive = signal(<boolean>(false))
  constructor(
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document
    // private document: Document = inject(DOCUMENT),

  ) { }

  ngOnInit() {
    this.toggleDarkMode();
  }

  toggleDarkMode() {
    this.isInteractive.update((value) => !value)
    this.darkMode.update((value) => !value);
    if (this.darkMode()) {
      this.renderer.addClass(this.document.documentElement, 'dark');
    } else {
      this.renderer.removeClass(this.document.documentElement, 'dark');
    }
  }
}
