"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import ContactForm from "./contact-form";
import { Card, CardContent } from "@/components/ui/card";

const Contact = () => {
  const { t } = useTranslation();

  const socialLinks = [
    {
      icon: <Github className="w-8 h-8" />,
      href: "https://github.com",
      label: "GitHub",
    },
    {
      icon: <Linkedin className="w-8 h-8" />,
      href: "https://linkedin.com",
      label: "LinkedIn",
    },
    {
      icon: <Mail className="w-8 h-8" />,
      href: "mailto:developer@example.com",
      label: "Email",
    },
  ];

  return (
    <motion.section
      id="contact"
      className="py-20 sm:py-32"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 font-headline">
          <span role="img" aria-label="mailbox">📬</span> {t('contact.title')}
        </h2>
        <Card className="max-w-4xl mx-auto overflow-hidden">
          <CardContent className="p-0">
            <div className="grid md:grid-cols-2">
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-6 font-headline">{t('contact.form_title')}</h3>
                <ContactForm />
              </div>
              <div className="bg-secondary p-8 flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-6 font-headline">{t('contact.connect_title')}</h3>
                <p className="text-muted-foreground mb-6">
                  {t('contact.connect_text')}
                </p>
                <div className="flex space-x-6">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      className="text-muted-foreground hover:text-primary transition-colors duration-300"
                    >
                      {link.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.section>
  );
};

export default Contact;
