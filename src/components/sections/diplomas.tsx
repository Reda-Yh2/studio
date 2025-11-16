"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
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
  DialogTrigger,
} from "@/components/ui/dialog";
import { diplomas } from "@/lib/data";
import { useTranslation } from "@/hooks/use-translation";
import { Eye } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const Diplomas = () => {
  const { t, language } = useTranslation();

  const getDiplomaImage = (id: string) => {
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
      id="diplomas"
      className="py-20 sm:py-32 bg-secondary"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 font-headline">
           <span role="img" aria-label="graduation cap">🎓</span> {t('diplomas.title')}
        </h2>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {diplomas.map((diploma) => {
            const diplomaData = diploma[language];
            const diplomaImage = getDiplomaImage(diploma.image_id);
            return (
              <Dialog key={diploma.id}>
                <motion.div variants={itemVariants}>
                  <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg hover:-translate-y-1">
                    <CardHeader>
                      {diplomaImage && (
                        <div className="aspect-video relative w-full overflow-hidden rounded-t-lg">
                           <Image
                            src={diplomaImage.imageUrl}
                            alt={diplomaData.title}
                            fill
                            className="object-cover"
                            data-ai-hint={diplomaImage.imageHint}
                          />
                        </div>
                      )}
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <CardTitle className="font-headline mb-2">{diplomaData.title}</CardTitle>
                      <CardDescription>{diplomaData.institution}</CardDescription>
                      <p className="text-sm text-muted-foreground mt-2">{diplomaData.year}</p>
                    </CardContent>
                    <CardFooter>
                      <DialogTrigger asChild>
                        <Button className="w-full">
                          <Eye className="mr-2 h-4 w-4" />
                          {t('diplomas.view_button')}
                        </Button>
                      </DialogTrigger>
                    </CardFooter>
                  </Card>
                </motion.div>
                 <DialogContent className="max-w-4xl w-full p-2">
                  {diplomaImage && (
                    <div className="relative aspect-video w-full">
                      <Image
                        src={diplomaImage.imageUrl}
                        alt={diplomaData.title}
                        fill
                        className="object-contain"
                        data-ai-hint={diplomaImage.imageHint}
                      />
                    </div>
                  )}
                </DialogContent>
              </Dialog>
            )
          })}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Diplomas;
