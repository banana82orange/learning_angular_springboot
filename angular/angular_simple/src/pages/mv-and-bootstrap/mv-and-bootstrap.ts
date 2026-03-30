import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-mv-and-bootstrap',
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './mv-and-bootstrap.html',
  styleUrl: './mv-and-bootstrap.css',
})
export class MvAndBootstrap { }
