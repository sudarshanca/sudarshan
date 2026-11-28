import { Badge } from "@/components/ui/badge";
import { TechnologyIcon } from "@/components/technology-pill";
import { DATA } from "@/data/resume";
import { Timeline, TimelineItem, TimelineConnectItem } from "@/components/timeline";

export default function ExpertiseSection() {
  return (
    <section className="overflow-hidden">
      <div className="flex min-h-0 flex-col gap-y-8 w-full">
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">Technical Expertise</span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">What I can build</h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
              My practical experience across application development, architecture and infrastructure.
            </p>
          </div>
        </div>
        <Timeline>
          {DATA.expertise.map((item) => (
            <TimelineItem key={item.title} className="w-full flex items-start justify-between gap-4 sm:gap-10">
              <TimelineConnectItem className="flex items-start justify-center">
                <div className="size-10 bg-card z-10 shrink-0 p-1 border rounded-full shadow ring-2 ring-border flex items-center justify-center">
                  <item.icon className="size-5 text-foreground" aria-hidden />
                </div>
              </TimelineConnectItem>
              <div className="flex flex-1 flex-col justify-start gap-2 min-w-0">
                <h3 className="font-semibold leading-none">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.subtitle}</p>
                <p className="text-sm text-muted-foreground leading-relaxed wrap-break-word">{item.description}</p>
                <div className="mt-1 flex flex-wrap items-start gap-2">
                  {item.tools.map((tool) => (
                    <Badge key={tool} className="flex items-center gap-1.5 text-xs bg-background text-foreground border-border rounded-md font-medium">
                      <TechnologyIcon name={tool} className="size-3.5" />
                      {tool}
                    </Badge>
                  ))}
                </div>
              </div>
            </TimelineItem>
          ))}
        </Timeline>
      </div>
    </section>
  );
}
