import React from 'react'

const TodoApp = () => {
  return (
    <div className="mb-10">
      {/* Header */}
      <div className='text-center p-10'>
        <h1 className='text-5xl md:text-7xl font-bold mb-3'>
          Plan<span className='text-2xl'>📑</span>
          <span className='text-sky-400'>ora</span>
        </h1>

        <p className='text-gray-400 md:text-xl text-lg font-serif italic'>
          Where plans turn into progress, Organize Your Day
        </p>
      </div>

      {/* Stats card */}
      <div className='max-w-2xl mx-auto bg-sky-950 p-6 rounded-2xl shadow-lg'>
        <h2 className='text-start text-lg font-semibold mb-4 text-white'>
          Progress Overview
        </h2>

        {/* Progress bar */}
        <div className='w-full h-3 bg-slate-600 rounded-full overflow-hidden'>
          <div className='h-full bg-gradient-to-r from-sky-400 to-sky-600 w-1/2 transition-all duration-500 ease-in-out' />
        </div>
      </div>
    </div>
  )
}

export default TodoApp
