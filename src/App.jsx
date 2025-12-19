import { useState, useEffect } from "react";

/* ---------- Component A ---------- */
function ComponentA() {
  return <h3>Status is TRUE</h3>;
}

/* ---------- Component B ---------- */
function ComponentB() {
  return <h3>Status is FALSE</h3>;
}

/* ---------- Todo Card ---------- */
function TodoCard({ userId, title, completed }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "10px", margin: "10px 0" }}>
      <p><b>User ID:</b> {userId}</p>
      <p><b>Title:</b> {title}</p>
      <p><b>Status:</b> {completed ? "Completed" : "Pending"}</p>
    </div>
  );
}

/* ---------- Todos List ---------- */
function TodosList() {
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then(res => res.json())
      .then(data => setTodos(data.slice(0, 15)));

    return () => {
      alert("cleanup worked");
    };
  }, []);

  return (
    <div>
      <h2>Todo List</h2>
      {todos.map(todo => (
        <TodoCard
          key={todo.id}
          userId={todo.userId}
          title={todo.title}
          completed={todo.completed}
        />
      ))}
    </div>
  );
}

/* ---------- App ---------- */
function App() {
  const [status, setStatus] = useState(false);
  const [isRed, setIsRed] = useState(true);
  const [showTodos, setShowTodos] = useState(true);

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Assignment</h1>

      {/* STATUS TOGGLE */}
      <button onClick={() => setStatus(!status)}>
        Toggle Status
      </button>
      {status ? <ComponentA /> : <ComponentB />}

      <hr />

      {/* COLOR TOGGLE */}
      <div
        style={{
          width: "200px",
          padding: "20px",
          backgroundColor: isRed ? "red" : "blue",
          color: "white",
          marginBottom: "10px",
        }}
      >
        Color Toggle Box
      </div>
      <button onClick={() => setIsRed(!isRed)}>
        Change Color
      </button>

      <hr />

      {/* UNMOUNT TODOS */}
      <button onClick={() => setShowTodos(false)}>
        Unmount Todos
      </button>

      {showTodos && <TodosList />}
    </div>
  );
}

export default App;
