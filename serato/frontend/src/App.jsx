import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);

  const fetchTodos = async () => {
    const res = await axios.get("http://localhost:5000/todos");
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`http://localhost:5000/todos/${editId}`, { text });
      setEditId(null);
    } else {
      await axios.post("http://localhost:5000/todos", { text });
    }

    setText("");
    fetchTodos();
  };

  const handleEdit = (todo) => {
    setText(todo.text);
    setEditId(todo.id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/todos/${id}`);
    fetchTodos();
  };

  return (
    <div style={{
      width: "100vw",
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f4f6fb",
      fontFamily: "Arial"
    }}>
      <div style={{
        width: "750px",
        padding: "35px",
        borderRadius: "18px",
        background: "#ffffff",
        boxShadow: "0 15px 35px rgba(0,0,0,0.15)"
      }}>
        <h2 style={{
          textAlign: "center",
          fontSize: "30px",
          marginBottom: "25px",
          color: "#111"
        }}>
          📝 Todo CRUD App
        </h2>

        <form onSubmit={handleSubmit} style={{
          display: "flex",
          gap: "14px",
          marginBottom: "25px"
        }}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter todo..."
            required
            style={{
              flex: 1,
              padding: "16px",
              fontSize: "18px",
              borderRadius: "10px",
              border: "1px solid #ccc",
              outline: "none",
              color: "#111",
              background: "#fff"
            }}
          />

          <button
            type="submit"
            style={{
              padding: "16px 24px",
              fontSize: "18px",
              borderRadius: "10px",
              border: "none",
              background: "#4f46e5",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            {editId ? "Update" : "Add"}
          </button>
        </form>

        <ul style={{ padding: 0, margin: 0 }}>
          {todos.map((todo) => (
            <li key={todo.id} style={{
              listStyle: "none",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px 18px",
              marginBottom: "12px",
              borderRadius: "12px",
              border: "1px solid #ddd",
              background: "#f9fafb",
              fontSize: "18px"
            }}>
              <span style={{ color: "#111", fontWeight: "500" }}>
                {todo.text}
              </span>

              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={() => handleEdit(todo)}
                  style={{
                    padding: "10px 16px",
                    fontSize: "16px",
                    borderRadius: "10px",
                    border: "none",
                    background: "#f59e0b",
                    color: "white",
                    fontWeight: "bold",
                    cursor: "pointer"
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(todo.id)}
                  style={{
                    padding: "10px 16px",
                    fontSize: "16px",
                    borderRadius: "10px",
                    border: "none",
                    background: "#ef4444",
                    color: "white",
                    fontWeight: "bold",
                    cursor: "pointer"
                  }}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
