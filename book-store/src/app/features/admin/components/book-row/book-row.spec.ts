import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookRow } from './book-row';

describe('BookRow', () => {
  let component: BookRow;
  let fixture: ComponentFixture<BookRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookRow],
    }).compileComponents();

    fixture = TestBed.createComponent(BookRow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
