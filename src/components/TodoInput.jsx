import { useState } from 'react'

export default function TodoInput({ onAdd }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  const handleAdd = () => {
    if (!value.trim()) {
      setError('할 일을 입력해주세요.')
      return
    }
    onAdd(value.trim())
    setValue('')
    setError('')
  }

  return (
    <div className="mb-4">
      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={e => { setValue(e.target.value); setError('') }}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          placeholder="할 일을 입력하세요"
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600"
        >
          추가
        </button>
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  )
}