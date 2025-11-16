"use client";

import { useTranslation } from "@/hooks/use-translation";
import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
    const { t } = useTranslation();
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { icon: Github, href: "https://github.com", label: "GitHub" },
        { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
        { icon: Mail, href: "mailto:developer@example.com", label: "Email" },
    ];

    return (
        <footer className="bg-secondary text-secondary-foreground py-8">
            <div className="container mx-auto px-4 text-center">
                <div className="flex justify-center space-x-6 mb-4">
                    {socialLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={link.label}
                            className="text-secondary-foreground hover:text-primary transition-colors duration-300"
                        >
                            <link.icon className="w-6 h-6" />
                        </a>
                    ))}
                </div>
                <p className="text-sm">
                    &copy; {currentYear} {t('hero.name')}. {t('footer.rights_reserved')}
                </p>
                 <p className="text-xs text-muted-foreground mt-2">
                    {t('footer.built_with')}
                </p>
            </div>
        </footer>
    );
};

export default Footer;
