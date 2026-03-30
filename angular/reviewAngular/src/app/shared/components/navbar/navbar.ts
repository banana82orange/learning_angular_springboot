import { Component, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { ChangeTheme } from 'shared/service/change-theme';

@Component({
  selector: 'app-navbar',
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatDividerModule,
    MatTooltipModule,
    MatSidenavModule,
    MatListModule,
    RouterLink
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  changeTheme = inject(ChangeTheme);
  sidenav = viewChild.required<MatSidenav>('sidenav');

  listMenu = [
    { name: 'Home', path: '/home', icon: 'home' },
    { name: 'CLI Life Cycle', path: '/cli-life-cycle', icon: 'text_fields' },
    { name: 'Text Interpolation', path: '/text-interpolation', icon: 'analytics' },
    { name: 'Component Interaction', path: '/component-interaction', icon: 'analytics' },
    { name: 'ViewChild Parent', path: '/viewchild-parent', icon: 'analytics' },
    { name: 'Form Value Change', path: '/form-value-change', icon: 'analytics' },
    { name: 'Pipes and Services', path: '/pipes-and-services', icon: 'analytics' },
    { name: 'Form Template', path: '/form-template', icon: 'analytics' },
    { name: 'Change Detection', path: '/change-detection', icon: 'analytics' },
    { name: 'Observable Rxjs', path: '/observable-rxjs', icon: 'analytics' },
    { name: 'Admin', path: '/admin', icon: 'analytics' },
    { name: 'Admin Page', path: '/admin-page', icon: 'analytics' },
  ]

  toggleMenu() {
    this.sidenav().toggle();
  }

  toggleTheme() {
    this.changeTheme.toggleTheme();
  }
  closeMenu() {
    console.log("close menu")
    this.sidenav().close();
  }
  closeMenuClick() {
    console.log("close menu")
    this.sidenav().close();
  }
}
