import { notFound } from 'next/navigation'
import { Portfolio } from '@/components/portfolio'
import { cms } from '@/lib/cms'

export default async function Home() {
  const [tour, entries] = await Promise.all([cms.getEntry('tour', 'overview'), cms.getEntries('journey')])
  if (!tour) notFound()
  const days = entries.map(entry => entry.data).sort((a, b) => a.number - b.number)
  return <Portfolio tour={tour.data} days={days} />
}
