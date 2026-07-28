import React from 'react'
import TaskCard from './TaskCard'
import EmptyState from './ui/EmptyState'

const Column = ({ type, tasks, handleStatusUpdate, isOffline }) => {

  const bgColors = {
    'PENDING': 'bg-blue-500',
    'IN PROGRESS': 'bg-yellow-500',
    'COMPLETED': 'bg-green-500'
  };

  const textColors = {
    'PENDING': 'text-blue-500',
    'IN PROGRESS': 'text-yellow-500',
    'COMPLETED': 'text-green-500'
  };

  return (
    <div className="flex flex-col gap-4 bg-gray-100 rounded-xl p-4 w-[320px] shrink-0">
      <div>
        <h1 className={`${textColors[type]} flex items-center justify-between font-semibold  pb-2 border-b border-gray-200`}>{type} <span
          className={`${bgColors[type] || 'bg-gray-500'} text-white px-2 py-0.5 rounded-full text-xs`}
        >
          {tasks.length}
        </span></h1>
      </div>

      <div className='flex flex-col gap-2'>
        {tasks.length === 0 ? (
          <EmptyState />
        ) : (
          tasks.map((item) => <TaskCard key={item.id} task={item} handleStatusUpdate={handleStatusUpdate} isOffline={isOffline} />)
        )}
      </div>


    </div>
  )
}

export default Column
