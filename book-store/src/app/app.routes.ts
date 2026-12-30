import { Routes } from '@angular/router';
import { BooksPage } from './features/book/pages/books-page/books-page';
import { BookPage } from './features/book/pages/book-page/book-page';
import { NotFound } from './core/pages/not-found/not-found';
import { SearchResults } from './features/book/pages/search-results/search-results';
import { CartPage } from './features/cart/pages/cart-page/cart-page';
import { LoginPage } from './features/auth/pages/login-page/login-page';
import { SignupPage } from './features/auth/pages/signup-page/signup-page';
import { ProfilePage } from './features/auth/pages/profile-page/profile-page';
import { AdminBooksPage } from './features/admin/pages/admin-books-page/admin-books-page';
import { AdminUsersPage } from './features/admin/pages/admin-users-page/admin-users-page';
import { adminGuard } from './core/guards/admin-guard-guard';
import { storeGuard } from './core/guards/store-guard';
import { guestGuard } from './core/guards/guest-guard';
import { profileGuard } from './core/guards/profile-guard';
import { adminLoginGuard } from './core/guards/admin-login-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'books', pathMatch: 'full' },
  { path: 'books', component: BooksPage, canActivate: [storeGuard] },
  { path: 'book/:id', component: BookPage, canActivate: [storeGuard] },
  { path: 'search', component: SearchResults, canActivate: [storeGuard] },
  { path: 'cart', component: CartPage, canActivate: [storeGuard] },
  {
    path: 'auth',
    children: [
      { path: 'login', component: LoginPage, canActivate: [guestGuard] },
      { path: 'signup', component: SignupPage, canActivate: [guestGuard] },
      { path: 'profile', component: ProfilePage, canActivate: [profileGuard] },
    ],
  },
  {
    path: 'admin',
    children: [
      { path: '', pathMatch: 'full', canActivate: [adminLoginGuard], component: LoginPage },
      {
        path: '',
        canActivateChild: [adminGuard],
        children: [
          { path: 'books', component: AdminBooksPage },
          { path: 'users', component: AdminUsersPage },
          { path: 'profile', component: ProfilePage },
        ],
      },
    ],
  },
  { path: '**', component: NotFound },
];
