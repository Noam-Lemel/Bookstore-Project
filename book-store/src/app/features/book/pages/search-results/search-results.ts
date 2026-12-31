import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Book } from '../../models/book.model';
import { BookCard } from '../../components/book-card/book-card';
import { BookService } from '../../services/book-service';
import { Subscription } from 'rxjs';
import { BooksList } from '../../../../share/components/books-list/books-list';

@Component({
  selector: 'app-search-results',
  imports: [BooksList],
  templateUrl: './search-results.html',
  styleUrl: './search-results.scss',
})
export class SearchResults implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private service = inject(BookService);

  searchText: string = '';
  books: Book[] = [];
  filteredBooks: Book[] = [];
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
  }
  preloadImages(books: Book[]) {
    for (const book of books) {
      if (book.imageUrl) new Image().src = book.imageUrl;
    }
  }
  ngOnDestroy(): void {
    this.booksSub.unsubscribe();
    this.searchSub.unsubscribe();
  }
}
