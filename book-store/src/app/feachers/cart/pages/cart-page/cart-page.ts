import { Component, OnDestroy, OnInit } from '@angular/core';
import { CartItem, CurrentItem } from '../../models/cart-item.model';
import { CartService } from '../../services/cart-service';
import { Subscription } from 'rxjs';
import { BookService } from '../../../book/services/book-service';

@Component({
  selector: 'app-cart-page',
  imports: [],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.scss',
})
export class CartPage implements OnInit,OnDestroy {
  cartSub=new Subscription();
  cartList:CurrentItem[]=[];
  cartTotal:number=0;
  purchaseCompleted:boolean=false;

  constructor(private cartSertvice:CartService,private bookService:BookService){}
  ngOnInit(): void {
    this.cartSub=this.cartSertvice.cartList.subscribe((cartList)=>{
      this.cartList=cartList.map(item=>{
        const book=this.bookService.getBookByID(item.bookID);
        return {title:book?.title??'Book Unavailable',quantify:item.quantify,price:book?.price??0,bookID:item?.bookID??0};
      })
      this.cartTotal=this.setCartTotal();
    });
  }
  ngOnDestroy(): void {
    this.cartSub.unsubscribe();
  }
  setCartTotal():number{
    let sum=0;
    for(const item of this.cartList){
      if(item.price===0) continue;
      sum+=item.price*item.quantify;
    }
    return sum;
  }
  handleRemove(id:number){
    this.cartSertvice.removeItem(id);
  }
  addquantify(id:number){
    this.cartSertvice.addItem(id);
  }
  removequantify(id:number){
    this.cartSertvice.removequantify(id);
  }
  handlepurchase(){
    if(this.cartList.length===0)return;
    this.cartSertvice.clearCart();
    this.purchaseCompleted=true;
  }
  closeModal(){
    this.purchaseCompleted=false;
  }
}
