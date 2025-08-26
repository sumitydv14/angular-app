import { Component } from '@angular/core';
import { Todo } from '../../models/todo.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { selectAllTodos } from '../../state/todo.selectors';
import { addTodo, toggleTodo, deleteTodo, clearCompleted} from '../../state/todo.actions';
import { Router } from '@angular/router';

@Component({
  selector: 'app-todo',
  imports: [FormsModule, CommonModule],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css',
})
export class TodoComponent {
  todos$: Observable<Todo[]>;
  newTodo = '';

   constructor(private store: Store, private router: Router){
      this.todos$ = this.store.select(selectAllTodos)
   }

   addTodo() {
    if(this.newTodo.trim()){
      const todo: Todo = {
        id: Date.now(),
        title: this.newTodo,
        completed: false,
      };
      this.store.dispatch(addTodo({todo}))
      this.newTodo ='';

    }
   }

   toggleTodo(id: number) {
     this.store.dispatch(toggleTodo({id}))
   }

   deleteTodo(id: number) {
    this.store.dispatch(deleteTodo({id}))
   }

   clearCompleted() {
    this.store.dispatch(clearCompleted())
   }
   
   trackById(index: number, item: any) {
    return item.id;
  }

  goToBlogPage() {
    console.log('Navigating to blog page');
   this.router.navigate(['blog'])
  }

}
