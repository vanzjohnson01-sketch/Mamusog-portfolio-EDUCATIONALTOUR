import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { TourExperience } from './tour-experience'
import { ThemeToggle } from './theme-toggle'

type Visit = { name: string; address: string; description: string; latitude: number; longitude: number; image?: string; photos?: string[] }
type Day = { number: number; title: string; date: string; theme: string; description: string; image: string; visits: Visit[] }
type Tour = { title: string; introduction: string; reflection: string }

export function Portfolio({ tour, days }: { tour: Tour; days: Day[] }) {
  return <main id="top">
    <ThemeToggle />
    <header className="site-header wrap"><a className="brand" href="#top">TOUR PORTFOLIO<span>.</span></a><nav aria-label="Main navigation"><a href="#about">About</a><a href="#tour">The tour</a><a href="#reflection">Reflection</a></nav></header>
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-copy"><p className="eyebrow">EDUCATIONAL TOUR <span /> CEBU, PHILIPPINES</p><h1 id="hero-title" className="font-display">LEARNING<br />BEYOND<br /><span>THE CLASSROOM.</span></h1><p className="hero-description">A collection of places, experiences, and lessons from our educational tour in Cebu.</p><div className="hero-actions"><a className="button button-primary" href="#tour">Explore the tour <ArrowDown size={17} /></a><a className="button button-secondary" href="#about">About the experience <ArrowUpRight size={17} /></a></div></div>
      <div className="hero-photo"><img src="/mariosoft.jpg" alt="A visit to Mariosoft during the educational tour" /><p>CEBU CITY, PHILIPPINES <span> / </span> EDUCATIONAL TOUR</p></div>
      <div className="hero-bottom"><span>AN EDUCATIONAL TOUR PORTFOLIO</span><a href="#about">SCROLL TO EXPLORE <ArrowDown size={14} /></a></div>
    </section>
    <section className="about section wrap" id="about"><div className="section-label"><span>THE EXPERIENCE</span><span>CEBU, PHILIPPINES</span></div><div className="about-layout"><h2 className="font-display">OUTSIDE THE<br /><span>CLASSROOM.</span></h2><div className="about-copy"><p>{tour.introduction}</p></div></div></section>
    <TourExperience days={days} />
    <section className="moments-section"><div className="section wrap"><div className="section-label"><span>TOUR MOMENTS</span><span>ANJO WORLD</span></div><div className="tour-heading"><h2 className="font-display">A MOMENT<br /><span>TO REMEMBER.</span></h2></div><video controls preload="metadata" aria-label="Video from the visit to Anjo World"><source src="/anjo.mp4" type="video/mp4" />Your browser does not support video playback.</video></div></section>
    <section className="about section wrap" id="reflection"><div className="section-label"><span>REFLECTION</span><span>LOOKING BACK</span></div><div className="about-layout"><h2 className="font-display">WHAT I&apos;M<br /><span>TAKING WITH ME.</span></h2><div className="about-copy"><p>{tour.reflection}</p></div></div></section>
    <footer className="footer wrap"><a className="brand" href="#top">TOUR PORTFOLIO<span>.</span></a><p>{tour.title} / PHILIPPINES</p><a href="#top">BACK TO TOP ↑</a></footer>
  </main>
}
