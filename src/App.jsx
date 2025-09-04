import "./App.css";
import AddToDo from "./components/AddToDo";
import TodoList from "./components/TodoList";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<TodoList />} />
        <Route path="/add" element={<AddToDo />} />
      </Routes>
    </>
  );
}

export default App;
