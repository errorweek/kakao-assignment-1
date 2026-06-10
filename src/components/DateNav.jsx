const fmt = (date) =>
  date.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' })

const addDays = (date, n) => {
  const d = new Date(date)
  d.setDate(d.getDate() + n)
  return d
}

export default function DateNav({ selectedDate, onChange }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <button
        onClick={() => onChange(addDays(selectedDate, -1))}
        className="px-3 py-1 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 text-sm"
      >
        ◀
      </button>
      <span className="text-sm font-medium text-gray-700">{fmt(selectedDate)}</span>
      <button
        onClick={() => onChange(addDays(selectedDate, 1))}
        className="px-3 py-1 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 text-sm"
      >
        ▶
      </button>
    </div>
  )
}