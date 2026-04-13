import './App.css';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  return (
    <main className="py-8">
      <div className="container max-w-4xl prose">
        <h1>React Todo с Redux Toolkit</h1>
        <TodoForm />
        <TodoList />
      </div>
    </main>
  );
}

export default App;
