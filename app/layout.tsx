export const metadata = {
  title: 'PropTech OS',
  description: 'Real Estate Property Management Platform',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
