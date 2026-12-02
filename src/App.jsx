import { useState, useEffect } from 'react'
import TaskItem from './components/TaskItem'

function App() {

  // Menyimpan data tugas
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks')

    return savedTasks ? JSON.parse(savedTasks) : []
  })

  // Menyimpan isi input
  const [taskText, setTaskText] = useState('')

  // Menyimpan filter yang dipilih
  const [currentFilter, setCurrentFilter] = useState('all')

  // Menyimpan pesan error
  const [error, setError] = useState('')


  // Menyimpan data tugas ke localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])


  // Menambahkan tugas
  function handleAddTask(e) {
    e.preventDefault()

    if (taskText.trim() === '') {
      setError('Tugas tidak boleh kosong!')
      return
    }

    const newTask = {
      id: Date.now(),
      text: taskText.trim(),
      completed: false,
    }

    setTasks([...tasks, newTask])
    setTaskText('')
    setError('')
  }


  // Mengubah status tugas
  function handleToggleTask(id) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        return {
          ...task,
          completed: !task.completed,
        }
      }

      return task
    })

    setTasks(updatedTasks)
  }


  // Menghapus tugas
  function handleDeleteTask(id) {
    const updatedTasks = tasks.filter((task) => {
      return task.id !== id
    })

    setTasks(updatedTasks)
  }


  // Menghapus semua tugas
  function handleClearTasks() {
    setTasks([])
  }


  // Menentukan tugas yang ditampilkan
  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === 'active') {
      return !task.completed
    }

    if (currentFilter === 'completed') {
      return task.completed
    }

    return true
  })


  // Menghitung jumlah tugas
  const activeCount = tasks.filter((task) => {
    return !task.completed
  }).length

  const completedCount = tasks.filter((task) => {
    return task.completed
  }).length


  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">

      <div className="mx-auto max-w-2xl">

        {/* Judul aplikasi */}
        <div className="mb-8 text-center">

          <h1 className="text-3xl font-bold text-gray-800">
            My To-Do List
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Organize your tasks and get things done.
          </p>

        </div>


        {/* Form tambah tugas */}
        <form
          onSubmit={handleAddTask}
          className="mb-6 rounded-xl bg-white p-5 shadow-sm"
        >

          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Tambahkan Tugas
          </label>

          <div className="flex gap-2">

            <input
              type="text"
              value={taskText}
              onChange={(e) => {
                setTaskText(e.target.value)

                if (e.target.value.trim() !== '') {
                  setError('')
                }
              }}
              placeholder="Masukkan tugas baru..."
              className="min-w-0 flex-1 rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Tambah
            </button>

          </div>

          {error && (
            <p className="mt-2 text-sm text-red-500">
              {error}
            </p>
          )}

        </form>


        {/* Informasi jumlah tugas */}
        <div className="mb-5 grid grid-cols-2 gap-3">

          <div className="rounded-xl bg-white p-4 shadow-sm">

            <p className="text-sm text-gray-500">
              Tugas Aktif
            </p>

            <p className="mt-1 text-2xl font-bold text-blue-600">
              {activeCount}
            </p>

          </div>

          <div className="rounded-xl bg-white p-4 shadow-sm">

            <p className="text-sm text-gray-500">
              Tugas Selesai
            </p>

            <p className="mt-1 text-2xl font-bold text-green-600">
              {completedCount}
            </p>

          </div>

        </div>


        {/* Filter tugas */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

          <div className="flex gap-2">

            <button
              type="button"
              onClick={() => setCurrentFilter('all')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                currentFilter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-200'
              }`}
            >
              Semua
            </button>

            <button
              type="button"
              onClick={() => setCurrentFilter('active')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                currentFilter === 'active'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-200'
              }`}
            >
              Aktif
            </button>

            <button
              type="button"
              onClick={() => setCurrentFilter('completed')}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                currentFilter === 'completed'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-200'
              }`}
            >
              Selesai
            </button>

          </div>

          <button
            type="button"
            onClick={handleClearTasks}
            disabled={tasks.length === 0}
            className="text-sm font-medium text-red-500 transition hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Hapus Semua
          </button>

        </div>


        {/* Daftar tugas */}
        <div className="space-y-3">

          {filteredTasks.length === 0 ? (

            <div className="rounded-xl bg-white px-4 py-10 text-center shadow-sm">

              <p className="text-sm text-gray-400">
                {tasks.length === 0
                  ? 'Belum ada tugas'
                  : 'Tidak ada tugas pada kategori ini.'}
              </p>

            </div>

          ) : (

            filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={handleToggleTask}
                onDelete={handleDeleteTask}
              />
            ))

          )}

        </div>

      </div>

    </div>
  )
}

export default App
