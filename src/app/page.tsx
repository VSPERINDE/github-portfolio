import Header from '@/components/header';
import Footer from '@/components/footer';
import About from '@/components/about';
import Experience from '@/components/experience';
import Education from '@/components/education';
import Projects from '@/components/projects';
import Contact from '@/components/contact';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Header />
      <main className="flex-1">
        <About />
        <Experience />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
