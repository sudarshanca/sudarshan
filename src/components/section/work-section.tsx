import Image from "next/image";
import { DATA } from "@/data/resume";
import { ChevronDown, ChevronRight } from "lucide-react";

export default function WorkSection() {
  return (
    <div className="w-full grid gap-6">
      {DATA.work.map((work) => (
        <details key={work.company} name="work-experience" className="group">
          <summary className="list-none cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
            <h3 className="flex items-center gap-x-3 justify-between w-full text-left text-sm font-medium">
              <span className="flex items-center gap-x-3 flex-1 min-w-0">
                <span className="relative size-8 md:size-10 border rounded-full shadow ring-2 ring-border overflow-hidden flex-none">
                  <Image src={work.logoUrl} alt="" fill sizes="(min-width: 768px) 40px, 32px" className="p-1 object-contain" />
                </span>
                <span className="flex-1 min-w-0 gap-0.5 flex flex-col">
                  <span className="font-semibold leading-none flex items-center gap-2">
                    {work.company}
                    <span className="relative inline-flex items-center w-3.5 h-3.5" aria-hidden="true">
                      <ChevronRight className="absolute size-3.5 text-muted-foreground stroke-2 transition-all duration-300 ease-out translate-x-0 opacity-0 group-hover:translate-x-1 group-hover:opacity-100 group-open:opacity-0 group-open:translate-x-0" />
                      <ChevronDown className="absolute size-3.5 text-muted-foreground stroke-2 transition-all duration-200 opacity-0 group-open:opacity-100 group-open:rotate-180" />
                    </span>
                  </span>
                  <span className="font-sans text-sm text-muted-foreground">{work.title}</span>
                </span>
              </span>
              <span className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                {work.start} - {work.end}
              </span>
            </h3>
          </summary>
          <p className="mt-2 ml-13 pb-4 text-xs sm:text-sm text-muted-foreground">{work.description}</p>
        </details>
      ))}
    </div>
  );
}
