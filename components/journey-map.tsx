'use client'

import { useEffect, useRef } from 'react'
import type { Map as LeafletMap } from 'leaflet'

type Stop = { name: string; latitude: number; longitude: number; day: number }

export function JourneyMap({ stops, onSelectDay }: { stops: Stop[]; onSelectDay: (day: number) => void }) {
  const container = useRef<HTMLDivElement>(null)
  useEffect(() => {
    let map: LeafletMap | undefined
    let cancelled = false
    import('leaflet').then((L) => {
      if (cancelled || !container.current) return
      map = L.map(container.current, { scrollWheelZoom: false })
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map)
      const bounds = L.latLngBounds([])
      stops.forEach((stop) => {
        const position: [number, number] = [stop.latitude, stop.longitude]
        const marker = L.circleMarker(position, { radius: 8, color: '#ffffff', weight: 2, fillColor: '#171717', fillOpacity: 1 }).addTo(map!)
        const tooltip = document.createElement('span')
        tooltip.textContent = `${stop.name} · Day ${stop.day}`
        marker.bindTooltip(tooltip)
        marker.on('click', () => { onSelectDay(stop.day); document.getElementById('tour-slides')?.scrollIntoView({ behavior: 'smooth' }) })
        bounds.extend(position)
      })
      if (bounds.isValid()) map.fitBounds(bounds, { padding: [32, 32], maxZoom: 12 })
    })
    return () => { cancelled = true; map?.remove() }
  }, [stops, onSelectDay])
  return <div ref={container} className="journey-map" aria-label="Interactive map of Cebu tour stops" />
}
