import { Injectable } from '@angular/core';
import { User, UserDetails } from '../models/user.model';
import { BehaviorSubject } from 'rxjs';
import initialUsers from './users.json';
import { Router } from '@angular/router';
import { CartService } from '../../cart/services/cart-service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private _users: BehaviorSubject<User[]> = new BehaviorSubject<User[]>(initialUsers as User[]);
  users = this._users.asObservable();
  private _currentUser: BehaviorSubject<User | null> = new BehaviorSubject<User | null>(null);
  currentUser = this._currentUser.asObservable();

  constructor(private router: Router, private cartService:CartService) {
    const usersStorage = JSON.parse(sessionStorage.getItem('users')!);
    if (usersStorage) this._users.next(usersStorage);
    this._users.subscribe((users) => sessionStorage.setItem('users', JSON.stringify(users)));

    const currentUserStorage = JSON.parse(sessionStorage.getItem('currentUser')!);
    if (currentUserStorage) this._currentUser.next(currentUserStorage);
    this._currentUser.subscribe((user) =>
      sessionStorage.setItem('currentUser', JSON.stringify(user)),
    );
  }

  login(username: string, password: string, role: 'admin' | 'customer'): boolean {
    const logUser = this._users
      .getValue()
      .find(
        (user) => user.username === username && user.password === password && user.role === role,
      );
    if (logUser) {
      this._currentUser.next(logUser);
      this.cartService.clearCart();
    }
    return logUser !== undefined;
  }
  logout(): void {
    const logUser = this._currentUser.getValue();
    this._currentUser.next(null);
    this.cartService.clearCart();
    if (logUser?.role === 'admin') this.router.navigate(['/admin']);
    else this.router.navigate(['/auth/login']);
  }
  addUser(userDetails: UserDetails): boolean {
    const usersValue: User[] = this._users.getValue();
    if (usersValue.some((user) => user.username === userDetails.username)) return false;
    const nextID: number = Math.max(...usersValue.map((u) => u.id), 0) + 1;
    const newUser: User = { ...userDetails, id: nextID, role: 'customer', discount: 0 };
    this._users.next([...usersValue, newUser]);
    this._currentUser.next(newUser);
    return true;
  }
  updateUser(userDetails: UserDetails): void {
    const current = this._currentUser.getValue();
    if (!current) return;
    const updatedUser = { ...current, ...userDetails };
    const usersValue = this._users.getValue();
    this._users.next(usersValue.map((user) => (user.id === current.id ? updatedUser : user)));
    this._currentUser.next(updatedUser);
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
  }
}
