import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from "@angular/router";
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-main.layout',
  imports: [RouterOutlet, RouterModule,

    CommonModule, MatToolbarModule,
    MatButtonModule, MatIconModule, MatSidenavModule, MatListModule],
  templateUrl: './main.layout.html',
  styleUrl: './main.layout.css',
})
export class MainLayout { }
