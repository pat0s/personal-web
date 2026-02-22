import Image from "next/image";
import { ABOUT } from "@/lib/constants";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-2 font-mono text-sm font-medium tracking-wide text-primary">
            01. About
          </h2>
          <h3 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {ABOUT.title}
          </h3>
        </div>

        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[340px_1fr]">
          {/* Profile Image */}
          <div className="flex justify-center md:justify-start">
            <div className="relative h-80 w-80 overflow-hidden rounded-2xl border-2 border-primary/20 shadow-lg shadow-primary/5">
              <Image
                src="/profile.jpg"
                alt={ABOUT.title}
                fill
                className="object-cover"
                sizes="320px"
                priority
              />
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-6">
            {ABOUT.description.map((paragraph, index) => (
              <p
                key={index}
                className="text-lg leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
