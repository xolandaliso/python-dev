import { useEffect, useState } from "react"
import EventCard from "./EventCard"
import TrailCard from "./TrailCard"
import hero from "./assets/cape-town-hero.webp"
import "./App.css"
import Reveal from "./Reveal"
import useFetch from "./useFetch"
export default function App() {
  const { data: events, status } = useFetch("/api/events/")
  const { data: trails, status: trailStatus } = useFetch("/api/trails/")

  return (
    <>
      <header className="nav">
        <a className="logo" href="/">TrailHub</a>
        <nav>
          <a href="#races">Races</a>
          <a href="#hikes">Hikes</a>
          <span>My activity</span>
        </nav>
        <span className="signin">Sign in</span>
      </header>

      <section className="hero">
        <img src={hero} alt="Two hikers on a coastal trail with Lion's Head and Table Mountain ahead" />
        <div className="hero-text">
          <h1>Find your next<br />Cape Town<br />adventure</h1>
          <div className="actions">
            <a className="button primary" href="#races">Browse races</a>
            <a className="button" href="#hikes">Explore hikes</a>
          </div>
        </div>
      </section>

      <main>
        <section id="races" className="section">
          <h2>Upcoming races</h2>
          {status === "loading" && <p>Loading races...</p>}
          {status === "error" && <p>Could not load races. Refresh the page to try again.</p>}
          {status === "ready" && events.length === 0 && <p>No upcoming races yet.</p>}
          <div className="grid">
            {events.map((event, i) => (
              <Reveal key={event.id} delay={(i % 3) * 120}>
                <EventCard event={event} />
              </Reveal>
            ))}
          </div>
        </section>

        <section id="hikes" className="section">
          <h2>Explore hikes</h2>
          {trailStatus === "loading" && <p>Loading trails...</p>}
          {trailStatus === "error" && <p>Could not load trails. Refresh the page to try again.</p>}
          {trailStatus === "ready" && trails.length === 0 && <p>No trails yet.</p>}
          <div className="grid">
            {trails.map((trail, i) => (
              <Reveal key={trail.id} delay={(i % 3) * 120}>
                <TrailCard trail={trail} />
              </Reveal>
            ))}
          </div>
        </section>
      </main>
    </>
  )
}