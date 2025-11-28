import { cvData } from "../data/cv"

export function Languages() {
  return (
    <section className="mb-8">
      <h3 className="text-xl font-semibold mb-4 border-b border-border pb-2">Languages</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {cvData.languages.map((lang, index) => (
          <div key={index} className="flex flex-col">
            <span className="font-medium">{lang.language}</span>
            <span className="text-sm text-muted-foreground">{lang.level}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

