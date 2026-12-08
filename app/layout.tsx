import type { Metadata, Viewport } from 'next'
import { Bebas_Neue, Geist } from 'next/font/google'
import 'leaflet/dist/leaflet.css'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const bebas = Bebas_Neue({ subsets: ['latin'], weight: '400', variable: '--font-bebas' })

export const metadata: Metadata = {
  title: 'Cebu Educational Tour | Portfolio',
  description: 'A portfolio of visits, learning experiences, and reflections from an educational tour in Cebu.'
}
export const viewport: Viewport = { themeColor: '#ffffff', colorScheme: 'light' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}})();`
          }}
        />
      </head>
      <body className={`${geist.variable} ${bebas.variable} font-sans antialiased`}>{children}</body>
    </html>
  )
}
