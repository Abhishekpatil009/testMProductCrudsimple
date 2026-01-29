const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let todos = [];
let id = 1;

// GET all todos
app.get("/todos", (req, res) => {
  res.json(todos);
});

// ADD todo
app.post("/todos", (req, res) => {
  const newTodo = { id: id++, text: req.body.text };
  todos.push(newTodo);
  res.json(newTodo);
});

// UPDATE todo
app.put("/todos/:id", (req, res) => {
  const todoId = Number(req.params.id);
  todos = todos.map(todo =>
    todo.id === todoId ? { ...todo, text: req.body.text } : todo
  );
  res.json({ message: "Updated" });
});

// DELETE todo
app.delete("/todos/:id", (req, res) => {
  const todoId = Number(req.params.id);
  todos = todos.filter(todo => todo.id !== todoId);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
