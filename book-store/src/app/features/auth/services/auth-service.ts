import { Injectable, inject } from '@angular/core';
import { User, UserDetails } from '../models/user.model';
import { BehaviorSubject } from 'rxjs';
import initialUsers from './users.json';
import { Router } from '@angular/router';
import { CartService } from '../../cart/services/cart-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private router = inject(Router);
  private cartService = inject(CartService);

  private _users: BehaviorSubject<User[]> = new BehaviorSubject<User[]>(initialUsers as User[]);
  users = this._users.asObservable();
  private _currentUser: BehaviorSubject<User | null> = new BehaviorSubject<User | null>(null);
  currentUser = this._currentUser.asObservable();
  private _currentAdmin: BehaviorSubject<User | null> = new BehaviorSubject<User | null>(null);
  currentAdmin = this._currentAdmin.asObservable();

  constructor() {
    const usersStorage = JSON.parse(sessionStorage.getItem('users')!);
    if (usersStorage) this._users.next(usersStorage);
    this._users.subscribe((users) => sessionStorage.setItem('users', JSON.stringify(users)));

    const currentUserStorage = JSON.parse(sessionStorage.getItem('currentUser')!);
    if (currentUserStorage) this._currentUser.next(currentUserStorage);
    this._currentUser.subscribe((user) =>
      sessionStorage.setItem('currentUser', JSON.stringify(user)),
    );
    const currentAdminStorage = JSON.parse(sessionStorage.getItem('currentAdmin')!);
    if (currentAdminStorage) this._currentAdmin.next(currentAdminStorage);
    this._currentAdmin.subscribe((admin) =>
      sessionStorage.setItem('currentAdmin', JSON.stringify(admin)),
    );
  }

  login(username: string, password: string, role: 'admin' | 'customer'): boolean {
    const logUser = this._users
      .getValue()
      .find(
        (user) => user.username === username && user.password === password && user.role === role,
      );
    if (logUser) {
      if (logUser.role === 'customer') {
        this._currentUser.next(logUser);
        this.cartService.clearCart();
      } else this._currentAdmin.next(logUser);
    }
    return logUser !== undefined;
  }
  logout(isAdmin: boolean): void {
    if (!isAdmin) {
      this._currentUser.next(null);
      this.cartService.clearCart();
      this.router.navigate(['/auth/login']);
    } else {
      this._currentAdmin.next(null);
      this.router.navigate(['/admin']);
    }
  }
  addUser(userDetails: UserDetails): boolean {
    const usersValue: User[] = this._users.getValue();
    if (usersValue.some((user) => user.username === userDetails.username)) return false;
    const nextID: number = Math.max(...usersValue.map((u) => u.id), 0) + 1;
    const newUser: User = { ...userDetails, id: nextID, role: 'customer', discount: 0 };
    this._users.next([...usersValue, newUser]);
    this._currentUser.next(newUser);
    this.cartService.clearCart();
    return true;
  }
  updateUser(userDetails: UserDetails, isAdmin: boolean): void {
    const subject = isAdmin ? this._currentAdmin : this._currentUser;
    const current = subject.getValue();
    if (!current) return;
    const updatedUser = { ...current, ...userDetails };
    const usersValue = this._users.getValue();
    this._users.next(usersValue.map((user) => (user.id === current.id ? updatedUser : user)));
    subject.next(updatedUser);
  }
  deleteUser(id: number) {
    const usersValue: User[] = this._users.getValue();
    this._users.next(usersValue.filter((user) => user.id !== id));
  }
  saveUserDiscount(userId: number, discount: number) {
    const usersValue: User[] = this._users.getValue();
    this._users.next(
      usersValue.map((user: User) => {
        if (user.id === userId) return { ...user, discount: discount };
        return user;
      }),
    );
    const current = this._currentUser.getValue();
    if (current?.id === userId) this._currentUser.next({ ...current, discount });
  }
}
