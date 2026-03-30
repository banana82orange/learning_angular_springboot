import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavigateBar } from '@components/navigate-bar/navigate-bar';
import { Footer } from '@components/footer/footer';
@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, NavigateBar, Footer],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout { }
