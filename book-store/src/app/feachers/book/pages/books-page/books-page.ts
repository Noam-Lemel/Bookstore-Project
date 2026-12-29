import { Component, OnDestroy, OnInit } from '@angular/core';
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
  query: string = '';
  page: number = 1;
  pageSize: number = 5;
  books: Book[] = [];
  filteredBooks: Book[] = [];
  pageBooks: Book[] = [];
  booksSub = new Subscription();

  constructor(
    private bookService: BookService,
    private router: Router,
  ) {}
  ngOnInit(): void {
    this.booksSub = this.bookService.books.subscribe((books: Book[]) => {
      this.books = books;
      this.filteredBooks = books;
      this.updatePage();
    });
  }
  ngOnDestroy(): void {
    this.booksSub.unsubscribe();
  }
  handleSearch(text: string): void {
    this.query = text.trim().toLocaleLowerCase();
    this.filteredBooks = this.books.filter(
      (book) =>
        book.title.toLocaleLowerCase().includes(this.query) ||
        book.author.toLocaleLowerCase().includes(this.query),
    );
    this.page = 1;
    this.updatePage();
  }
  onSearch(): void {
    this.router.navigate(['/search'], { queryParams: { q: this.query } });
  }
  updatePage(): void {
    const start = (this.page - 1) * this.pageSize;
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
}
