import { cvData } from "../data/cv"
import { Mail, Github, Linkedin, MapPin } from "lucide-react"

export function Hero() {
  const { name, role, email, github, linkedin, location, about } = cvData.personalInfo

  return (
    <section className="mb-8">
      <h1 className="text-4xl font-bold mb-2">{name}</h1>
      <h2 className="text-2xl text-muted-foreground mb-6">{role}</h2>
      
      <div className="flex flex-wrap gap-4 mb-6 text-sm text-muted-foreground">
        <a href={`mailto:${email}`} className="flex items-center gap-1 hover:text-primary transition-colors">
          <Mail className="h-4 w-4" />
          {email}
        </a>
        <a href={`https://${github}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-primary transition-colors">
          <Github className="h-4 w-4" />
          {github}
        </a>
        <a href={`https://${linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-primary transition-colors">
          <Linkedin className="h-4 w-4" />
          {linkedin}
        </a>
        <span className="flex items-center gap-1">
          <MapPin className="h-4 w-4" />
          {location}
        </span>
      </div>

      <div className="prose dark:prose-invert max-w-none text-muted-foreground">
        <p className="leading-relaxed">
          {about}
        </p>
      </div>
    </section>
  )
}

