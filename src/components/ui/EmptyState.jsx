import React from 'react'

const EmptyState = () => {
  return (
    <>
      <div className="flex flex-col items-center justify-center p-8 text-center bg-white rounded-lg border border-dashed border-gray-300">
        <span className="text-4xl mb-2">🎉</span>
        <h3 className="text-gray-900 font-medium">All caught up!</h3>
        <p className="text-gray-500 text-sm mt-1">No tasks waiting in this queue.</p>
      </div>

    </>
  )
}

export default EmptyState
