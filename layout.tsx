import type React from "react"
import type { Metadata } from "next"
import { Lexend_Deca } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"
import { BottomNav } from "@/components/bottom-nav"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/components/language-provider"

const lexendDeca = Lexend_Deca({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "Coteccons AI - Construction Error Detection",
  description: "AI-powered construction error detection and reporting app",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${lexendDeca.variable} font-sans antialiased`}>
        <ThemeProvider defaultTheme="light">
          <LanguageProvider defaultLanguage="en">
            <div className="min-h-screen bg-[#F0F0F0] dark:bg-gradient-to-b dark:from-[#1A1A1A] dark:to-[#111827] flex items-center justify-center">
              <div className="w-full max-w-[390px] min-h-screen bg-white dark:bg-[#1A1A1A] shadow-2xl relative">
                <Suspense fallback={null}>{children}</Suspense>
                <BottomNav />
              </div>
            </div>
          </LanguageProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
