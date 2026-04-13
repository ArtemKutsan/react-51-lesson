import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Button, Input } from 'antd';
import { addTodo } from '../redux/slices/todosSlice';

function TodoForm() {
  const [text, setText] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (text.trim()) {
      dispatch(addTodo(text.trim()));
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-4">
      <Input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Добавить задачу..."
        size="large"
        className="rounded-xl!"
      />
      <Button
        type="primary"
        htmlType="submit"
        block
        size="large"
        className="rounded-xl!"
      >
        Добавить
      </Button>
    </form>
  );
}

export default TodoForm;
