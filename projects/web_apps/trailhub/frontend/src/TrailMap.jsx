import { useEffect, useRef, useState } from "react"
import * as maplibregl from "maplibre-gl"
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url"
import "maplibre-gl/dist/maplibre-gl.css"

maplibregl.setWorkerUrl(workerUrl)

// Keyless Esri imagery is for local testing. Use an API key before going live.
const IMAGERY = "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
const TERRAIN = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"

const style = {
  version: 8,
  sources: {
    satellite: {
      type: "raster",
      tiles: [IMAGERY],
      tileSize: 256,
      maxzoom: 18,
      attribution: "Tiles © Esri, Maxar, Earthstar Geographics, and the GIS User Community",
    },
    dem: {
      type: "raster-dem",
      tiles: [TERRAIN],
      encoding: "terrarium",
      tileSize: 256,
      maxzoom: 15,
      attribution: "Elevation: Terrain Tiles on AWS (Mapzen)",
    },
    // Hillshade gets its own elevation source, as MapLibre prefers
    shade: {
      type: "raster-dem",
      tiles: [TERRAIN],
      encoding: "terrarium",
      tileSize: 256,
      maxzoom: 15,
    },
  },
  layers: [
    { id: "satellite", type: "raster", source: "satellite" },
    { id: "hillshade", type: "hillshade", source: "shade", paint: { "hillshade-exaggeration": 0.25 } },
  ],
  sky: {
    "sky-color": "#88c6fc",
    "horizon-color": "#f0e4d4",
    "sky-horizon-blend": 0.8,
    "fog-color": "#f0e4d4",
    "fog-ground-blend": 0.5,
  },
  terrain: { source: "dem", exaggeration: 1.4 },
}

export default function TrailMap({ url }) {
  const ref = useRef(null)
  const [error, setError] = useState(false)
  const [ready, setReady] = useState(false)
  const [orbiting, setOrbiting] = useState(false)
  const mapRef = useRef(null)
  const boundsRef = useRef(null)

  // Tilted 3D view of the whole route
  const showRoute = () => {
    mapRef.current.fitBounds(boundsRef.current, { padding: 40, pitch: 65, bearing: -35, duration: 0 })
  }

  // While orbiting, turn the camera a little on every frame (360° in 30 seconds)
  useEffect(() => {
    if (!orbiting) return
    let frame
    let last
    const spin = (time) => {
      const map = mapRef.current
      if (last !== undefined) map.setBearing(map.getBearing() + (time - last) * 0.012)
      last = time
      frame = requestAnimationFrame(spin)
    }
    frame = requestAnimationFrame(spin)
    return () => cancelAnimationFrame(frame)
  }, [orbiting])

  useEffect(() => {
    let cancelled = false
    setError(false)
    setReady(false)
    setOrbiting(false)
    const container = ref.current
    // Touching or scrolling the map stops the rotation
    const stop = () => setOrbiting(false)
    container.addEventListener("pointerdown", stop)
    container.addEventListener("wheel", stop)
    // MapLibre wants [longitude, latitude], the reverse of Leaflet
    const map = new maplibregl.Map({
      container: ref.current,
      style,
      center: [18.42, -33.95],
      zoom: 10,
      pitch: 65,
      maxPitch: 80,
    })
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }))

    mapRef.current = map

    map.on("load", async () => {
      try {
        const res = await fetch(url)
        if (!res.ok) throw new Error(res.status)
        const xml = new DOMParser().parseFromString(await res.text(), "application/xml")
        const points = [...xml.querySelectorAll("trkpt, rtept")].map((p) => [
          Number(p.getAttribute("lon")),
          Number(p.getAttribute("lat")),
        ])
        if (points.length === 0) throw new Error("No route points")
        if (cancelled) return

        map.addSource("route", {
          type: "geojson",
          data: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: points } },
        })
        // A white outline underneath keeps the route visible on dark imagery
        map.addLayer({
          id: "route-casing",
          type: "line",
          source: "route",
          layout: { "line-join": "round", "line-cap": "round" },
          paint: { "line-color": "#ffffff", "line-width": 7, "line-opacity": 0.85 },
        })
        map.addLayer({
          id: "route",
          type: "line",
          source: "route",
          layout: { "line-join": "round", "line-cap": "round" },
          paint: { "line-color": "#ff5500", "line-width": 4 },
        })

        const bounds = points.reduce(
          (b, point) => b.extend(point),
          new maplibregl.LngLatBounds(points[0], points[0]),
        )
        boundsRef.current = bounds
        showRoute()
        setReady(true)
      } catch {
        if (!cancelled) setError(true)
      }
    })

    return () => {
      cancelled = true
      container.removeEventListener("pointerdown", stop)
      container.removeEventListener("wheel", stop)
      map.remove()
    }
  }, [url])

  return (
    <>
      {error && <p>Could not load the route.</p>}
      <div className="map-wrap">
        <div ref={ref} className="map" />
        {ready && (
          <div className="map-controls">
            <button onClick={() => { if (!orbiting) showRoute(); setOrbiting(!orbiting) }}>
              {orbiting ? "Stop rotating" : "Rotate 360°"}
            </button>
            <button onClick={() => { setOrbiting(false); showRoute() }}>Reset 3D view</button>
          </div>
        )}
      </div>
    </>
  )
}