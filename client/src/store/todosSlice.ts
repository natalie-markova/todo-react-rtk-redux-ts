import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Todo = {
  id: number;
  title: string;
  isDone: boolean;
}

type TodoState = {
  todos: Todo[];
}

const initialState: TodoState = {
  todos: []
}

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<Todo>) => {
      state.todos.push(action.payload);
    },
    deleteTodo: (state, action: PayloadAction<number>) => {
      state.todos = state.todos.filter((todo, index) => index !== action.payload);
    },
    editTodo: (state, action: PayloadAction<{ todoIndex: number; newTitle: string }>) => {
      const todo = state.todos[action.payload.todoIndex];
      if (todo) {
        todo.title = action.payload.newTitle;
      }
    },
    checkTodo: (state, action: PayloadAction<number>) => {
      const todo = state.todos[action.payload];
      if (todo) {
        todo.isDone = !todo.isDone;
      }
    }
  }
});

export const { addTodo, deleteTodo, editTodo, checkTodo } = todosSlice.actions;
export default todosSlice.reducer;
