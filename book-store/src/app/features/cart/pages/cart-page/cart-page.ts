import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { CartItem, CurrentItem } from '../../models/cart-item.model';
import { CartService } from '../../services/cart-service';
import { Subscription } from 'rxjs';
import { BookService } from '../../../book/services/book-service';
import { User } from '../../../auth/models/user.model';
import { AuthService } from '../../../auth/services/auth-service';
import { ItemRow } from '../../components/item-row/item-row';

@Component({
  selector: 'app-cart-page',
  imports: [ItemRow],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.scss',
})
export class CartPage implements OnInit, OnDestroy {
  private cartSertvice = inject(CartService);
  private bookService = inject(BookService);
  private authService = inject(AuthService);

  cartList: CurrentItem[] = [];
  cartSub = new Subscription();
  currentUser: User | null = null;
  currentUserSub = new Subscription();
  subTotal: number = 0;
  cartTotal: number = 0;
  purchaseCompleted: boolean = false;
  ngOnInit(): void {
    this.cartSub = this.cartSertvice.cartList.subscribe((cartList) => {
      this.cartList = cartList.map((item) => {
        const book = this.bookService.getBookByID(item.bookID);
        return {
          title: book?.title ?? 'Book Unavailable',
          quantity: item.quantity,
          price: book?.price ?? 0,
          bookID: item?.bookID ?? 0,
        };
      });
      this.calculate();
    });
    this.currentUserSub = this.authService.currentUser.subscribe((user) => {
      this.currentUser = user;
      this.calculate();
    });
  }
  setSubTotal(): number {
    let sum = 0;
    for (const item of this.cartList) {
      if (item.price === 0) continue;
      sum += item.price * item.quantity;
    }
    return sum;
  }
  handleRemove(id: number) {
    this.cartSertvice.removeItem(id);
  }
  addquantity(id: number) {
    this.cartSertvice.addItem(id);
  }
  removeQuantity(id: number) {
    this.cartSertvice.removeQuantity(id);
  }
  handlepurchase() {
    if (this.cartList.length === 0) return;
    this.cartSertvice.clearCart();
    this.purchaseCompleted = true;
  }
  closeModal() {
    this.purchaseCompleted = false;
  }
  calculate() {
    this.subTotal = this.setSubTotal();
    const discount = this.currentUser?.discount ?? 0;
    this.cartTotal = this.subTotal * (1 - discount / 100);
  }
  ngOnDestroy(): void {
    this.cartSub.unsubscribe();
    this.currentUserSub.unsubscribe();
  }
}
