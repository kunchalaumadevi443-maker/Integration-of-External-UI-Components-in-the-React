import React, { useState } from "react";

// ---------- Simple UI Components ----------
const Card = ({ children }) => (
  <div
    style={{
      border: "1px solid #ccc",
      padding: 16,
      borderRadius: 12,
      marginBottom: 16,
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    }}
  >
    {children}
  </div>
);

const CardTitle = ({ children }) => (
  <h3 style={{ marginBottom: 10 }}>{children}</h3>
);

const Input = (props) => (
  <input
    {...props}
    style={{
      padding: 8,
      borderRadius: 8,
      border: "1px solid #888",
      width: "100%",
    }}
  />
);

const Textarea = (props) => (
  <textarea
    {...props}
    style={{
      padding: 8,
      borderRadius: 8,
      border: "1px solid #888",
      width: "100%",
    }}
  />
);

const Button = ({ children, ...props }) => (
  <button
    {...props}
    style={{
      padding: "8px 12px",
      borderRadius: 8,
      border: "1px solid #444",
      background: "#222",
      color: "white",
      cursor: "pointer",
    }}
  >
    {children}
  </button>
);

const Checkbox = (props) => <input type="checkbox" {...props} />;

// ---------- Main App ----------
export default function MiniApps() {
  // Feedback Form
  const [fbName, setFbName] = useState("");
  const [fbEmail, setFbEmail] = useState("");
  const [fbMsg, setFbMsg] = useState("");
  const [submitted, setSubmitted] = useState(null);

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    setSubmitted({ name: fbName, email: fbEmail, msg: fbMsg });
    setFbName("");
    setFbEmail("");
    setFbMsg("");
  };

  // Slideshow
  const images = [
    "https://picsum.photos/400/200?1",
    "https://picsum.photos/400/200?2",
    "https://picsum.photos/400/200?3",
  ];
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  // Todo List
  const [todoText, setTodoText] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (!todoText.trim()) return;
    setTodos([...todos, { text: todoText, done: false }]);
    setTodoText("");
  };

  const toggleTodo = (i) => {
    setTodos((list) =>
      list.map((t, idx) => (idx === i ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <div style={{ padding: 20 }}>
      {/* Feedback Form */}
      <Card>
        <CardTitle>Feedback Form</CardTitle>
        <form onSubmit={handleFeedbackSubmit} style={{ display: "grid", gap: 8 }}>
          <Input
            placeholder="Name"
            value={fbName}
            onChange={(e) => setFbName(e.target.value)}
          />
          <Input
            placeholder="Email"
            value={fbEmail}
            onChange={(e) => setFbEmail(e.target.value)}
          />
          <Textarea
            placeholder="Feedback"
            value={fbMsg}
            onChange={(e) => setFbMsg(e.target.value)}
          />
          <Button type="submit">Submit</Button>
        </form>

        {submitted && (
          <div style={{ marginTop: 10 }}>
            <p><b>Name:</b> {submitted.name}</p>
            <p><b>Email:</b> {submitted.email}</p>
            <p><b>Feedback:</b> {submitted.msg}</p>
          </div>
        )}
      </Card>

      {/* Image Slideshow */}
      <Card>
        <CardTitle>Image Slideshow</CardTitle>
        <img
          src={images[index]}
          alt="slide"
          style={{ width: "100%", borderRadius: 12 }}
        />
        <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
          <Button onClick={prev}>Previous</Button>
          <Button onClick={next}>Next</Button>
        </div>
      </Card>

      {/* Todo List */}
      <Card>
        <CardTitle>Todo List</CardTitle>
        <div style={{ display: "flex", gap: 10 }}>
          <Input
            placeholder="Add task"
            value={todoText}
            onChange={(e) => setTodoText(e.target.value)}
          />
          <Button onClick={addTodo}>Add</Button>
        </div>

        <ul style={{ marginTop: 10 }}>
          {todos.map((t, i) => (
            <li key={i} style={{ display: "flex", gap: 8, marginBottom: 6 }}>
              <Checkbox
                checked={t.done}
                onChange={() => toggleTodo(i)}
              />
              <span style={{ textDecoration: t.done ? "line-through" : "none" }}>
                {t.text}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
