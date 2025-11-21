"use client"

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  { icon: <Mail className="h-5 w-5" />, text: "vitor.sperinde@outlook.com" },
  { icon: <Phone className="h-5 w-5" />, text: "+1 (437) 349-7995" },
  { icon: <Linkedin className="h-5 w-5" />, text: "linkedin.com/in/vitor-sperinde-lima" },
  { icon: <Github className="h-5 w-5" />, text: "github.com/vsperinde" },
];


export default function Contact() {
    const { toast } = useToast();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast({
        variant: "destructive",
        title: "Missing fields",
        description: "Please fill out all fields before sending.",
      });
      return;
    }
    const subject = `New message from ${name}`;
    const body = `\n${message}\n\n From: ${name} (${email})`;
    window.location.href = `mailto:vitor.sperinde@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    toast({
      title: "Email client opened",
      description: "Your email client has been opened to send the message.",
    });

    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="contact" className="bg-muted/50">
      <div className="p-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Get In Touch</h2>
          <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
            I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of an amazing team.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Contact Form</CardTitle>
              <CardDescription>Fill out the form below and I&apos;ll get back to you as soon as possible.</CardDescription>
            </CardHeader>
            <CardContent>
              <form className="space-y-4" onSubmit={handleSubmit}>
                <Input placeholder="Your Name" value={name} onChange={(e) => setName(e.target.value)} />
                <Input type="email" placeholder="Your Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <Textarea placeholder="Your Message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} />
                <Button type="submit" className="w-full">Send Message</Button>
              </form>
            </CardContent>
          </Card>
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Contact Information</h3>
            <p className="text-muted-foreground">You can also reach me through the following channels.</p>
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                    {info.icon}
                  </div>
                  <span className="text-sm">{info.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
