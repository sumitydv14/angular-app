import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IUser } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private userApiURl = 'https://jsonplaceholder.typicode.com/users'
  constructor(private https: HttpClient) { }
  getUsers(): Observable<IUser[]> {
    console.log('Fetching users from API...');
    return this.https.get<IUser[]>(this.userApiURl);
  }
  
}
