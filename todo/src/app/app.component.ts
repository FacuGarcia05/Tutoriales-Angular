import { Component } from "@angular/core";
import { Model, TodoItem } from "./model";

@Component({
  selector: "todo-app",
  templateUrl: "app.component.html"
})
export class AppComponent {
  model = new Model();

  getName(): string {
    return this.model.user;
  }

  getTodoItems(): TodoItem[] {
    return this.model.items;
  }

  addItem(newItem: string): void {
    const action = newItem.trim();
    if (action.length > 0) {
      this.model.items.push(new TodoItem(action, false));
    }
  }
}