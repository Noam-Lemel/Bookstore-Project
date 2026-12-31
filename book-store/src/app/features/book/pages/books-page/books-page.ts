import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Subscription } from 'rxjs';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book-service';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { BooksList } from '../../../../share/components/books-list/books-list';

@Component({
  selector: 'app-books-page',
  imports: [FormsModule, BooksList],
  templateUrl: './books-page.html',
  styleUrl: './books-page.scss',
})
export class BooksPage implements OnInit, OnDestroy {
  private bookService = inject(BookService);
  private router = inject(Router);

  query: string = '';
  books: Book[] = [];
  filteredBooks: Book[] = [];
  booksSub = new Subscription();
  ngOnInit(): void {
    this.booksSub = this.bookService.books.subscribe((books: Book[]) => {
      this.books = books;
      this.preloadImages(books);
      this.filteredBooks = books;
    });
  }
  handleSearch(text: string): void {
    this.query = text.trim().toLowerCase();
    this.filteredBooks = this.books.filter(
      (book) =>
        book.title.toLowerCase().includes(this.query) ||
        book.author.toLowerCase().includes(this.query),
    );
  }
  preloadImages(books: Book[]) {
    for (const book of books) {
      if (book.imageUrl) new Image().src = book.imageUrl;
    }
  }
  onSearch(): void {
    this.router.navigate(['/search'], { queryParams: { q: this.query } });
  }
  ngOnDestroy(): void {
    this.booksSub.unsubscribe();
  }
}
