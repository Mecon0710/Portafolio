import type { Metadata } from 'next'
import './globals.css'
import { LanguageProvider } from '@/contexts/LanguageContext'

export const metadata: Metadata = {
  metadataBase: new URL('https://meli-portfolio.netlify.app'),
  title: 'Melissa Lizeth Contreras Rojas — Software Engineer & XR Researcher',
  description: 'AI and Software Engineer building clinical-trial software for hospitals. Published author in Springer Nature. Experienced in full-stack development, LLMs and Virtual Reality.',
  keywords: ['Software Engineer', 'Frontend Developer', 'Flutter', 'Golang', 'XR Research', 'HCI', 'Virtual Reality', 'Springer'],
  authors: [{ name: 'Melissa Lizeth Contreras Rojas' }],
  openGraph: {
    title: 'Melissa Lizeth Contreras Rojas — Software Engineer & XR Researcher',
    description: 'AI and Software Engineer building clinical-trial software for hospitals. Published author in Springer Nature. Experienced in full-stack development, LLMs and Virtual Reality.',
    type: 'website',
    url: 'https://meli-portfolio.netlify.app',
    images: [
      {
        url: 'https://meli-portfolio.netlify.app/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Melissa Contreras — Software Engineer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Melissa Lizeth Contreras Rojas — Software Engineer & XR Researcher',
    description: 'AI and Software Engineer building clinical-trial software for hospitals. Published author in Springer Nature. Experienced in full-stack development, LLMs and Virtual Reality.',
    images: ['https://meli-portfolio.netlify.app/og-image.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
