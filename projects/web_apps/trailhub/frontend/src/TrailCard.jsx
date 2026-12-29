import { Link } from "react-router"
export default function TrailCard({ trail }) {
    return (
      <Link className="card" to={`/trails/${trail.id}`}>
        {trail.image && <img src={trail.image} alt="" />}
        <div className="card-body">
          <h3>{trail.name}</h3>
          <ul className="meta">
            <li>{trail.difficulty_display}</li>
            <li>{Number(trail.distance_km)} km</li>
            <li>{trail.area}</li>
          </ul>
        </div>
      </Link>
    )
  }