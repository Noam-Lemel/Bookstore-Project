import { Component, OnDestroy, OnInit } from '@angular/core';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { CartService } from '../../../cart/services/cart-service';

@Component({
  selector: 'app-book-page',
  imports: [RouterLink],
  templateUrl: './book-page.html',
  styleUrl: './book-page.scss',
})
export class BookPage implements OnInit, OnDestroy {
  private books: Book[] = [];
  book: Book | undefined = undefined;
  private bookIndex: number | null = null;
  routeSub = new Subscription();
  serviceSub = new Subscription();

  constructor(
    private bookService: BookService,
    private route: ActivatedRoute,
    private cartService: CartService,
  ) {}
  ngOnInit(): void {
    this.routeSub = this.route.paramMap.subscribe((params) => {
      let idString: string = '';
      if (params.get('id')) {
        idString = params.get('id')!;
        this.bookIndex = parseInt(idString, 10);
        this.updateSelectedBook();
      }
    });
    this.serviceSub = this.bookService.books.subscribe((books) => {
      this.books = books;
      this.updateSelectedBook();
    });
  }
  ngOnDestroy(): void {
    this.routeSub.unsubscribe();
    this.serviceSub.unsubscribe();
  }
  updateSelectedBook() {
    const isValidID = this.bookIndex !== null && !Number.isNaN(this.bookIndex);
    if (isValidID && this.books.length > 0)
      this.book = this.books.find((book) => book.id === this.bookIndex);
    else this.book = undefined;
  }
  handleAddToCart() {
    this.cartService.addItem(this.book?.id!);
    console.log(this.cartService.cartList);
  }
}
