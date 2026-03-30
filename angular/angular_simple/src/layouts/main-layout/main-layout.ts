import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatNavList } from '@angular/material/list';
import { ThemeService } from '../../services/Theme.Service';
import { ChangeThemePipe } from '../../shared/components/changeTheme/change-theme-pipe';
@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, MatToolbarModule, MatIconModule, MatSidenavModule, ChangeThemePipe],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {
  themeService = inject(ThemeService);



}
