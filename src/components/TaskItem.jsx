function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">

      {/* Bagian checkbox dan nama tugas */}
      <div className="flex min-w-0 items-center gap-3">

        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="h-5 w-5 shrink-0 cursor-pointer accent-blue-600"
        />

        <span
          className={`wrap-break-word text-sm ${
            task.completed
              ? "text-gray-400 line-through"
              : "text-gray-700"
          }`}
        >
          {task.text}
        </span>

      </div>

      {/* Tombol hapus */}
      <button
        onClick={() => onDelete(task.id)}
        className="shrink-0 rounded-lg px-3 py-2 text-sm font-medium text-red-500 transition hover:bg-red-50"
      >
        Hapus
      </button>

    </div>
  )
}

export default TaskItem
