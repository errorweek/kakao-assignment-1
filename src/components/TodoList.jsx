import TodoItem from './TodoItem'

export default function TodoList({ todos, onDelete, onToggle, onEdit }) {
  if (todos.length === 0) {
    return <p className="text-center text-gray-400 text-sm mt-10">할 일이 없어요.</p>
  }
  return (
    <ul className="space-y-2">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}