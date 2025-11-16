"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { projects } from "@/lib/data";
import { useTranslation } from "@/hooks/use-translation";
import { Eye, Link as LinkIcon } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const Projects = () => {
  const { t, language } = useTranslation();

  const getProjectImage = (id: string) => {
    return PlaceHolderImages.find(p => p.id === id);
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <motion.section
      id="projects"
      className="py-20 sm:py-32"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 font-headline">
           <span role="img" aria-label="rocket">🚀</span> {t('projects.title')}
        </h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map((project) => {
            const projectData = project[language];
            const projectImage = getProjectImage(project.image_id);
            return (
              <motion.div key={project.id} variants={itemVariants}>
                <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1">
                  <CardHeader className="p-0">
                    {projectImage && (
                      <div className="aspect-video relative w-full overflow-hidden rounded-t-lg">
                        <Image
                          src={projectImage.imageUrl}
                          alt={projectData.name}
                          fill
                          className="object-cover"
                          data-ai-hint={projectImage.imageHint}
                        />
                      </div>
                    )}
                  </CardHeader>
                  <CardContent className="flex-grow p-6">
                    <CardTitle className="font-headline mb-2">{projectData.name}</CardTitle>
                    <CardDescription>{projectData.description}</CardDescription>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <Badge key={tech} variant="secondary">{tech}</Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="w-full">
                          <Eye className="mr-2 h-4 w-4" />
                          {t('projects.show_button')}
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl w-full p-2">
                         <DialogHeader className="p-4">
                          <DialogTitle className="font-headline">{projectData.name}</DialogTitle>
                          <DialogDescription>{projectData.description}</DialogDescription>
                        </DialogHeader>
                        {projectImage && (
                           <div className="relative aspect-video w-full px-4 pb-4">
                              <Image
                                src={projectImage.imageUrl}
                                alt={projectData.name}
                                fill
                                className="object-contain rounded-md"
                                data-ai-hint={projectImage.imageHint}
                              />
                           </div>
                        )}
                      </DialogContent>
                    </Dialog>
                    <Button asChild className="w-full">
                      <a href={project.demo_url} target="_blank" rel="noopener noreferrer">
                        <LinkIcon className="mr-2 h-4 w-4" />
                        {t('projects.demo_button')}
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Projects;
