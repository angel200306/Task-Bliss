import React from "react";
import TaskItems from "./TaskItems";

const TaskList = ({ tasks, toggleDone, deleteTask }) => {
    return (
        <div className="task-list">
            {tasks.map((task) => (
                <TaskItems
                    key={task.id}
                    task={task}
                    toggleDone={toggleDone}
                    deleteTask={deleteTask}
                />
            ))}
        </div>
    );
};

export default TaskList;