import { Injectable } from '@angular/core';
import { CartItem } from '../models/cart-item.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private _cartList: BehaviorSubject<CartItem[]> = new BehaviorSubject<CartItem[]>([]);
  cartList = this._cartList.asObservable();

  constructor() {
    const cartListStorage = JSON.parse(sessionStorage.getItem('cartList')!);
    if (cartListStorage) this._cartList.next(cartListStorage);
    this._cartList.subscribe((list) => sessionStorage.setItem('cartList', JSON.stringify(list)));
  }

  addItem(bookId: number) {
    const items = this._cartList.getValue();
    const exists = items.some((item) => item.bookID === bookId);
    let updateItems: CartItem[] = [];

    if (exists) {
      updateItems = items.map((item) => {
        if (item.bookID !== bookId) return item;
        return { ...item, quantify: item.quantify + 1 };
      });
    } else {
      updateItems = [...items, { bookID: bookId, quantify: 1 }];
    }
    this._cartList.next(updateItems);
  }
  removeItem(bookId: number) {
    const items = this._cartList.getValue();
    let updateItems: CartItem[] = items.filter((item) => {
      if (item.bookID !== bookId) return item;
      return;
    });
    this._cartList.next(updateItems);
  }
  removequantify(bookID: number) {
    const items = this._cartList.getValue();
    const current = items.find((item) => item.bookID === bookID);
    if (!current) return;
    if (current.quantify <= 1) {
      this.removeItem(bookID);
      return;
    }
    const updateItems = items.map((item) => {
      if (item.bookID !== bookID) return item;
      return { ...item, quantify: item.quantify - 1 };
    });
    this._cartList.next(updateItems);
  }
  clearCart() {
    this._cartList.next([]);
  }
}
