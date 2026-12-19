import { BrowserRouter, Routes, Route } from "react-router-dom";

import Signup from "../pages/SignUp";
import Login from "../pages/Login";
import Home from "../pages/Home"
import AddTodo from '../pages/AddTodo'
import EditTodo from '../pages/EditTodo'
function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Signup />} />
        
        <Route path="/signup" element={<Signup />} />

        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home/>}/>
        <Route path="/add-todo" element={<AddTodo />} />
        <Route path="/edit-todo/:id" element={<EditTodo/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;