'use client'

import { useCallback, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react'
import { JourneyMap } from './journey-map'

type Visit = { name: string; address: string; description: string; latitude: number; longitude: number; image?: string; photos?: string[] }
type Day = { number: number; title: string; date: string; theme: string; description: string; image: string; visits: Visit[] }

export function TourExperience({ days }: { days: Day[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const stops = useMemo(() => days.flatMap(day => day.visits.map(visit => ({ name: visit.name, latitude: visit.latitude, longitude: visit.longitude, day: day.number }))), [days])
  const selectDay = useCallback((number: number) => {
    const index = days.findIndex(day => day.number === number)
    if (index !== -1) setActiveIndex(index)
  }, [days])

  return <>
    <section className="tour-section" id="tour"><div className="section wrap"><div className="section-label"><span>THE TOUR</span><span>THREE DAYS IN CEBU</span></div><div className="tour-heading"><h2 className="font-display">THE PLACES.<br /><span>THE EXPERIENCE.</span></h2><p>Explore the visits and moments that made up each day.</p></div>
      <div id="tour-slides" className="tour-carousel" role="region" aria-roledescription="carousel" aria-label="Tour days">
        <div className="carousel-controls"><p className="carousel-progress">THE JOURNEY <span> / </span> {String(activeIndex + 1).padStart(2, '0')} <span>—</span> {String(days.length).padStart(2, '0')}</p><div className="carousel-arrows"><button type="button" aria-label="Previous day" disabled={activeIndex === 0} onClick={() => setActiveIndex(index => index - 1)}><ArrowLeft size={18} /></button><button type="button" aria-label="Next day" disabled={activeIndex === days.length - 1} onClick={() => setActiveIndex(index => index + 1)}><ArrowRight size={18} /></button></div></div>
        <div className="day-tabs" aria-label="Choose a tour day">{days.map((day, index) => <button type="button" key={day.number} className={index === activeIndex ? 'day-tab active' : 'day-tab'} aria-current={index === activeIndex ? 'true' : undefined} aria-label={`Show day ${day.number}`} onClick={() => setActiveIndex(index)}><span className="day-tab-number">DAY {String(day.number).padStart(2, '0')}</span><span className="day-tab-title">{day.title}</span></button>)}</div>
        <div className="day-list" aria-live="polite" aria-atomic="true">{days.map((day, index) => <article className="day" id={`day-${day.number}`} key={day.number} hidden={index !== activeIndex} role="group" aria-roledescription="slide" aria-label={`Day ${day.number}, ${index + 1} of ${days.length}`}><div className="day-image"><img src={day.image} alt={`Educational tour: ${day.title}`} loading="lazy" /><span>DAY {String(day.number).padStart(2, '0')}</span></div><div className="day-content"><p className="day-meta">DAY {String(day.number).padStart(2, '0')} / {day.date.toUpperCase()}</p><h3 className="font-display">{day.title}</h3><p className="day-description">{day.description}</p><div className="stops"><p className="day-meta">PLACES WE VISITED</p>{day.visits.map(visit => { const photos = visit.photos?.length ? visit.photos : visit.image ? [visit.image] : []; return <details key={visit.name}><summary>{visit.name}<span aria-hidden="true">+</span></summary><div className="stop-details"><p>{visit.description}</p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${visit.name} ${visit.address}`)}`} target="_blank" rel="noreferrer"><MapPin size={15} /> {visit.address} <ArrowUpRight size={14} /><span className="sr-only"> (opens in a new tab)</span></a>{photos.length > 0 && <div className={`stop-photo-gallery${photos.length === 1 ? ' single-photo' : ''}`} aria-label={`Photos from ${visit.name}`}>{photos.map((photo, photoIndex) => <figure className="stop-photo-frame" key={photo}><img src={photo} alt={`${visit.name} tour photo ${photoIndex + 1}`} loading="lazy" /></figure>)}</div>}</div></details> })}</div></div></article>)}</div>
      </div>
    </div></section>
    <section className="section wrap map-section"><div className="section-label"><span>THE LOCATIONS</span><span>CEBU, PHILIPPINES</span></div><div className="tour-heading"><h2 className="font-display">EXPLORE<br /><span>THE STOPS.</span></h2><p>See where the tour took us. Select a marker to return to its day.</p></div><JourneyMap stops={stops} onSelectDay={selectDay} /><p className="map-note">Locations are approximate. Visit details are also available in the tour sections above.</p></section>
  </>
}
