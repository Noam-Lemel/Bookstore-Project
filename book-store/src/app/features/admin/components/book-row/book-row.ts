import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Book } from '../../../book/models/book.model';

@Component({
  selector: 'app-book-row',
  imports: [],
  templateUrl: './book-row.html',
  styleUrl: './book-row.scss',
})
export class BookRow {
  @Input() book: Book | null = null;
  @Input() index: number = 0;
  @Output() edit = new EventEmitter<Book>();
  @Output() remove = new EventEmitter<Book>();

  onEdit() {
    this.edit.emit(this.book!);
  }
  onRemove() {
    this.remove.emit(this.book!);
  }
}
