import { useState, useEffect } from 'react'
import DateNav from './components/DateNav'
import TodoInput from './components/TodoInput'
import TodoFilter from './components/TodoFilter'
import TodoList from './components/TodoList'

const toDateKey = (date) => date.toISOString().slice(0, 10)

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  })
  const [filter, setFilter] = useState('all')
  const [selectedDate, setSelectedDate] = useState(new Date())

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const dateKey = toDateKey(selectedDate)

  const addTodo = (text) => {
    setTodos(prev => [...prev, {
      id: Date.now(),
      text,
      done: false,
      date: dateKey,
    }])
  }

  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(t => t.id !== id))
  }

  const toggleTodo = (id) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
  }

  const editTodo = (id, newText) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text: newText } : t))
  }

  const filtered = todos
    .filter(t => t.date === dateKey)
    .filter(t => {
      if (filter === 'active') return !t.done
      if (filter === 'done') return t.done
      return true
    })

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center py-10 px-4">
      <div className="w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">Todo</h1>
        <DateNav selectedDate={selectedDate} onChange={setSelectedDate} />
        <TodoInput onAdd={addTodo} />
        <TodoFilter filter={filter} onChange={setFilter} />
        <TodoList
          todos={filtered}
          onDelete={deleteTodo}
          onToggle={toggleTodo}
          onEdit={editTodo}
        />
      </div>
    </div>
  )
}