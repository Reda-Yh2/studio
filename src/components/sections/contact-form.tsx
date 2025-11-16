"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "@/hooks/use-translation";
import { submitContactForm } from "@/lib/actions";
import { Send } from "lucide-react";
import { useState } from "react";

const ContactForm = () => {
  const { toast } = useToast();
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formSchema = z.object({
    name: z.string().min(2, { message: t('contact.form.errors.name_min') }),
    email: z.string().email({ message: t('contact.form.errors.email_invalid') }),
    message: z.string().min(10, { message: t('contact.form.errors.message_min') }),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    try {
      const result = await submitContactForm(values);
      if (result.success) {
        toast({
          title: t('contact.form.success.title'),
          description: t('contact.form.success.description'),
        });
        form.reset();
      } else {
        toast({
          variant: "destructive",
          title: t('contact.form.error.title'),
          description: result.message || t('contact.form.error.description'),
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: t('contact.form.error.title'),
        description: t('contact.form.error.description'),
      });
    } finally {
        setIsSubmitting(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('contact.form.name')}</FormLabel>
              <FormControl>
                <Input placeholder={t('contact.form.name_placeholder')} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('contact.form.email')}</FormLabel>
              <FormControl>
                <Input type="email" placeholder={t('contact.form.email_placeholder')} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t('contact.form.message')}</FormLabel>
              <FormControl>
                <Textarea placeholder={t('contact.form.message_placeholder')} className="resize-none" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? t('contact.form.submitting') : t('contact.form.submit')}
          <Send className="ml-2 h-4 w-4" />
        </Button>
      </form>
    </Form>
  );
};

export default ContactForm;
