import { Injectable } from '@angular/core';
import { Book } from '../models/book.model';
import { BehaviorSubject } from 'rxjs';
import initialBooks from './books.json';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private _books:BehaviorSubject<Book[]>=new BehaviorSubject<Book[]>(initialBooks);
  books=this._books.asObservable();

  getBookByID(id:number):Book|undefined{
    return this._books.getValue()
    .find(book=>book.id===id);
  }
}
