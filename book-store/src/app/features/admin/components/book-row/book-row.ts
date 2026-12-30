import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Book } from '../../../book/models/book.model';

@Component({
  selector: 'app-book-row',
  imports: [],
  templateUrl: './book-row.html',
  styleUrl: './book-row.scss',
})
export class BookRow {
  @Input() book!:Book;
  @Input() index!:number;
  @Output()edit=new EventEmitter<Book>();
   @Output()remove=new EventEmitter<Book>();

   onEdit(){
    this.edit.emit(this.book);
   }
    onRemove(){
    this.remove.emit(this.book);
   }

}
