import React, { use, useState } from 'react'
import TodoApp from './components/TodoApp'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import TodoFilter from './components/TodoFilter'
import Toast from './components/Toast'

const App = () => {
  const [toasts, setToasts] = useState([])
  const [filter, setFilter]= useState('all')
  const [selectedCategory, setSelectedCategory] = ('')
  const [selectedPriority, setSelectedPriority] = ('')

  // Show a toast
  const showToast = (message, type = 'info') => {
    const id = Date.now()
    const newToast = { id, message, type }
    setToasts((prev) => [...prev, newToast])

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3000)
  }

  // Remove a toast manually
  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-sky-900 to-slate-900 p-10 text-white'>
      <Toast toasts={toasts} removeToast={removeToast} />
      <TodoApp />

      <div className='grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto'>
        <TodoForm />
        <div className='flex flex-col gap-6 bg-sky-950 rounded-2xl p-6 overflow-hidden'>
          <TodoFilter />
          <TodoList />
        </div>
      </div>

    </div>
  )
}

export default App
