import { useEffect, useState } from "react"

export default function App() {
  const [events, setEvents] = useState([])
  const [status, setStatus] = useState("loading")

  useEffect(() => {
    fetch("/api/events/")
      .then((res) => {
        if (!res.ok) throw new Error(res.status)
        return res.json()
      })
      .then((data) => {
        setEvents(data)
        setStatus("ready")
      })
      .catch(() => setStatus("error"))
  }, [])

  if (status === "loading") return <p>Loading races...</p>
  if (status === "error") return <p>Could not load races.</p>

  return (
    <main>
      <h1>Upcoming races</h1>
      <ul>
        {events.map((event) => (
          <li key={event.id}>
            {event.name}, {event.date}, {event.location}
            {" "}({event.distances.map((d) => `${Number(d.distance_km)} km`).join(", ")})
          </li>
        ))}
      </ul>
    </main>
  )
}