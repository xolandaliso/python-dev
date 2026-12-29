import { useEffect, useRef, useState } from "react"

export default function Reveal({ delay = 0, children }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { threshold: 0.15 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={visible ? "reveal is-visible" : "reveal"} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}