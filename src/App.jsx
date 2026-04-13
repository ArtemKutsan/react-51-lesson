import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import { useSelector } from 'react-redux';

function App() {
  const todos = useSelector((state) => state.todos);

  return (
    <main className="py-12 px-4">
      <div className="max-w-lg mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Список задач
        </h1>
        <TodoForm />
        {todos.length > 0 && <TodoList />}
      </div>
    </main>
  );
}

export default App;
