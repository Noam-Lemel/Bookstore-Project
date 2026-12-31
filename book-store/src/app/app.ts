import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Book } from './features/book/models/book.model';
import { BookCard } from './features/book/components/book-card/book-card';
import { BooksPage } from './features/book/pages/books-page/books-page';
import { Header } from './core/components/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
