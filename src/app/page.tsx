import Header from '@/components/shared/header';
import Hero from '@/components/sections/hero';
import Skills from '@/components/sections/skills';
import Diplomas from '@/components/sections/diplomas';
import Projects from '@/components/sections/projects';
import Contact from '@/components/sections/contact';
import Footer from '@/components/shared/footer';
import ScrollToTop from '@/components/shared/scroll-to-top';
import FloatingChatbot from '@/components/shared/floating-chatbot';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Skills />
        <Diplomas />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
      <FloatingChatbot />
    </div>
  );
}
