import { cvData } from "../data/cv";

export function Experience() {
  return (
    <section className="mb-8">
      <h3 className="text-xl font-semibold mb-6 border-b border-border pb-2">
        Work Experience
      </h3>
      <div className="space-y-0">
        {cvData.experience.map((job, index) => (
          <div
            key={index}
            className="relative border-l border-border ml-3 pl-8 pb-8 last:pb-0 last:border-l-0"
          >
            {/* Timeline dot */}
            <div className="absolute -left-[5px] top-6 h-2.5 w-2.5 rounded-full bg-border ring-4 ring-background print:border print:border-foreground print:bg-transparent" />

            <div className=" border border-border rounded-lg p-4 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2">
                <h4 className="text-lg font-semibold text-foreground">
                  {job.role}
                </h4>
                <span className="text-sm text-muted-foreground font-mono whitespace-nowrap">
                  {job.period}
                </span>
              </div>

              <div className="mb-4">
                {job.link ? (
                  <a
                    href={job.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-medium hover:underline"
                  >
                    {job.company}
                  </a>
                ) : (
                  <span className="text-primary font-medium">
                    {job.company}
                  </span>
                )}

                {job.subtext && (
                  <span className="text-muted-foreground">
                    {" "}
                    | {job.subtext}
                  </span>
                )}
              </div>

              <p className="text-sm text-muted-foreground mb-4 leading-relaxed whitespace-pre-wrap">
                {job.description}
              </p>

              {/* @ts-expect-error - links property might not exist on all items */}
              {job.links && job.links.length > 0 && (
                <div className="flex flex-wrap gap-3 mb-4 text-sm">
                  {/* @ts-expect-error - links property might not exist on all items */}
                  {job.links.map((link: { name: string; url: string }) => (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline flex items-center gap-1"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                {job.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded text-xs font-normal bg-secondary text-secondary-foreground border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
