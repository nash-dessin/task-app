import { useState } from "react";

export const TodoList = () => {
    const [tasks, setTasks] = useState(['Read a novel', 'Buy eggs'])

    const addTasks = () => {
        setTasks([...tasks, "New task"])
    }
return (
    <div>
        <ul>
            {tasks.map((task,index) =>
            <li key={index}>{task}</li>)}
        </ul>
        <button onClick={addTasks}>Add Task</button> 
        
    </div>
)
}

export default TodoList