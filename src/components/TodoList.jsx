import { Funnel } from 'lucide-react'
import React from 'react'

const TodoList = () => {
  return (
    <div className='overflow-y-scroll'>
      <div className='text-center '>
        <div className='  mt-10 mb-6 bg-gradient-to-tr p-2 rounded-2xl from-slate-600 to-sky-600 inline-block'>
          <Funnel className='w-14 h-14'/>
        </div>
        <p className='mb-2 text-xl font-bold tracking-wide'>No Entries</p>
        <p className='text-xl font-bold tracking-wide'>Start by adding Your First task</p>
      </div>
    </div>
  )
}

export default TodoList
