'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

export default function TodoClientView({
  initialTodos,
  initialFilter,
  initialSearch,
}: {
  initialTodos: Todo[];
  initialFilter: string;
  initialSearch: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [newTitle, setNewTitle] = useState('');
  const [search, setSearch] = useState(initialSearch);

  useEffect(() => {
    setTodos(initialTodos);
  }, [initialTodos]);

  const updateURL = (filterValue: string, searchValue: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (filterValue && filterValue !== 'all') params.set('filter', filterValue);
    else params.delete('filter');
    if (searchValue) params.set('search', searchValue);
    else params.delete('search');
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleAddTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTitle }),
    });
    if (res.ok) {
      setNewTitle('');
      router.refresh();
    }
  };

  const handleToggleTodo = async (id: number, currentCompleted: boolean) => {
    const res = await fetch(`/api/todos?id=${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !currentCompleted }),
    });
    if (res.ok) router.refresh();
  };

  const handleDeleteTodo = async (id: number) => {
    if (!confirm('정말 삭제하시겠습니까?')) return;
    const res = await fetch(`/api/todos?id=${id}`, { method: 'DELETE' });
    if (res.ok) router.refresh();
  };

  return (
    <main className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md text-black">
      <h1 className="text-2xl font-bold text-center mb-6 text-indigo-600">Todo List</h1>
      <div className="mb-4">
        <input
          type="text"
          placeholder="할 일 검색..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); updateURL(initialFilter, e.target.value); }}
          className="w-full px-3 py-2 border rounded-md bg-white text-black focus:outline-indigo-500"
        />
      </div>
      <form onSubmit={handleAddTodo} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="새로운 할 일을 입력하세요"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          className="flex-1 px-3 py-2 border rounded-md bg-white text-black focus:outline-indigo-500"
        />
        <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition">추가</button>
      </form>
      <div className="flex justify-center gap-2 mb-4 text-sm">
        {['all', 'active', 'completed'].map((type) => (
          <button
            key={type}
            onClick={() => handleFilterClick(type)}
            className={`px-3 py-1 rounded-full border ${initialFilter === type ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600'}`}
          >
            {type === 'all' ? '전체' : type === 'active' ? '해야할 일' : '완료됨'}
          </button>
        ))}
      </div>
      <ul className="space-y-2">
        {todos.length === 0 ? <p className="text-center text-gray-500 py-4">할 일이 없습니다.</p> : todos.map((todo) => (
          <li key={todo.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <input type="checkbox" checked={todo.completed} onChange={() => handleToggleTodo(todo.id, todo.completed)} className="w-4 h-4" />
              <span className={`truncate ${todo.completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>{todo.title}</span>
            </div>
            <button onClick={() => handleDeleteTodo(todo.id)} className="text-sm text-red-600 hover:underline ml-2">삭제</button>
          </li>
        ))}
      </ul>
    </main>
  );
  function handleFilterClick(filterVal: string) { updateURL(filterVal, search); }
}