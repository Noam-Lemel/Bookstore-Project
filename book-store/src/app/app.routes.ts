import { Routes } from '@angular/router';
import { BooksPage } from './feachers/book/pages/books-page/books-page';
import { BookPage } from './feachers/book/pages/book-page/book-page';
import { NotFound } from './core/pages/not-found/not-found';
import { SearchResults } from './feachers/book/pages/search-results/search-results';
import { CartPage } from './feachers/cart/pages/cart-page/cart-page';
import { LoginPage } from './feachers/auth/pages/login-page/login-page';

export const routes: Routes = [
    {path:'',redirectTo:'books',pathMatch:'full'},
    {path:'books', component:BooksPage},
    {path:'book/:id',component:BookPage},
    {path:'search',component:SearchResults},
    {path:'cart',component:CartPage},
    {path:'auth/login',component:LoginPage},
    {path:'**',component:NotFound}
];
