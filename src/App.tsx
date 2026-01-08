import { useState, useEffect } from 'react'

// タスクの型を定義
type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputText, setInputText] = useState("");
// 1. 【読み込み】を先に書く！アプリ起動時にまず倉庫を見る
useEffect(() => {
  const saved = localStorage.getItem("my-todo-tasks");
  if (saved) {
    setTodos(JSON.parse(saved));
  }
}, []); // 空の[]は「最初の一回だけ」という意味

// 2. 【保存】を後に書く！中身がある時だけ保存するようにガードをかける
useEffect(() => {
  // todosが空じゃない時だけ保存する（これで初期化時の消去を防ぐ）
  if (todos.length > 0) {
    localStorage.setItem("my-todo-tasks", JSON.stringify(todos));
  }
}, [todos]);  // タスクを追加する
  
  const addTodo = () => {
    if (inputText === "") return;
    const newTodo: Todo = {
      id: Date.now(), // 現在時刻をIDにする（重ならないように）
      text: inputText,
      completed: false
    };
    setTodos([...todos, newTodo]);
    setInputText("");
  };

  // 完了・未完了を切り替える
  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // タスクを消す
  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "0 auto", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: "1.5rem", borderBottom: "2px solid #333" }}>📝 脳内整理タスク</h1>
      
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input 
          type="text" 
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="今やるべきことは？"
          style={{ flex: 1, padding: "8px" }}
        />
        <button onClick={addTodo} style={{ cursor: "pointer" }}>追加</button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map(todo => (
          <li key={todo.id} style={{ 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "space-between",
            padding: "10px",
            borderBottom: "1px solid #eee",
            backgroundColor: todo.completed ? "#f9f9f9" : "white"
          }}>
            <span 
              onClick={() => toggleTodo(todo.id)}
              style={{ 
                flex: 1, 
                cursor: "pointer",
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? "#aaa" : "#333"
              }}
            >
              {todo.completed ? "✅ " : "⬜ "} {todo.text}
            </span>
            <button onClick={() => deleteTodo(todo.id)} style={{ color: "red", border: "none", background: "none", cursor: "pointer" }}>
              削除
            </button>
          </li>
        ))}
      </ul>

      <div style={{ marginTop: "20px", fontSize: "0.8rem", color: "#666" }}>
        残りのタスク: {todos.filter(t => !t.completed).length} 件
      </div>
      
    </div>
  )
}

export default App

