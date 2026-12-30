import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { BookService } from '../../../book/services/book-service';
import { Book } from '../../../book/models/book.model';
import { Subscription } from 'rxjs';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../auth/services/auth-service';
import { FormField } from '../../../../share/components/form-field/form-field';
import { BookRow } from '../../components/book-row/book-row';

@Component({
  selector: 'app-admin-books-page',
  imports: [ReactiveFormsModule, FormField, BookRow],
  templateUrl: './admin-books-page.html',
  styleUrl: './admin-books-page.scss',
})
export class AdminBooksPage implements OnInit, OnDestroy {
  editingId: number | null = null;
  books: Book[] = [];
  booksSub = new Subscription();
  bookForm!: FormGroup;
  titleTaken = false;
  isEditModalOpen = false;
  showSaved = false;

  constructor(
    private bookService: BookService,
    private fb: FormBuilder,
    private authService: AuthService,
    private cdr: ChangeDetectorRef,
  ) {}
  ngOnInit(): void {
    this.bookForm = this.fb.group({
      title: this.fb.control('', Validators.required),
      author: this.fb.control('', Validators.required),
      price: this.fb.control('', [Validators.required, Validators.min(1)]),
      imageUrl: this.fb.control('', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]),
    });
    this.booksSub = this.bookService.books.subscribe((books) => (this.books = books));
  }
  handleEdit(book: Book) {
    this.titleTaken = false;
    this.isEditModalOpen = true;
    this.editingId = book.id;
    this.bookForm.patchValue(book);
  }
  handleDelete(book: Book) {
    this.bookService.deleteBook(book.id);
    if (this.editingId === book.id) {
      this.editingId = null;
      this.bookForm.reset();
    }
  }
  handleAdd() {
    this.editingId = null;
    this.titleTaken = false;
    this.isEditModalOpen = true;
    this.bookForm.reset();
  }
  onSubmit() {
    this.titleTaken = false;
    const id = this.editingId ?? Math.max(...this.books.map((book) => book.id), 0) + 1;
    const book: Book = { ...this.bookForm.value, id };
    if (this.editingId === null) {
      if (!this.bookService.addBook(book)) {
        this.titleTaken = true;
        return;
      }
    } else this.bookService.updateBook(book);
    this.finishSubmit();
  }
  finishSubmit() {
    this.isEditModalOpen = false;
    this.showSaved = true;
    setTimeout(() => {
      this.showSaved = false;
      this.cdr.markForCheck();
    }, 2000);
    this.editingId = null;
    this.bookForm.reset();
  }
  ngOnDestroy(): void {
    this.booksSub.unsubscribe();
  }
}
