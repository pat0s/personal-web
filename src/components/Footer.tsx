import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { SOCIAL_LINKS, HERO } from "@/lib/constants";

const ICON_MAP: Record<string, React.ElementType> = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
};

export default function Footer() {
  return (
    <footer className="border-t border-border/40 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-6">
          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map((link) => {
              const Icon = ICON_MAP[link.icon] || Mail;
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                  aria-label={link.name}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>

          <Separator className="max-w-xs" />

          {/* Copyright */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} {HERO.name}. All rights
              reserved.
            </p>
            <p className="mt-1 font-mono text-xs text-muted-foreground/60">
              Built with Next.js, Tailwind CSS &amp; shadcn/ui
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
