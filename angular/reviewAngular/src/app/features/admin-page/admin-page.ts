import { Component, inject, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { AuthGuard } from 'shared/service/authGuard';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-admin-page',
  imports: [MatCardModule, MatSelectModule, FormsModule, MatButtonModule],
  templateUrl: './admin-page.html',
  styleUrl: './admin-page.css',
})
export class AdminPage {
  authGuard = inject(AuthGuard)
  role = signal<string>('');
  constructor() {
  }

  setRole() {
    this.authGuard.setRole(this.role());
  }
}
