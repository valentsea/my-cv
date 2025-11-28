import { cvData } from "../data/cv"

export function Skills() {
  return (
    <section className="mb-8">
      <h3 className="text-xl font-semibold mb-4 border-b border-border pb-2">Skills</h3>
      <div className="grid gap-6 md:grid-cols-1">
        {Object.entries(cvData.skills).map(([category, skills]) => (
          <div key={category}>
            <h4 className="text-sm font-semibold text-muted-foreground mb-2 uppercase tracking-wider">{category}</h4>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span 
                  key={skill}
                  className="px-2.5 py-0.5 rounded-full text-xs font-normal bg-secondary text-secondary-foreground border border-border"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

