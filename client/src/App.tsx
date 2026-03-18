import './App.css';
import Todo from './Todo';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { addTodo, deleteTodo, editTodo, checkTodo } from './store/todosSlice';
import type { Todo } from './store/todosSlice';

const App = () => {
  const dispatch = useAppDispatch();
  const todos = useAppSelector((state) => state.todos.todos);

  const addTodoHandler = (event: React.FormEvent) => {
    event.preventDefault()
    const { title } = event.target as HTMLFormElement;
    if (title) {
      const data: Todo = {
        id: Date.now(),
        title: title.value,
        isDone: false
      }
      dispatch(addTodo(data));
      title.value = '';
    }
  }

  const deleteTodoGandler = (todoIndex: number) => {
      dispatch(deleteTodo(todoIndex));
  }

  const editTodoHandler = (todoIndex: number, newTitle: string) => {
    dispatch(editTodo({ todoIndex, newTitle }));
  }

  const checkHandler = (todoIndex: number) => {
    dispatch(checkTodo(todoIndex));
  }

  return (
    <div className="content">
      <form onSubmit={addTodoHandler}>
        <input type="text" name="title" placeholder="New task" id="title" required />
        <button type="submit">Add</button>
      </form>
      <div className="todo-table-wrap">
        <table className="todo-table">
          <caption className="todo-table-caption">Task list</caption>
          <tbody>
            {todos.map((todo, i) => (
              <Todo
                key={todo.title + i}
                todo={todo}
                editTodoHandler={editTodoHandler}
                deleteTodoGandler={deleteTodoGandler}
                checkHandler={checkHandler}
                index={i}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default App;
