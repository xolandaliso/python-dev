export default function EventCard({ event }) {
    const date = new Date(`${event.date}T00:00:00`)
      .toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })
      .replace(",", "")
    const distances = event.distances
      .map((d) => `${Number(d.distance_km)} km`)
      .join(", ")
  
    // The whole card links to the official entry page, if there is one
    const Card = event.entry_url ? "a" : "div"
    const link = event.entry_url
      ? { href: event.entry_url, target: "_blank", rel: "noreferrer" }
      : {}
  
    return (
      <Card className="card" {...link}>
        {event.image && <img src={event.image} alt="" />}
        <div className="card-body">
          <h3>{event.name}</h3>
          <ul className="meta">
            <li>{date}</li>
            <li>{distances}</li>
            <li>{event.location}</li>
          </ul>
        </div>
      </Card>
    )
  }