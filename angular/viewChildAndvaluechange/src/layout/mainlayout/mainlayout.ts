import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-mainlayout',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './mainlayout.html',
  styleUrl: './mainlayout.css',
})
export class Mainlayout {
  private route = inject(Router);
  private translateService = inject(TranslateService);
  signalLang = signal<string>('en');
  constructor() {
    this.signalLang.set(this.translateService.getCurrentLang());
  }

  changePage() {
    this.route.navigate(['/home/viewChildren']);
  }
  changeLanguage() {
    console.log('currentLang', this.translateService.getCurrentLang());
    this.translateService.use(this.signalLang());
    if (this.signalLang() === 'en') {
      this.signalLang.set('th')
    } else {
      this.signalLang.set('en')
    }

  }
}
