import './globals.css'

export const metadata = {
  title: 'HANA — AI Financial Oracle',
  description: 'Your anime-style AI financial oracle. Get wise investment insights, risk profiling, and portfolio analysis powered by Gemini AI.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
