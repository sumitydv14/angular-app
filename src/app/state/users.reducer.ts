import { createReducer, on } from "@ngrx/store";
import { loadUsers, loadUsersSuccess, loadUsersFailure } from "./users.actions";
import { IUser } from "../models/user.model";

export interface UserState {
    users: IUser[];
    loading: boolean;
    error: string | null
}

export const initialState: UserState ={
    users: [],
    loading: false,
    error: null
}

export const userReducer = createReducer(
    initialState,
    on(loadUsers, (state) => ({...state, loading: true })),
    on(loadUsersSuccess, (state, {users}) => ({ ...state, users, loading: false })),
    on(loadUsersFailure, (state, {error}) => ({ ...state, error, loading: false })),
);