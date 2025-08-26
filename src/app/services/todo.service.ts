import { Injectable } from '@angular/core';
import { Todo } from '../models/todo.model';


@Injectable()
export class TodoService {

  todos: Todo[]= []

  getTodos(): Todo[] {
    return this.todos;
  }

  addTodo(title:string) {
    const newTodo = {
      id: Date.now(),
      title,
      completed: false
    }
    this.todos.push(newTodo);
  }

  toggleTodo(id: number) {
    const todo = this.todos.find((todo) => todo.id === id);
    if(todo) {
      todo.completed = !todo.completed;
    }
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter((todo) => todo.id !== id);
  }

  clearCompleted() {
    this.todos = this.todos.filter((todo) => !todo.completed)
  }

 }
