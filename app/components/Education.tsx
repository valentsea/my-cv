import { cvData } from "../data/cv"

export function Education() {
  return (
    <section className="mb-8">
      <h3 className="text-xl font-semibold mb-4 border-b border-border pb-2">Education</h3>
      {cvData.education.map((edu, index) => (
        <div key={index} className="mb-4">
          <div className="flex justify-between items-baseline mb-1">
            <h4 className="font-semibold">{edu.degree}</h4>
            <span className="text-sm text-muted-foreground font-mono">{edu.period}</span>
          </div>
          <div className="text-sm text-muted-foreground">
            <div>{edu.institution}</div>
            <div>{edu.department}</div>
          </div>
        </div>
      ))}
    </section>
  )
}

