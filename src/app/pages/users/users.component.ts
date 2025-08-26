import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { IUser } from '../../models/user.model';
import { Store } from '@ngrx/store';
import { UserState } from '../../state/users.reducer';
import { loadUsers } from '../../state/users.actions';
import { CommonModule, NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, NgIf, NgFor],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent implements OnInit {

  users$: Observable<IUser[]>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>
  constructor(private store: Store<{users: UserState}>){
    this.users$ = this.store.select((state) => state?.users?.users);
    this.loading$ = this.store.select((state) => state?.users?.loading);
    this.error$ = this.store.select((state) => state?.users?.error);
  }

  ngOnInit(): void {
    this.store.dispatch(loadUsers());
  }

  loadUsers(): void {
    console.log("loaduser1")
   this.store.dispatch(loadUsers());
  }
}
