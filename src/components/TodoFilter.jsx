import React from 'react'

const TodoFilter = ({ filter, setFilter }) => {
  const filters = ['All', 'Active', 'Completed']
  return (
    <div className='p-6 bg-sky-950 rounded-2xl max-w-2xl mx-auto shadow-md'>
      <div className='flex space-x-2 bg-gray-600 p-2 rounded-2xl text-center'>
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`py-2 px-4 font-semibold rounded-xl transition-all duration-300 ${
              filter === f ? 'bg-sky-600 text-white' : 'hover:bg-gray-700'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  )
}

export default TodoFilter
