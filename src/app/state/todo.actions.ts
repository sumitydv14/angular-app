import { createAction, props } from '@ngrx/store';
import { Todo } from '../models/todo.model';

export const addTodo = createAction(
    '[Todo] Add Todo',
    props<{todo: Todo}>()
);

export const deleteTodo = createAction(
    '[Todo] delete Todo',
    props<{id: number}>()
)

export const toggleTodo = createAction(
    '[Todo] toggle Todo',
    props<{id: number}>()
)

export const clearCompleted = createAction(
    '[Todo] clear completed Todo',
)