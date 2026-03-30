import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from "@angular/router";
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
@Component({
  selector: 'app-main.layout',
  imports: [RouterOutlet, MatToolbarModule, MatIconModule, MatButtonModule, MatMenuModule, RouterLink],
  templateUrl: './main.layout.html',
  styleUrl: './main.layout.css',
})
export class MainLayout {

  mobileMenu = false;

  toggleMenu() {
    this.mobileMenu = !this.mobileMenu;
  }
}
