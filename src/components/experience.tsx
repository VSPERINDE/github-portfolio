import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Briefcase } from "lucide-react";

const experienceData = [
  {
    role: "Senior Application Support Analyst",
    company: "Dell Technologies",
    period: "May 2023 – Feb 2025",
    description: [
      "Provided advanced technical support for enterprise applications, troubleshooting software and connectivity issues across global teams.",
      "Partnered with developers to perform root cause analysis (RCA) and implement automated solutions, improving system reliability and reducing recurring incidents by 20%.",
      "Applied DevOps practices to support cloud and microservices adoption, including monitoring, automation, and documentation for knowledge sharing.",
      "Supported system setup, configuration, and deployment of applications to enhance end-user productivity.",
    ],
  },
  {
    role: "Application Support Analyst",
    company: "Dell Technologies",
    period: "Apr 2021 – Apr 2023",
    description: [
      "Supported global users by resolving technical issues and managing incident requests in line with ITIL processes.",
      "Developed small-scale automations to improve application performance, saving engineers 10+ hours per week.",
      "Delivered knowledge sharing, mentoring, and technical coaching to junior staff, strengthening team capacity.",
      "Documented solutions and workflows for recurring issues, improving case resolution efficiency.",
    ],
  },
  {
    role: "Specialist IT Application Management",
    company: "Dell Technologies",
    period: "May 2019 – Mar 2021",
    description: [
      "Troubleshot and resolved enterprise application issues across Windows and Linux environments, reducing downtime and improving user experience.",
      "Monitored and maintained systems using enterprise monitoring tools, escalating high-priority incidents when needed.",
      "Created and maintained technical documentation, ensuring consistent resolution practices and knowledge transfer.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="bg-muted/50">
      <div className="p-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Work Experience</h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            A timeline of my professional journey and key contributions.
          </p>
        </div>
        <div className="relative mt-12">
          <div className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 transform bg-border"></div>
          {experienceData.map((item, index) => (
            <div key={index} className="relative mb-8 flex w-full items-center justify-between md:odd:flex-row-reverse">
              <div className="hidden h-0.5 w-full max-w-[calc(50%-2.75rem)] bg-border md:block"></div>
              <div className="z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md">
                <Briefcase className="h-6 w-6" />
              </div>
              <div className="w-full md:max-w-[calc(50%-2.75rem)]">
                <Card className="ml-4 md:ml-0">
                  <CardHeader>
                    <CardTitle>{item.role}</CardTitle>
                    <CardDescription>
                      {item.company} | {item.period}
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
