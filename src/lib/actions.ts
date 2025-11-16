"use server";

import { z } from "zod";
import { classifyContactFormMessage } from "@/ai/flows/classify-contact-form-message";

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

type FormState = {
  success: boolean;
  message: string;
};

export async function submitContactForm(
  values: z.infer<typeof formSchema>
): Promise<FormState> {
  const validatedFields = formSchema.safeParse(values);

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Invalid form data.",
    };
  }

  const { name, email, message } = validatedFields.data;

  try {
    // Call the GenAI flow to classify the message
    const classification = await classifyContactFormMessage({ message });
    
    // In a real application, you would now use this classification.
    // For example, send an email, save to a database, or trigger a notification.
    console.log("Contact Form Submission:");
    console.log(`From: ${name} <${email}>`);
    console.log(`Message: ${message}`);
    console.log("AI Classification:", classification);

    return {
      success: true,
      message: "Your message has been sent successfully!",
    };
  } catch (error) {
    console.error("Error submitting contact form:", error);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again later.",
    };
  }
}
