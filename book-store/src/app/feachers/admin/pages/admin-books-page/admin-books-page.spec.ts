import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminBooksPage } from './admin-books-page';

describe('AdminBooksPage', () => {
  let component: AdminBooksPage;
  let fixture: ComponentFixture<AdminBooksPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminBooksPage],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminBooksPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
