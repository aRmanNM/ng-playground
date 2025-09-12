import { Component, OnInit } from '@angular/core';
import { Todo } from './interfaces/todo';
import { TodoStoreService } from './providers/todo-store.service';
import { FormsModule } from "@angular/forms";
import { TodoService } from './providers/todo.service';

@Component({
  standalone: true,
  imports: [FormsModule],
  providers: [TodoStoreService, TodoService],
  selector: 'app-ods',
  template: `
  <div>
  <input type="text" [(ngModel)]="newTodoDesc" />
  <button (click)="addTodo()">add</button>
</div>
@for(todo of todos; track todo.id) {
  <p>
    <input
      type="checkbox"
      [checked]="todo.completed"
      (change)="toggleTodo(todo)"
    />
    @if(todo.completed) {
      <del>{{ todo.description }} </del>
    }
    @if(!todo.completed) {
      <span>{{ todo.description }} </span>
    }
    <button (click)=removeTodo(todo)>delete</button>
  </p>
}
  `
})

export class ODSComponent implements OnInit {
  newTodoDesc: string = '';
  todos: Todo[] = [];

  constructor(public todoStore: TodoStoreService) { }

  ngOnInit() {
    this.todoStore.todos$.subscribe((res) => {
      this.todos = res;
    });
  }

  addTodo(): void {
    const todo: Todo = {
      completed: false,
      description: this.newTodoDesc,
      id: this.todos.length,
    };

    this.todoStore.addTodo(todo);
  }

  toggleTodo(todo: Todo): void {
    todo.completed = !todo.completed;
    this.todoStore.toggleTodo(todo);
  }

  removeTodo(todo: Todo): void {
    this.todoStore.deleteTodo(todo);
  }
}
