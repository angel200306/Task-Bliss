import React, {useState, useEffect} from 'react'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'
import TaskStats from "./components/TaskStats";
import ProgressBar from "./components/ProgressBar";

function App() {
    const [tasks, setTasks] = useState([])

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("tasks"));
        if (saved) setTasks(saved);
    }, []);

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const addTask = (text) => {
        setTasks([
            ...tasks,
            { id: Date.now(), text: text, done: false },
        ]);
    };

    const toggleDone = (id) => {
        setTasks(
            tasks.map((task) =>
                task.id === id ? { ...task, done: !task.done } : task
            )
        );
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter((task) => task.id !== id));
    };

    const tasksByDate = tasks.reduce((acc, task) => {
        const date = new Date(task.id).toLocaleDateString();
        if (!acc[date]) acc[date] = 0;
        acc[date]++;
        return acc;
    }, {});

    const total = tasks.length;
    const completed = tasks.filter((t) => t.done).length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    return (
        <div className="app">
            <h1>Task Planer</h1>
            <TaskStats tasks={tasks} />
            <ProgressBar percent={percent} />
            <TaskForm addTask={addTask} />
            <TaskList
                tasks={tasks}
                toggleDone={toggleDone}
                deleteTask={deleteTask}
            />
        </div>
    );
}

export default App