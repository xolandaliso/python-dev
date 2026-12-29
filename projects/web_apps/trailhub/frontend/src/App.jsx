import { Link, Route, Routes } from "react-router"
import HomePage from "./HomePage"
import TrailPage from "./TrailPage"
import "./App.css"

export default function App() {
  return (
    <>
      <header className="nav">
        <Link className="logo" to="/">TrailHub</Link>
        <nav>
          <a href="/#races">Races</a>
          <a href="/#hikes">Hikes</a>
          <span>My activity</span>
        </nav>
        <span className="signin">Sign in</span>
      </header>

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/trails/:id" element={<TrailPage />} />
      </Routes>
    </>
  )
}