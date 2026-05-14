import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Code, Database, Server, Wind } from 'lucide-react';
import headshot from './headshot.jpg';

const skills = [
  { icon: <Code className="h-5 w-5" />, category: 'Languages', list: 'JavaScript, TypeScript, Python, HTML, CSS' },
  { icon: <Server className="h-5 w-5" />, category: 'Frameworks', list: 'React, Next.js, Node.js, Express, Flask' },
  { icon: <Database className="h-5 w-5" />, category: 'Databases', list: 'PL/SQL, MySQL, MongoDB, Firebase' },
  { icon: <Wind className="h-5 w-5" />, category: 'Tools', list: 'Docker, Git, AWS, Azure, Kubernetes,' },
];

export default function About() {
  return (
    <section id="about" className="p-4">
      <div className="grid grid-cols-1 items-center ml-4 gap-12 md:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            About Me
          </h2>
          <p className="text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Dedicated and forward-thinking Application & IT Support Professional seeking a challenging position where I can leverage my technical expertise, problem-solving skills, and passion for innovation to drive impactful solutions. With a strong foundation in software development and system administration, and a track record of collaborating effectively with cross-functional teams, I aim to enhance user experiences and contribute to the achievement of business objectives. Committed to continuous learning and growth, I aspire to be an integral part of a dynamic team that values creativity, efficiency, and excellence in delivering cutting-edge solutions.
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge>Software Engineering</Badge>
            <Badge>System Administration</Badge>
            <Badge>ITSM Support</Badge>
            <Badge>ITIL Foundation</Badge>
            <Badge>Cloud Computing</Badge>
          </div>
        </div>
        <div className="flex justify-center">
            <Image
              src={headshot}
              alt="Professional Headshot"
              width={400}
              height={400}
              data-ai-hint="professional headshot"
              className="rounded-full object-cover shadow-lg"
            />
        </div>
      </div>
      <div className="mt-20">
        <h3 className="mb-8 text-center font-headline text-2xl font-bold">My Technical Skills</h3>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((skill) => (
            <Card key={skill.category} className="text-center">
              <CardHeader>
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  {skill.icon}
                </div>
                <CardTitle className="mt-4">{skill.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{skill.list}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
