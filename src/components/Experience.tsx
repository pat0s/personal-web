"use client";

import { Briefcase, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { EXPERIENCES } from "@/lib/constants";
import { motion } from "framer-motion";

const MotionCard = motion(Card);

function ExperienceCard({ exp, index }: { exp: typeof EXPERIENCES[0]; index: number }) {
  return (
    <MotionCard
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={{ 
        scale: 1.02, 
        y: -8,
        transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }
      }}
      className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10"
    >
        <CardHeader>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-primary" />
                <h4 className="text-xl font-bold text-foreground">
                  {exp.title}
                </h4>
              </div>
              <p className="mt-1 text-base font-medium text-primary">
                {exp.company}
                {exp.employmentType && (
                  <span className="text-sm text-muted-foreground"> · {exp.employmentType}</span>
                )}
              </p>
              <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
                {exp.location}
              </p>
            </div>
            <span className="whitespace-nowrap font-mono text-sm text-muted-foreground">
              {exp.startDate} — {exp.endDate}
            </span>
          </div>
        </CardHeader>
        <Separator />
        <CardContent className="space-y-5 pt-4">
          <ul className="space-y-2">
            {exp.description.map((item, i) => (
              <li
                key={i}
                className="flex items-start text-sm text-muted-foreground"
              >
                <span className="mr-3 mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>

          {exp.technologiesAndTools &&
            exp.technologiesAndTools.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">
                  Technologies &amp; Tools
                </p>
                <div className="flex flex-wrap gap-2">
                  {exp.technologiesAndTools.map((item) => (
                    <Badge key={item} variant="outline" className="text-xs">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
        </CardContent>
    </MotionCard>
  );
}


export default function Experience() {
  return (
    <section id="experience" className="bg-muted/30 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-2 font-mono text-sm font-medium tracking-wide text-primary">
            04. Experience
          </h2>
          <h3 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Professional Experience
          </h3>
        </div>

        <div className="mx-auto max-w-3xl space-y-8">
          {EXPERIENCES.map((exp, index) => (
            <ExperienceCard key={`${exp.company}-${index}`} exp={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
