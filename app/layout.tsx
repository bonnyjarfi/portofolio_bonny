import "./globals.css"

export const metadata = {
  title: "Bonny Alex Portfolio",
  description: "Premium Portfolio Website",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (
    <html lang="en">

      <body>

        {children}

      </body>

    </html>
  )
}