
import { useState } from 'react'

export default function TodoItem({ todo, onDelete, onToggle, onEdit }) {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(todo.text)

  const handleSave = () => {
    if (editValue.trim()) {
      onEdit(todo.id, editValue.trim())
    }
    setIsEditing(false)
  }

  return (
    <li className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-3 py-2">
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
        className="w-4 h-4 accent-blue-500 cursor-pointer"
      />
      {isEditing ? (
        <>
          <input
            type="text"
            value={editValue}
            onChange={e => setEditValue(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleSave() }}
            autoFocus
            className="flex-1 border border-blue-300 rounded px-2 py-0.5 text-sm focus:outline-none"
          />
          <button onClick={handleSave} className="text-blue-500 text-xs hover:underline">저장</button>
          <button onClick={() => setIsEditing(false)} className="text-gray-400 text-xs hover:underline">취소</button>
        </>
      ) : (
        <>
          <span className={`flex-1 text-sm ${todo.done ? 'line-through text-gray-400' : 'text-gray-700'}`}>
            {todo.text}
          </span>
          <button onClick={() => setIsEditing(true)} className="text-gray-400 text-xs hover:text-blue-500">수정</button>
          <button onClick={() => onDelete(todo.id)} className="text-gray-400 text-xs hover:text-red-500">삭제</button>
        </>
      )}
    </li>
  )
}