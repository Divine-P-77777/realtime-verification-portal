import React from 'react'

const TaskCard = ({ task, handleStatusUpdate, isOffline }) => {

    const handleUpdate = (taskId, newStatus) => {

        const userConfirmed = window.confirm("Are you sure you want to update this task?");
        if (userConfirmed) {
            handleStatusUpdate(taskId, newStatus);
        }
    }
    return (
        <>


            <article className='bg-white border border-gray-200 shadow-sm rounded-lg p-4 flex flex-col gap-3 cursor-grab hover:shadow-lg hover:-translate-y-1 transition-all duration-200 w-full'>

                <div className='flex justify-between items-center gap-8'>
                    <div className="text-xs text-gray-500 font-medium">{task.id}</div>
                    <div className="text-[10px] font-bold px-2 py-1 bg-blue-50 text-blue-600 rounded">{task.status}</div>
                </div>

                <div>
                    <h2 className="text-sm font-medium text-gray-800">{task.title}</h2>

                </div>

                <div className='flex items-center gap-2 mt-2'>
                    {task.status !== 'APPROVED' && task.status !== 'REJECTED' && (
                        <div className='flex items-center gap-2 mt-2'>

                            <div className="relative group flex justify-center">
                                <span className={isOffline ? "cursor-not-allowed" : ""}>
                                    <button
                                        aria-label={`Approve task ${task.title}`}
                                        disabled={isOffline}
                                        className={`bg-emerald-100 text-emerald-800 hover:bg-emerald-200 hover:scale-105 transition-all px-3 py-1.5 rounded-lg text-sm font-medium disabled:opacity-50 ${isOffline ? 'pointer-events-none' : ''}`}
                                        onClick={() => handleUpdate(task.id, 'APPROVED')}
                                    >
                                        Approve
                                    </button>
                                </span>

                                {isOffline && (
                                    <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-gray-900 text-white text-xs rounded-md py-1.5 px-3 pointer-events-none whitespace-nowrap shadow-lg">
                                        Offline - Reconnecting...
                                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                                    </div>
                                )}
                            </div>


                            <div className="relative group flex justify-center">
                                <span className={isOffline ? "cursor-not-allowed" : ""}>
                                    <button
                                        aria-label={`Reject task ${task.title}`}
                                        disabled={isOffline}
                                        className={`bg-rose-100 text-rose-800 hover:bg-rose-200 hover:scale-105 transition-all px-3 py-1.5 rounded-lg text-sm font-medium disabled:opacity-50 ${isOffline ? 'pointer-events-none' : ''}`}
                                        onClick={() => handleUpdate(task.id, 'REJECTED')}
                                    >
                                        Reject
                                    </button>
                                </span>


                                {isOffline && (
                                    <div className="absolute bottom-full mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-gray-900 text-white text-xs rounded-md py-1.5 px-3 pointer-events-none whitespace-nowrap shadow-lg">
                                        Offline - Reconnecting...
                                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                                    </div>
                                )}
                            </div>

                        </div>
                    )}


                </div>


            </article>
        </>

    )
}

export default TaskCard
