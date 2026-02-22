import { GraduationCap, Award, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { EDUCATION } from "@/lib/constants";

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-2 font-mono text-sm font-medium tracking-wide text-primary">
            05. Education
          </h2>
          <h3 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Education
          </h3>
        </div>

        <div className="mx-auto max-w-3xl space-y-8">
          {EDUCATION.map((edu, index) => (
            <Card
              key={`${edu.institution}-${index}`}
              className="border-border/50 bg-card/50 backdrop-blur-sm transition-colors hover:border-primary/30"
            >
              <CardHeader>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="h-5 w-5 text-primary" />
                      <h4 className="text-xl font-bold text-foreground">
                        {edu.degree}
                      </h4>
                    </div>
                    <p className="text-base font-medium text-primary">
                      {edu.institution} <span className="text-sm text-muted-foreground">· {edu.faculty}</span>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {edu.fieldOfStudy}
                    </p>
                    <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
                      {edu.location}
                    </p>
                  </div>
                  <span className="whitespace-nowrap font-mono text-sm text-muted-foreground">
                    {edu.startDate} — {edu.endDate}
                  </span>
                </div>
              </CardHeader>

              {edu.achievements && edu.achievements.length > 0 && (
                <>
                  <Separator />
                  <CardContent className="pt-4">
                    <ul className="space-y-2">
                      {edu.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className="flex items-start text-sm text-muted-foreground"
                        >
                          <Award className="mr-2 mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
