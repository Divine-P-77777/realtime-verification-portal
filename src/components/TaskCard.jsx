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


            <div className='bg-white border border-gray-200 shadow-sm rounded-lg p-4 flex flex-col gap-3 cursor-grab hover:shadow-md transition-shadow w-full h-auto"'>

                <div className='flex justify-between items-center gap-8'>
                    <div className="text-xs text-gray-500 font-medium">{task.id}</div>
                    <div className="text-[10px] font-bold px-2 py-1 bg-blue-50 text-blue-600 rounded">{task.status}</div>
                </div>

                <div>
                    <h2 className="text-sm font-medium text-gray-800">{task.title}</h2>

                </div>

                <div className='flex items-center gap-2 mt-2'>
                    {task.status !== 'APPROVED' &&
                        <button disabled={isOffline} className='text-black bg-green-100 px-2 py-1 rounded-lg' onClick={() => handleUpdate(task.id, 'APPROVED')}>
                            Approve
                        </button>
                    }
                    {task.status !== 'REJECTED' &&
                        <button disabled={isOffline} className='text-black bg-red-100 px-2 py-1 rounded-lg' onClick={() => handleUpdate(task.id, 'REJECTED')}>
                            Reject
                        </button>
                    }

                </div>


            </div>
        </>

    )
}

export default TaskCard
