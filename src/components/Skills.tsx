import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SKILLS } from "@/lib/constants";

export default function Skills() {
  return (
    <section id="skills" className="bg-muted/30 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-2 font-mono text-sm font-medium tracking-wide text-primary">
            02. Skills
          </h2>
          <h3 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Tech Stack & Skills
          </h3>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((category) => (
            <Card
              key={category.name}
              className="border-border/50 bg-card/50 backdrop-blur-sm transition-colors hover:border-primary/30"
            >
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold text-foreground">
                  {category.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="px-3 py-1 text-sm transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
