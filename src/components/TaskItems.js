import React from "react";

const TaskItems = ({ task, toggleDone, deleteTask }) => {
    return (
        <div className="task-item">
            <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleDone(task.id)}
            />
            <span className={task.done ? "done" : ""}>{task.text}</span>
            <button onClick={() => deleteTask(task.id)}>🗑️</button>
        </div>
    );
};

export default TaskItems;