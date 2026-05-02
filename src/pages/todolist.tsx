import React, { useState } from 'react'
import './todo.css';
const Todo: React.FC = () => {
    const [tasks, setTasks] = useState<string[]>([]);
    const [newTask, setNewTask] = useState<string>('');
    const [isEditing, setIsEditing] = useState< number | null>(null);

    const addTask = () => {

        if(newTask.trim() === '')
            return ;

        if (isEditing !== null) {

            const updatedTasks = [...tasks];
            updatedTasks[isEditing] = newTask;
            setTasks(updatedTasks);
            setIsEditing(null);
        } else {
            setTasks([...tasks, newTask]);
        } 
        setNewTask('');
    }

    const deleteTask = (index: number) => {
        const updatedTasks = tasks.filter((x, i) => i !== index);
        setTasks(updatedTasks)

    }

    const editTask = (index: number) => {
        setNewTask(tasks[index]);
        setIsEditing(index);
    };



    return (
        <div>
            <h1>Todo</h1>
            <p>This is a simple TODO</p>
            <input type="text" placeholder="Enter a task" value={newTask}
                onChange={(e) => setNewTask(e.target.value)} />
            <button onClick={addTask}>{isEditing !== null ? 'Update' : 'Add'}</button>

            <ul style={{ listStyleType: 'none', padding: 0, margin: 0 }}>{tasks.map((task, index) => (
                <li key={index}>
                    <span>{task}</span>
                    <button className="action-button" onClick={() => editTask(index)}>Edit</button>
                    <button className="action-button" onClick={() => deleteTask(index)}>Delete</button>
                
                </li>
            ))}
    
            </ul>
        </div>
    )
}

export default Todo