import { Link, useParams } from "react-router"
import useFetch from "./useFetch"
import TrailMap from "./TrailMap"

export default function TrailPage() {
  const { id } = useParams()
  const { data: trail, status } = useFetch(`/api/trails/${id}/`)

  return (
    <main className="trail-page">
      <Link to="/">← Back home</Link>
      {status === "loading" && <p>Loading trail...</p>}
      {status === "error" && <p>Could not load this trail.</p>}
      {status === "ready" && (
        <>
          <h1>{trail.name}</h1>
          <p>{trail.difficulty_display} | {Number(trail.distance_km)} km | {trail.area}</p>
          <div className="trail-layout">
            <div>
              {trail.image && <img className="trail-photo" src={trail.image} alt="" />}
              <p>{trail.description}</p>
            </div>
            {trail.gpx_file && <div><TrailMap url={trail.gpx_file} /></div>}
          </div>
        </>
      )}
    </main>
  )
}