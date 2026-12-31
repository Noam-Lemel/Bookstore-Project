import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { BookCard } from '../../../features/book/components/book-card/book-card';
import { Book } from '../../../features/book/models/book.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-books-list',
  imports: [BookCard, RouterLink],
  templateUrl: './books-list.html',
  styleUrl: './books-list.scss',
})
export class BooksList implements OnChanges {
  @Input() books: Book[] = [];
  page: number = 1;
  pageSize: number = 5;
  totalPages: number = 0;
  pageBooks: Book[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    this.page = 1;
    this.updatePage();
  }
  updatePage(): void {
    const start = (this.page - 1) * this.pageSize;
    this.totalPages = Math.ceil(this.books.length / this.pageSize);
    this.pageBooks = this.books.slice(start, start + this.pageSize);
  }
  nextPage(): void {
    if (this.page * this.pageSize >= this.books.length) return;
    this.page++;
    this.updatePage();
  }
  previousPage(): void {
    if (this.page <= 1) return;
    this.page--;
    this.updatePage();
  }
}
