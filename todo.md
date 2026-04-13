# 📝 Задание 1

## 1. Создание проекта

Создайте новый React проект при помощи **Vite**.

## 2. Установка зависимостей

Установите необходимые зависимости:

```bash
npm i @reduxjs/toolkit react-redux redux
```

## 3. Структура приложения

Удалите лишние файлы из проекта.

Внутри `src` создайте папки:

```
src/
  redux/        ← для Redux файлов
  components/   ← для будущих компонентов
```

## 4. Проверка

Запустите приложение и убедитесь, что всё работает:

```bash
npm run dev
```

---

# 📝 Задание 2 — Создание todosSlice

## 1. Импортируйте необходимые модули

Откройте файл, где будет создаваться slice.  
Импортируйте:

```js
import { createSlice } from '@reduxjs/toolkit';
```

## 2. Определите начальное состояние

Начальное состояние — пустой массив:

```js
const initialState = [];
```

## 3. Создайте slice

Используйте `createSlice`:

- `name: "todos"`
- `initialState`
- `reducers: { ... }`

## 4. Редьюсер addTodo

Добавляет новую задачу:

- принимает `state` и `action`
- добавляет задачу через `state.push(action.payload)`

## 5. Редьюсер toggleTodo

Переключает статус выполнения:

- ищет задачу по `id`
- меняет `completed: true/false`

## 6. Редьюсер deleteTodo

Удаляет задачу:

- использует `filter`
- возвращает массив без задачи с указанным `id`

## 7. Экспортируйте действия

Экспортируйте:

```js
export const { addTodo, toggleTodo, deleteTodo } = todosSlice.actions;
```

## 8. Экспортируйте редьюсер

Экспортируйте:

```js
export default todosSlice.reducer;
```

---

# 📝 Задание 3 — Создание store

## 1. Создайте файл store.js

В папке `redux` создайте файл:

```
src/redux/store.js
```

## 2. Импортируйте configureStore

```js
import { configureStore } from '@reduxjs/toolkit';
```

## 3. Импортируйте редьюсер задач

```js
import todosReducer from './todosSlice';
```

## 4. Создайте хранилище

```js
export const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
});
```

## 5. Экспортируйте store

Store уже экспортирован — можно использовать в приложении.

---

# 📝 Задание 4 — Подключение Redux к React

## 1. Откройте файл index.js

Откройте:

```
src/main.jsx или src/index.jsx
```

## 2. Импортируйте Provider и store

```js
import { Provider } from 'react-redux';
import { store } from './redux/store';
```

## 3. Оберните App в Provider

```jsx
<Provider store={store}>
  <App />
</Provider>
```

## 4. Запустите приложение

Убедитесь, что всё работает:

```bash
npm run dev
```

---

# 📝 Задание 5 — Компонент TodoList

## 1. Импорт React и модулей

Импортируйте:

```js
import React from 'react';
import { useSelector } from 'react-redux';
import TodoItem from './TodoItem';
```

## 2. Создайте компонент TodoList

Используйте `useSelector`, чтобы получить список задач:

```js
const todos = useSelector((state) => state.todos);
```

## 3. Возврат JSX

Отобразите список:

- заголовок
- `ul`
- `map` по задачам
- `TodoItem` для каждой задачи

## 4. Экспорт компонента

```js
export default TodoList;
```

---

# 📝 Задание 6 — Компонент TodoForm

## 1. Создайте файл

Создайте:

```
src/components/TodoForm.js
```

## 2. Импортируйте модули

```js
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../redux/todosSlice';
```

## 3. Создайте компонент TodoForm

Используйте:

- `useState` для текста
- `useDispatch` для отправки действий

## 4. Создайте форму

Форма должна содержать:

- поле ввода
- кнопку добавления

Привяжите:

- `value={text}`
- `onChange`
- `onSubmit`

## 5. Логика добавления задачи

В `handleSubmit`:

- предотвратить перезагрузку
- проверить, что текст не пустой
- отправить `addTodo({ id, text, completed: false })`
- очистить поле

## 6. Экспорт компонента

```js
export default TodoForm;
```

---

# 📝 Задание 7 — Компонент TodoItem

## 1. Создайте файл

Создайте:

```
src/components/TodoItem.js
```

## 2. Импортируйте модули

```js
import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleTodo, deleteTodo } from '../redux/todosSlice';
```

## 3. Создайте компонент TodoItem

Компонент принимает `todo` как проп.

## 4. Разметка задачи

Внутри:

- `li`
- `span` с текстом (зачёркивание, если `completed`)
- кнопка "toggle"
- кнопка "delete"

## 5. Экспорт компонента

```js
export default TodoItem;
```

---

# 📝 Задание 8\* — Стилизация

## 1. Стилизуйте приложение

Используйте модульные стили:

```
TodoItem.module.css
TodoList.module.css
TodoForm.module.css
```

## 2. Проверьте функциональность

Убедитесь, что:

- добавление работает
- переключение работает
- удаление работает
- состояние обновляется корректно
