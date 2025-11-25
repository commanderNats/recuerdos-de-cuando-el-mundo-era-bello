import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import './App.css'

import NavBar from "./components/big_components/NavBar"
import ProfilePage from "./pages/ProfilePage";
import HomePage from "./pages/HomePage";
import MoviesPage from "./pages/MoviesPage";


function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/my-profile" element={<ProfilePage />} />
        <Route path="/movies" element={<MoviesPage/>} />
      </Routes>
    </Router>
  )
}

export default App
