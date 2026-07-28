import React from 'react'
import { useState, useEffect, useRef } from 'react'
import Column from './components/Column'
import LoadingSpinner from './components/ui/LoadingSpinner'


const WorkflowEngine = () => {
    const [task, setTask] = useState([
        { id: 1, title: 'Task Alpha', status: 'PENDING' },
        { id: 2, title: 'Task Alpha 2', status: 'PENDING' },
        { id: 3, title: 'Task Alpha 3', status: 'IN_PROGRESS' },
        { id: 4, title: 'Task Alpha 4', status: 'APPROVED' },
    ])
    const [isloading, setLoading] = useState(true)
    const [isOffline, setOffline] = useState(false)


    const ws = useRef(null);
    const retryDelay = useRef(1000);



    // WebSocket's Logics
    useEffect(() => {
        const connectWebSocket = () => {
            const socket = new WebSocket('wss://ws.postman-echo.com/raw');
            ws.current = socket;

            ws.current.onopen = () => {
                console.log('WebSocket Connected');
                setLoading(false);
                setOffline(false);
                retryDelay.current = 1000;
            };

            ws.current.onmessage = (event) => {
                console.log("2. Received message from server:", event.data);
                try {
                    const data = JSON.parse(event.data);

                    if (data.type === 'STATUS_UPDATE') {
                        console.log("[Analytics] Task status mutated via WebSocket", data);

                        setTask((prevTasks) => {
                            return prevTasks.map((task) => {
                                if (task.id === data.taskId) {
                                    console.log("3. Updating task in state!");
                                    return { ...task, status: data.newStatus };
                                }
                                return task;
                            });
                        });
                    }
                } catch (err) {
                    console.log("Ignored non-JSON message:", event.data);
                }
            };

            ws.current.onclose = () => {
                console.log('WebSocket Disconnected');
                setOffline(true);
                // Exponential backoff
                console.log(`Reconnecting in ${retryDelay.current / 1000} seconds...`);

                setTimeout(() => {
                    retryDelay.current = retryDelay.current * 2;
                    connectWebSocket();
                }, retryDelay.current);
            };
        };

        connectWebSocket();

        return () => {
            if (ws.current) {
                ws.current.close();
            }
        };
    }, []);



    const handleStatusUpdate = (taskId, newStatus) => {
        if (ws.current && ws.current.readyState === WebSocket.OPEN) {
            const payload = {
                type: 'STATUS_UPDATE',
                taskId: taskId,
                newStatus: newStatus
            };
            console.log("1. Sending payload:", payload);
            ws.current.send(JSON.stringify(payload));
        } else {
            console.error("Socket is NOT open. ReadyState:", ws.current?.readyState);
        }
    }



    const pendingtask = task.filter(data => data.status === 'PENDING')
    const progresstask = task.filter(data => data.status === 'IN_PROGRESS')
    const completedtask = task.filter(data => data.status === 'APPROVED' || data.status === 'REJECTED')



    return (
        <>
            {isloading && <LoadingSpinner />}
            <main className="min-h-screen bg-gray-50 p-8 flex flex-col">
                <div className="flex flex-col md:flex-row md:justify-center items-center md:items-start gap-6 overflow-x-auto pb-4 w-full">

                    <Column type="PENDING" tasks={pendingtask} handleStatusUpdate={handleStatusUpdate} isOffline={isOffline} />
                    <Column type="IN PROGRESS" tasks={progresstask} handleStatusUpdate={handleStatusUpdate} isOffline={isOffline} />
                    <Column type="COMPLETED" tasks={completedtask} handleStatusUpdate={handleStatusUpdate} isOffline={isOffline} />

                </div>

            </main>
        </>
    )
}

export default WorkflowEngine
