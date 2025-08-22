import type React from "react"
import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "Harmony SPA — массаж, сауна, спа-процедуры в Москве",
  description: "Расслабляющий массаж, хаммам, spa-программы. Онлайн-бронирование без предоплаты. Harmony SPA в Москве.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru" className={`${dmSans.variable} smooth-scroll dark`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
