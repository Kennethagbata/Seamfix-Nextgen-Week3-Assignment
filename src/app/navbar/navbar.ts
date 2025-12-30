import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SearchInput } from '../search-input/search-input';

@Component({
  selector: 'app-navbar',
  imports: [SearchInput, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  @Input() cartCount: number = 0;
  @Output() searchQuery = new EventEmitter<string>();

  onSearchChange(query: string): void {
    this.searchQuery.emit(query);
  }
}
