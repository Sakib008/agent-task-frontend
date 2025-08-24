import { Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Home from "./Home";
import Task from "./Task";

function App() {
  return (
   <div>
    <Header/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/task" element={<Task />} />
    </Routes>

   </div>
  );
}

export default App;
