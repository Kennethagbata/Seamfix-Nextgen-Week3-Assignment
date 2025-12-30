import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-input',
  imports: [FormsModule],
  templateUrl: './search-input.html',
  styleUrl: './search-input.scss',
})
export class SearchInput {
  @Output() searchQueryChange = new EventEmitter<string>();

  searchQuery: string = '';

  onSearchChange(): void {
    this.searchQueryChange.emit(this.searchQuery);
  }
}
