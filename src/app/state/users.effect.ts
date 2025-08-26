import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { UsersService } from "../services/users.service";
import { loadUsers, loadUsersFailure, loadUsersSuccess } from './users.actions';
import { catchError, map, mergeMap, of, tap } from "rxjs";

@Injectable()
export class UsersEffects {
  private actions$ = inject(Actions); // ✅ Use Angular's inject function (Angular 16+)
  private userService = inject(UsersService);
    constructor() {
      console.log('UsersEffects initialized:', this.actions$);
      if (!this.actions$) {
        throw new Error('NgRx Actions service is not injected properly.');
      }
    }

    loadUsers$ = createEffect(() => 
        this.actions$.pipe(
            tap(action => console.log('Action received:', action)), // Log incoming actions
            ofType(loadUsers),
            mergeMap(() => 
                this.userService.getUsers().pipe(
                  tap(action => console.log('Effect received action:', action)),
                    map(users => loadUsersSuccess({ users })),
                    catchError(error => {
                     return of(loadUsersFailure({ error: error.message }))})
                )
            )
        )
    );
}
