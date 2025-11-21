import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { School } from "lucide-react";

const educationData = [
  {
    degree: "Cloud Computing Technologies Graduate Certificate",
    institution: "George Brown College",
    period: "May 2025 – Apr 2026",
    description: [
      "Focus on cloud infrastructure, systems integration, automation, and enterprise-level digital solutions.",
    ],
  },
  {
    degree: "Analysis and Development of Systems Diploma",
    institution: "Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Sul (IFRS)",
    period: "Feb 2019 – Sep 2023",
    description: [
      "Canadian Equivalency - Diploma (2 years) Credential – Technologist WES Ref#: 6220618IMM",
      "Coursework in programming, data structures, systems analysis, and database management",
    ],
  }
];

export default function Education() {
  return (
    <section id="education" className="p-4">
      <div className="p-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">My Education</h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
           My academic background and qualifications.
          </p>
        </div>
        <div className="relative mt-12">
          <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 transform bg-border"></div>
          {educationData.map((item, index) => (
            <div key={index} className="relative mb-8 flex w-full items-center justify-between md:odd:flex-row-reverse">
              <div className="hidden h-0.5 w-full max-w-[calc(50%-2.75rem)] bg-border md:block"></div>
              <div className="z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
                <School className="h-6 w-6" />
              </div>
              <div className="w-full md:max-w-[calc(50%-2.75rem)]">
                <Card className="ml-4 md:ml-0">
                  <CardHeader>
                    <CardTitle>{item.degree}</CardTitle>
                    <CardDescription>
                      {item.institution} | {item.period}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc space-y-2 pl-4 text-sm text-muted-foreground">
                      {item.description.map((point, i) => (
                        <li key={i}>{point}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
