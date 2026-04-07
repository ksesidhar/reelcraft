import { BrowserRouter, Routes, Route } from "react-router-dom";
import Splash from "./pages/Splash";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Creators from "./pages/Creators";
import CreatorDetail from "./pages/CreatorDetail";
import Book from "./pages/Book";
import Videos from "./pages/Videos";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/home" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/creators" element={<Creators />} />
        <Route path="/creator/:id" element={<CreatorDetail />} />
        <Route path="/book/:id" element={<Book />} />
        <Route path="/videos" element={<Videos />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;



