import { Injectable } from '@angular/core';
import { Book } from '../models/book.model';
import { BehaviorSubject } from 'rxjs';
import initialBooks from './books.json';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private _books: BehaviorSubject<Book[]> = new BehaviorSubject<Book[]>(initialBooks);
  books = this._books.asObservable();

  constructor() {
    const booksStorage = JSON.parse(sessionStorage.getItem('books')!);
    if (booksStorage) this._books.next(booksStorage);
    this._books.subscribe((books) => sessionStorage.setItem('books', JSON.stringify(books)));
  }

  getBookByID(id: number): Book | undefined {
    return this._books.getValue().find((book) => book.id === id);
  }
  deleteBook(id: number) {
    const booksValue = this._books.getValue();
    this._books.next(booksValue.filter((book) => book.id !== id));
  }
  addBook(newBook: Book): boolean {
    const booksValue = this._books.getValue();
    if (booksValue.some((book) => book.title === newBook.title)) return false;
    this._books.next([...booksValue, newBook]);
    return true;
  }
  updateBook(updatebook: Book): void {
    if (!updatebook) return;
    const booksValue = this._books.getValue();
    this._books.next(booksValue.map((book) => (book.id === updatebook.id ? updatebook : book)));
  }
}
