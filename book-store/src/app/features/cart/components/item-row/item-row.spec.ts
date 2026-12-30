import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ItemRow } from './item-row';

describe('ItemRow', () => {
  let component: ItemRow;
  let fixture: ComponentFixture<ItemRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ItemRow],
    }).compileComponents();

    fixture = TestBed.createComponent(ItemRow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
