import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Book } from '../../models/book.model';
import { BookCard } from '../../components/book-card/book-card';
import { BookService } from '../../services/book-service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-search-results',
  imports: [BookCard, RouterLink],
  templateUrl: './search-results.html',
  styleUrl: './search-results.scss',
})
export class SearchResults implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private service = inject(BookService);

  searchText: string = '';
  page: number = 1;
  pageSize: number = 5;
  totalPages: number = 0;
  books: Book[] = [];
  filteredBooks: Book[] = [];
  pageBooks: Book[] = [];
  booksSub = new Subscription();
  searchSub = new Subscription();
  ngOnInit(): void {
    this.searchSub = this.route.queryParamMap.subscribe((params) => {
      this.searchText = params.get('q') ?? '';
      this.updateFilteredBooks();
    });
    this.booksSub = this.service.books.subscribe((books) => {
      this.books = books;
      this.updateFilteredBooks();
      this.preloadImages(this.filteredBooks);
      this.updatePage();
    });
  }
  updateFilteredBooks() {
    const query = this.searchText.trim().toLowerCase();
    if (query.length > 0) {
      this.filteredBooks = this.books.filter(
        (book) =>
          book.title.toLowerCase().includes(query) || book.author.toLowerCase().includes(query),
      );
    } else this.filteredBooks = [...this.books];
    this.updatePage();
  }
  preloadImages(books: Book[]) {
    for (const book of books) {
      if (book.imageUrl) new Image().src = book.imageUrl;
    }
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
    this.searchSub.unsubscribe();
  }
}
