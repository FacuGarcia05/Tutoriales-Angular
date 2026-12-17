export class Model {
  user: string;
  items: TodoItem[];
  constructor() {
    this.user = "Facu";
    this.items = [
      new TodoItem("Comprar flores", false),
      new TodoItem("Comprar zapatos", false),
      new TodoItem("Buscar los boletos", false),
      new TodoItem("Llamar a Jorge", false)
    ];
  }
}
export class TodoItem {
  action: string;
  done: boolean;
  constructor(action: string, done: boolean) {
    this.action = action;
    this.done = done;
  }
}