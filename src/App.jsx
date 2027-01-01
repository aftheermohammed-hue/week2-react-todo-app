import { useState, useEffect } from 'react';

function App() {

  // Store tasks
  const [tasks, setTasks] = useState([]);

  // Store input text
  const [taskInput, setTaskInput] = useState("");

  // Add a new task
  async function addTask() {

  if (taskInput.trim() === "") {
    return;
  }

  const response = await fetch("http://localhost:3000/todos", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: taskInput
    })
  });

  const newTask = await response.json();

  setTasks([...tasks, {
    ...newTask,
    text: newTask.title
  }]);

  setTaskInput("");
}
 
  // Complete or undo a task
  async function completeTask(id) {

  const currentTask = tasks.find((task) => task.id === id);

  const response = await fetch(`http://localhost:3000/todos/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      completed: !currentTask.completed
    })
  });

  const updatedTask = await response.json();

  setTasks(
    tasks.map((task) =>
      task.id === id
        ? { ...task, completed: updatedTask.completed }
        : task
    )
  );
}

  // Edit an existing task
async function editTask(id) {

  const currentTask = tasks.find((task) => task.id === id);

  const newText = prompt("Edit your task:", currentTask.text);

  if (newText !== null && newText.trim() !== "") {

    const response = await fetch(`http://localhost:3000/todos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title: newText.trim()
      })
    });

    const updatedTask = await response.json();

    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, text: updatedTask.title }
          : task
      )
    );
  }
}

  
  // DELETE FUNCTION
  //-----------------------

  // async = allow us to the backend request
  // fetch = send the request to Nestjs
  async function deleteTask(id) {
  
    await fetch(`http://localhost:3000/todos/${id}`, {
      method: "DELETE"
    });

    setTasks(
      tasks.filter((task) => task.id !== id)
    );
  }
 
  
  useEffect(() => {

  async function getTasks() {

    const response = await fetch("http://localhost:3000/todos");

    const data = await response.json();

    setTasks(data.map((task) => ({
      ...task,
      text: task.title
    })));

  }

  getTasks();

   }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Main container */}
      <div className="mx-auto max-w-lg rounded-xl bg-white p-6 shadow-lg">

        {/* App title */}
        <h1 className="mb-6 text-center text-3xl font-bold !text-blue-600">
          My To-Do App
        </h1>

        {/* Input section */}
        <div className="flex flex-col gap-3 sm:flex-row">

          <input
            type="text"
            placeholder="Enter your task..."
            value={taskInput}
            onChange={(event) => setTaskInput(event.target.value)}
            className="flex-1 rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500 text-black"

          />

          <button
            onClick={addTask}
            className="rounded-lg bg-blue-600 px-5 text-white py-3 font-bold "
          >
            Add
          </button>

        </div>

        {/* Display tasks */}
        <ul className="mt-5">

          {tasks.map((task) => (

            <li
              key={task.id}
              className="mb-3 flex items-center justify-between gap-2 rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
            >

              <span 
              className="flex-1 break-words text-gray-800"
              style={{
                textDecoration: task.completed ? "line-through" : "none"
              }}
              >
                {task.text}
              </span>

              {/* Complete button */}
              <button
                onClick={() => completeTask(task.id)}
                className="rounded bg-green-700 px-3 py-2 text-white"
              >
                {task.completed ? "Undo" : "Complete"}
              </button>

              {/* Edit button */}
              <button
                onClick={() => editTask(task.id)}
                className="rounded bg-yellow-500 px-3 py-2 text-white"
              >
                Edit
              </button>
              <button
                  onClick={() => deleteTask(task.id)}
                   className="rounded bg-red-600 px-3 py-2 text-white"
              >
                  Delete
                </button>

            </li>

          ))}

        </ul>

      </div>

    </div>
  );
}

export default App;
