import { Mail, Phone, Linkedin, Github, FileText } from "lucide-react";
//import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { DATA } from "@/data/resume";

export default function ContactSection() {
  return (
    <div className="border rounded-xl p-10 relative">
      <div className="absolute -top-4 border bg-primary z-10 rounded-xl px-4 py-1 left-1/2 -translate-x-1/2">
        <span className="text-background text-sm font-medium">Contact</span>
      </div>
      <div className="absolute inset-0 top-0 left-0 right-0 h-1/2 rounded-xl overflow-hidden">
      {/*   <FlickeringGrid
          className="h-full w-full"
          squareSize={2}
          gridGap={2}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        /> */}
      </div>
      <div className="relative flex flex-col items-center gap-4 text-center">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
          Get in Touch
        </h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          For full-stack development roles and professional enquiries, you can reach me through the following channels.
        </p>
        <div className="flex w-full flex-col items-center gap-3 text-sm">
          <a href={DATA.contact.social.email.url} className="inline-flex max-w-full items-center gap-2 break-all text-foreground hover:underline underline-offset-4">
            <Mail className="size-4 shrink-0" aria-hidden /> {DATA.contact.email}
          </a>
          <a href={`tel:${DATA.contact.tel.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 text-foreground hover:underline underline-offset-4">
            <Phone className="size-4 shrink-0" aria-hidden /> {DATA.contact.tel}
          </a>
          <div className="flex flex-wrap justify-center gap-2">
            <a href={DATA.resumeUrl} target="_blank" rel="noopener noreferrer" aria-label="View CV (PDF, opens in a new tab)" className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 font-medium hover:bg-accent/50">
              <FileText className="size-4" aria-hidden /> View CV
            </a>
            <a href={DATA.contact.social.LinkedIn.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 font-medium hover:bg-accent/50">
              <Linkedin className="size-4" aria-hidden /> LinkedIn
            </a>
            <a href={DATA.contact.social.GitHub.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 font-medium hover:bg-accent/50">
              <Github className="size-4" aria-hidden /> GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

