import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Flashcards from "./pages/Flashcards"
import Login from "./pages/Login"
import Stats from "./pages/Stats"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flashcards" element={<Flashcards />} />
        <Route path="/login" element={<Login />} />
        <Route path="/stats" element={<Stats />} />
      </Routes>
    </BrowserRouter>
  )
}