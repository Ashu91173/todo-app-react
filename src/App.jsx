import { useState, useEffect } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const storedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    setTodos(storedTodos);
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (input.trim() === "") return;
    if (editIndex !== null) {
      const newTodos = [...todos];
      newTodos[editIndex] = input;
      setTodos(newTodos);
      setEditIndex(null);
    } else {
      setTodos([...todos, input]);
    }
    setInput("");
  };

  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  const editTodo = (index) => {
    setInput(todos[index]);
    setEditIndex(index);
  };

  const clearAll = () => {
    setTodos([]);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gradient-to-r from-purple-400 via-pink-300 to-yellow-200 p-6">
      <h1 className="text-5xl font-bold mb-8 text-white drop-shadow-lg">
        Todo App
      </h1>

      {/* Input Section */}
      <div className="flex mb-6 gap-3 w-full max-w-lg">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add your todo..."
          className="flex-1 p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-pink-400 shadow-md"
        />
        <button
          onClick={addTodo}
          className={`px-6 py-4 rounded-lg font-semibold text-white shadow-md transition-transform transform hover:scale-105 ${
            editIndex !== null
              ? "bg-yellow-500 hover:bg-yellow-600"
              : "bg-pink-500 hover:bg-pink-600"
          }`}
        >
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </div>

      {/* Todo List */}
      <ul className="w-full max-w-lg">
        {todos.length === 0 && (
          <p className="text-white text-center text-lg">No todos yet!</p>
        )}
        {todos.map((todo, index) => (
          <li
            key={index}
            className="flex justify-between items-center bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg mb-4 transition-transform transform hover:scale-105"
          >
            <span className="break-words">{todo}</span>
            <div className="flex gap-4">
              <button
                onClick={() => editTodo(index)}
                className="text-yellow-500 hover:text-yellow-700 font-bold text-lg"
                title="Edit"
              >
                ✏️
              </button>
              <button
                onClick={() => deleteTodo(index)}
                className="text-red-500 hover:text-red-700 font-bold text-lg"
                title="Delete"
              >
                ❌
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Clear All */}
      {todos.length > 0 && (
        <button
          onClick={clearAll}
          className="mt-6 bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-xl font-semibold shadow-md transition-transform transform hover:scale-105"
        >
          Clear All
        </button>
      )}
    </div>
  );
}

export default App;