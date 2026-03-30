import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-genre-filter',
  imports: [CommonModule],
  templateUrl: './genre-filter.html',
  styleUrl: './genre-filter.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GenreFilterComponent {
  @Input() genres: string[] = ['All Events', 'Techno', 'House', 'Drum & Bass', 'Trance', 'Ambient'];
  @Input() selected = 'All Events';
  @Output() genreChange = new EventEmitter<string>();

  select(genre: string) {
    this.genreChange.emit(genre);
  }
}
