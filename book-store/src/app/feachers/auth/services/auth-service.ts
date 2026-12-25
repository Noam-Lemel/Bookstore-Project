import { Injectable } from '@angular/core';
import { User } from '../models/user.model';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private _users:BehaviorSubject<User[]>=new BehaviorSubject<User[]>([
    {id:1,username:'noamal',password:'1234',role:'costumer'}
  ]);
  users=this._users.asObservable();
  private _currentUser:BehaviorSubject<User|null>=new BehaviorSubject<User|null>(null);
  currentUser=this._currentUser.asObservable();

  login(username:string,password:string):boolean{
    const logUser=this._users.getValue().find(user=>
      user.username===username && user.password===password);
    if(logUser)
      this._currentUser.next(logUser);
    return logUser!==undefined;
  }
  logout(){
    this._currentUser.next(null);
  }
}
