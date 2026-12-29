import { useEffect, useState } from "react"

export default function useFetch(url) {
  const [data, setData] = useState([])
  const [status, setStatus] = useState("loading")

  useEffect(() => {
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(res.status)
        return res.json()
      })
      .then((json) => {
        setData(json)
        setStatus("ready")
      })
      .catch(() => setStatus("error"))
  }, [url])

  return { data, status }
}