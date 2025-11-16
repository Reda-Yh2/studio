"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import TypingAnimation from "@/components/shared/typing-animation";
import { useTranslation } from "@/hooks/use-translation";
import { Download, Send } from "lucide-react";
import { PlaceHolderImages } from '@/lib/placeholder-images';

const Hero = () => {
  const { t, language } = useTranslation();
  const portrait = PlaceHolderImages.find(p => p.id === 'developer-portrait');

  const jobTitles = language === 'fr' ?
    ["Ingénieur Logiciel", "Développeur Full-Stack"] :
    ["Software Engineer", "Full-Stack Developer"];

  const handleScrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
       <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary to-background opacity-50"></div>
       <div className="absolute inset-0 bg-grid-pattern opacity-10 dark:opacity-5"></div>
       <div className="container mx-auto px-4 z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <motion.div 
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden neon-glow">
              {portrait && (
                <Image
                  src={portrait.imageUrl}
                  alt={t('hero.name')}
                  width={320}
                  height={320}
                  priority
                  className="object-cover w-full h-full"
                  data-ai-hint={portrait.imageHint}
                />
              )}
            </div>
          </motion.div>
          <motion.div 
            className="text-center md:text-left"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-headline leading-tight">
              {t('hero.name')}
            </h1>
            <div className="text-xl sm:text-2xl text-primary font-medium mt-2 h-8">
              <TypingAnimation texts={jobTitles} />
            </div>
            <p className="mt-4 text-lg text-muted-foreground">
              {t('hero.tagline')}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button size="lg" asChild>
                <a href="/cv.pdf" download>
                  <Download className="mr-2 h-5 w-5" />
                  {t('hero.download_cv')}
                </a>
              </Button>
              <Button size="lg" variant="outline" onClick={handleScrollToContact}>
                <Send className="mr-2 h-5 w-5" />
                {t('hero.contact_me')}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
