import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github, Linkedin } from "lucide-react";
import splash from './splash.png';
import inventrack from './inventrack.png';
import itil4 from './ITIL4Foundation.png';
import { link } from 'fs';

const projectsData = [
  {
    title: "Workplace Use Pass",
    description: "A intuitive mobile app designed to help the sceheduling and management of coworking spaces. Features include booking management, real-time availability, and user profiles.",
    image: splash,
    imageHint: "dashboard analytics",
    tags: ["Node.js", "TypeScript", "React.js", "Firebase", "React Native"],
    githubUrl: "https://github.com/VSPERINDE/Workplace-Pass",
  },
  {
    title: "InvenTrack",
    description: "An inventory management platform with a focus on user experience and performance. Includes features like advanced search, filtering, bulk transactions, and real-time stock updates.",
    image: inventrack,
    imageHint: "Inventory management website",
    tags: ["React", "Next.js", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "https://github.com/VSPERINDE/Inventrack",
  },
  {
    title: "ITIL 4 Foundation Certification",
    description: "ITIL 4 practices enable working methods aligned to business strategy, improving the process of service development and supporting users.",
    image: itil4,
    imageHint: "itil 4 foundation certificate",
    tags: ["ITSM Support", "ITIL Practices"],
    liveUrl: "#",
    githubUrl: "#",
    linkedInUrl: "https://www.linkedin.com/in/vitor-sperinde-lima/details/certifications",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="p-4">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">My Projects / Certifications</h2>
        <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
          Here are some of the projects and certifications I&apos;m proud to have worked on.
        </p>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projectsData.map((project, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader>
              <div className="aspect-video overflow-hidden rounded-lg border">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  data-ai-hint={project.imageHint}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <CardTitle>{project.title}</CardTitle>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
              <CardDescription>{project.description}</CardDescription>
            </CardContent>
            <CardFooter className="gap-2">
              <Button asChild className="flex-1">
              </Button>
              <Button asChild variant="outline" className="flex-1">
                <a href={project.githubUrl !== "#" ? project.githubUrl : project.linkedInUrl} target="_blank" rel="noopener noreferrer">
                  {project.githubUrl !== "#" ? <><Github /> Source Code</> : <><Linkedin /> Certification Links</>}
                </a>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
