import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HERO } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="animate-fade-in-up opacity-0">
          <p className="mb-4 font-mono text-sm font-medium tracking-wide text-primary sm:text-base">
            Hi, my name is
          </p>
        </div>

        <div className="animate-fade-in-up opacity-0 animation-delay-200">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            {HERO.name}
          </h1>
        </div>

        <div className="animate-fade-in-up opacity-0 animation-delay-400">
          <h2 className="mb-6 text-2xl font-semibold text-primary sm:text-3xl md:text-4xl">
            {HERO.role}
          </h2>
        </div>

        <div className="animate-fade-in-up opacity-0 animation-delay-600">
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            {HERO.tagline}
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button asChild size="lg" className="px-8">
              <a href="#projects">View My Work</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="px-8">
              <a href="#contact">Get in Touch</a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-muted-foreground transition-colors hover:text-primary"
        aria-label="Scroll down"
      >
        <ArrowDown className="h-6 w-6" />
      </a>
    </section>
  );
}
