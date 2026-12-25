import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Book} from './feachers/book/models/book.model';
import { BookCard } from './feachers/book/components/book-card/book-card';
import { BooksPage } from './feachers/book/pages/books-page/books-page';
import { Header } from './core/components/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BookCard, BooksPage, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('book-store');
}
