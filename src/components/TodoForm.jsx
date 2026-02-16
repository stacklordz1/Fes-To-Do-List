import { Book } from 'lucide-react'
import { priority, category } from './utils/data'

const TodoForm = () => {
  return (
    <div className='bg-sky-950 rounded-2xl p-6  shadow-md'>
      {/* Header */}
      <div className='mb-8'>
        <div className='flex gap-2 items-center text-2xl font-bold'>
          <div className='bg-gradient-to-r from-slate-600 to-sky-600 rounded-xl p-2'>
            <Book />
          </div>
          <h1>Task</h1>
        </div>
      </div>

      {/* Title input */}
      <div className='mb-4'>
        <label className='block mb-2 font-semibold'>Add Title</label>
        <input
          type="text"
          placeholder='Write a Task'
          className='w-full bg-slate-600 py-2 px-4 rounded-xl focus:outline-none text-lg placeholder:text-white'
        />
      </div>

      {/* Priority select */}
      <div className='mb-4'>
        <label className='block mb-2 font-semibold'>Priority</label>
        <select className='w-full py-2 px-4 bg-slate-600 rounded-xl focus:outline-none text-lg'>
          <option>Select Priority</option>
          {priority.map((p, index) => (
            <option key={index}>{p}</option>
          ))}
        </select>
      </div>

      {/* Category select */}
      <div className='mb-4'>
        <label className='block mb-2 font-semibold'>Category</label>
        <select className='w-full py-2 px-4 bg-slate-600 rounded-xl focus:outline-none text-lg'>
          <option>Select Category</option>
          {category.map((c, index) => (
            <option key={index}>{c}</option>
          ))}
        </select>
      </div>

      {/* Date input */}
      <div className='mb-4'>
        <label className='block mb-2 font-semibold'>Date</label>
        <input
          type="date"
          className='w-full bg-slate-600 py-2 px-4 rounded-xl focus:outline-none text-lg'
        />
      </div>

      {/* Buttons */}
      <div className='flex gap-4'>
        <button className='px-6 py-3 rounded-2xl font-semibold bg-gradient-to-l from-slate-700 to-sky-700 hover:from-slate-600 hover:to-sky-600 transition-all duration-300'>
          Add Task
        </button>
        <button className='px-6 py-3 border-2 rounded-2xl border-gray-600 hover:bg-gray-800 hover:border-gray-400 transition-all duration-300'>
          Cancel
        </button>
      </div>
    </div>
  )
}

export default TodoForm
