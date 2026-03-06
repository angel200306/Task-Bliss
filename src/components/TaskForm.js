import React, { useState } from "react";

const TaskForm = ({ addTask }) => {
    const [taskText, setTaskText] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!taskText.trim()) return;
        addTask(taskText);
        setTaskText("");
    };

    return (
        <form onSubmit={handleSubmit} className="task-form">
            <input
                type="text"
                placeholder="Add new task..."
                value={taskText}
                onChange={(e) => setTaskText(e.target.value)}
            />
            <button type="submit">Add</button>
        </form>
    );
};

export default TaskForm;