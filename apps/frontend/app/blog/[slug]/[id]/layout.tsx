import Providers from "@/lib/provider"

export const metadata = {
  title: "Blog",
  description: "Next + Nest blog",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}