import { useDispatch } from 'react-redux';
import { toggleTodo, deleteTodo } from '../redux/slices/todosSlice';

function TodoItem({ todo }) {
  const dispatch = useDispatch();

  return (
    <li className="flex items-center justify-between border-b py-2">
      <span
        onClick={() => dispatch(toggleTodo(todo.id))}
        className={`flex-1 cursor-pointer ${todo.completed ? 'line-through text-gray-400' : ''}`}
      >
        {todo.text}
      </span>
      <button
        onClick={() => dispatch(deleteTodo(todo.id))}
        className="ml-2 text-red-500 hover:text-red-700"
      >
        Удалить
      </button>
    </li>
  );
}

export default TodoItem;
