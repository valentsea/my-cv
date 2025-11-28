"use client"

import { useTheme } from "next-themes"
import { Moon, Sun, Download } from "lucide-react"
import { useEffect, useState } from "react"
import { cvData } from "../data/cv"

export function Header() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 no-print">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between max-w-4xl">
        <div className="font-semibold text-lg flex items-center gap-2">
           <span className="text-primary">Valentsea</span>
        </div>
        
        <div className="flex items-center gap-2">
          <a
            href="/files/Frontend developer Vue JS 2025.pdf"
            download="Valentin_Tarasov_CV.pdf"
            className="flex items-center gap-2 p-2 px-3 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer text-sm font-medium"
            aria-label="Download CV"
          >
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Download CV</span>
          </a>
          
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-md hover:bg-accent hover:text-accent-foreground transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  )
}

