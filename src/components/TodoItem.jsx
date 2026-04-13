import { useDispatch } from 'react-redux';
import { toggleTodo, deleteTodo } from '../redux/slices/todosSlice';

function TodoItem({ todo }) {
  const dispatch = useDispatch();

  return (
    <li className="flex items-center gap-2 border-b py-2">
      <span className={`flex-1 ${todo.completed ? 'line-through text-gray-400' : ''}`}>
        {todo.text}
      </span>
      <button
        onClick={() => dispatch(toggleTodo(todo.id))}
        className={`px-3 py-1 text-sm rounded text-white ${todo.completed ? 'bg-gray-400 hover:bg-gray-500' : 'bg-blue-500 hover:bg-blue-600'
          }`}
      >
        {!todo.completed ? 'Выполнить' : 'Вернуть'}
      </button>
      <button
        onClick={() => dispatch(deleteTodo(todo.id))}
        className="bg-red-500 text-white px-3 py-1 text-sm rounded hover:bg-red-600"
      >
        Удалить
      </button>
    </li>
  );
}

export default TodoItem;
