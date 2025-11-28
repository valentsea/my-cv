import { Header } from "./components/Header"
import { Hero } from "./components/Hero"
import { Experience } from "./components/Experience"
import { Skills } from "./components/Skills"
import { Education } from "./components/Education"
import { Languages } from "./components/Languages"

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        <Hero />
        
        <div className="grid grid-cols-1 md:grid-cols-3 print:grid-cols-[1fr_2fr] gap-8">
          {/* Sidebar */}
          <aside className="md:col-span-1 print:col-span-1 order-2 md:order-1 space-y-8">
            <Skills />
            <Education />
            <Languages />
          </aside>
          
          {/* Main Content */}
          <section className="md:col-span-2 order-1 md:order-2">
            <Experience />
          </section>
        </div>
      </main>

      <footer className="py-6 border-t border-border mt-auto no-print">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Valentin Tarasov.</p>
        </div>
      </footer>
    </div>
  )
}
