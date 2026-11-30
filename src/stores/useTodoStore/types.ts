export interface TodoTask {
  id: string;
  title: string;
  done: boolean;
  createdAt: number;
}

export interface TodoStore {
  tasks: TodoTask[];
  open: boolean;
  setOpen: (open: boolean) => void;
  addTask: (title: string) => void;
  renameTask: (id: string, title: string) => void;
  toggleTask: (id: string) => void;
  removeTask: (id: string) => void;
  moveTask: (fromId: string, toId: string) => void;
}
