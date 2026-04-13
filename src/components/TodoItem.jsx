import { useDispatch } from 'react-redux';
import { Button } from 'antd';
import { toggleTodo, deleteTodo } from '../redux/slices/todosSlice';

function TodoItem({ todo }) {
  const dispatch = useDispatch();

  return (
    <li className="flex items-center gap-2 py-3 px-1">
      <span
        className={`flex-1 text-base ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
          }`}
      >
        {todo.text}
      </span>
      <Button
        onClick={() => dispatch(toggleTodo(todo.id))}
        size="small"
        type="primary"
        className="rounded-md!"
      >
        {!todo.completed ? 'Выполнить' : 'Вернуть'}
      </Button>
      <Button
        onClick={() => dispatch(deleteTodo(todo.id))}
        size="small"
        danger
        className="rounded-md!"
      >
        Удалить
      </Button>
    </li>
  );
}

export default TodoItem;
