import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Subscription } from 'rxjs';
import { Book } from '../../models/book.model';
import { BookCard } from '../../components/book-card/book-card';
import { BookService } from '../../services/book-service';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-books-page',
  imports: [BookCard, FormsModule, RouterLink],
  templateUrl: './books-page.html',
  styleUrl: './books-page.scss',
})
export class BooksPage implements OnInit, OnDestroy {
  private bookService = inject(BookService);
  private router = inject(Router);

  query: string = '';
  page: number = 1;
  pageSize: number = 5;
  totalPages: number = 0;
  books: Book[] = [];
  filteredBooks: Book[] = [];
  pageBooks: Book[] = [];
  booksSub = new Subscription();
  ngOnInit(): void {
    this.booksSub = this.bookService.books.subscribe((books: Book[]) => {
      this.books = books;
      this.preloadImages(books);
      this.filteredBooks = books;
      this.updatePage();
    });
  }
  handleSearch(text: string): void {
    this.query = text.trim().toLowerCase();
    this.filteredBooks = this.books.filter(
      (book) =>
        book.title.toLowerCase().includes(this.query) ||
        book.author.toLowerCase().includes(this.query),
    );
    this.page = 1;
    this.updatePage();
  }
  preloadImages(books: Book[]) {
    for (const book of books) {
      if (book.imageUrl) new Image().src = book.imageUrl;
    }
  }
  onSearch(): void {
    this.router.navigate(['/search'], { queryParams: { q: this.query } });
  }
  updatePage(): void {
    const start = (this.page - 1) * this.pageSize;
    this.totalPages = Math.ceil(this.filteredBooks.length / this.pageSize);
    this.pageBooks = this.filteredBooks.slice(start, start + this.pageSize);
  }
  nextPage(): void {
    if (this.page * this.pageSize >= this.filteredBooks.length) return;
    this.page++;
    this.updatePage();
  }
  previousPage(): void {
    if (this.page <= 1) return;
    this.page--;
    this.updatePage();
  }
  ngOnDestroy(): void {
    this.booksSub.unsubscribe();
  }
}
