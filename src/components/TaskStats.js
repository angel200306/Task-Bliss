import React from "react";

const TaskStats = ({ tasks }) => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.done).length;
    const active = total - completed;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    return (
        <div className="task-stats">
            <p>📊 All tasks: {total}</p>
            <p>✅ Done: {completed}</p>
            <p>⏳ Active: {active}</p>
            <p>📈 Done: {percent}%</p>
        </div>
    );
};

export default TaskStats;