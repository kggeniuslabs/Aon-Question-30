import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Design UI", status: "todo" },
    { id: 2, title: "Build Components", status: "inprogress" },
    { id: 3, title: "Deploy App", status: "completed" },
  ]);

  const [newTask, setNewTask] = useState("");
  const [draggedTask, setDraggedTask] = useState(null);
  const [error, setError] = useState("");

  // Add Task
  const handleAddTask = () => {
    if (!newTask.trim()){
      setError("Enter a task");
      return;
    }

    const duplicate = tasks.some(
      (task) => task.title.toLowerCase()===newTask.toLowerCase()
    );

      if (duplicate){
        setError("Task already exists");
        return;
      } 

    const newItem = {
      id: Date.now(),
      title: newTask,
      status: "todo",
    };

    setTasks([...tasks, newItem]);
    setNewTask("");
    setError("");
  };

  const handleDelete = (id) => {
    const updated = tasks.filter((task) => task.id !== id);
    setTasks(updated);
  };

  // Drag Start
  const handleDragStart = (task) => {
    setDraggedTask(task);
  };

  // Drag Over
  const handleDragOver = (e) => {
    e.preventDefault(); // Important!
  };

  // Drop
  const handleDrop = (status) => {
    if (!draggedTask) return;

    const order ={
      todo: 1,
      inprogress: 2,
      completed: 3,
    };

    if(order[status]< order[draggedTask.status]){
      return;
    }

    const updatedTasks = tasks.map((task) =>
      task.id === draggedTask.id
        ? { ...task, status }
        : task
    );

    setTasks(updatedTasks);
    setDraggedTask(null);
  };

  // Render tasks by column
  const renderTasks = (status) => {
    return tasks
      .filter((task) => task.status === status)
      .map((task) => (
        <div
          key={task.id}
          className="task-card"
          draggable
          onDragStart={() => handleDragStart(task)}
        >
          {task.title}
          <button 
            className="delete-btn"
            onClick={() => handleDelete(task.id)}>
            ❌
          </button>
        </div>
      ));
  };

  return (
    <div className="board-container">
      <h1>Task Management</h1>

      {/* Add Task */}
      <div className="add-task">
        <input
          type="text"
          placeholder="Enter new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={handleAddTask}>Add</button>
      </div>

      {/* Error Message */}
      {error && <div className="error">{error}</div>}

      {/* Board */}
      <div className="board">
        
        {/* To Do */}
        <div
          className="column"
          onDragOver={handleDragOver}
          onDrop={() => handleDrop("todo")}
        >
          <h2>To Do</h2>
          {renderTasks("todo")}
        </div>

        {/* In Progress */}
        <div
          className="column"
          onDragOver={handleDragOver}
          onDrop={() => handleDrop("inprogress")}
        >
          <h2>In Progress</h2>
          {renderTasks("inprogress")}
        </div>

        {/* Completed */}
        <div
          className="column"
          onDragOver={handleDragOver}
          onDrop={() => handleDrop("completed")}
        >
          <h2>Completed</h2>
          {renderTasks("completed")}
        </div>

      </div>
    </div>
  );
}

export default App;