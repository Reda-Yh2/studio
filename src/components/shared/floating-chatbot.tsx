"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import { useTranslation } from "@/hooks/use-translation";
import { classifyContactFormMessage } from "@/ai/flows/classify-contact-form-message";

type Message = {
  sender: 'user' | 'bot';
  text: string;
};

const FloatingChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isSending, setIsSending] = useState(false);
  const { t } = useTranslation();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setMessages([{ sender: 'bot', text: t('chatbot.greeting') }]);
    }
  }, [isOpen, t]);
  
  useEffect(() => {
    if (scrollAreaRef.current) {
        // Using `setTimeout` to make sure the scrolling happens after the new message is rendered.
        setTimeout(() => {
            const scrollableView = scrollAreaRef.current?.querySelector('div[data-radix-scroll-area-viewport]');
            if (scrollableView) {
                scrollableView.scrollTop = scrollableView.scrollHeight;
            }
        }, 100);
    }
  }, [messages]);


  const handleSendMessage = async () => {
    if (inputValue.trim() === "" || isSending) return;

    const userMessage: Message = { sender: 'user', text: inputValue };
    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsSending(true);

    try {
      const classification = await classifyContactFormMessage({ message: inputValue });
      const botResponse: Message = { 
        sender: 'bot', 
        text: `Sentiment: ${classification.sentiment}, Topic: ${classification.topic}, Priority: ${classification.priority}` 
      };
      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      console.error("Error calling AI flow:", error);
      const errorResponse: Message = { sender: 'bot', text: t('contact.form.error.description') };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      <div className="fixed bottom-6 left-6 z-50">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 20,
            delay: 1,
          }}
        >
          <Button
            size="icon"
            className="w-16 h-16 rounded-full shadow-lg"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={t('chatbot.toggle_button_label')}
          >
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0, scale: 0 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-8 h-8" />
                </motion.div>
              ) : (
                <motion.div
                  key="open"
                  initial={{ rotate: 90, opacity: 0, scale: 0 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -90, opacity: 0, scale: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <MessageCircle className="w-8 h-8" />
                </motion.div>
              )}
            </AnimatePresence>
          </Button>
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.5 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.5 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-24 left-6 z-50"
          >
            <Card className="w-80 h-[28rem] flex flex-col shadow-2xl">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="font-headline text-lg">{t('chatbot.title')}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow overflow-y-auto p-4">
                <ScrollArea className="h-full" ref={scrollAreaRef}>
                  <div className="flex flex-col space-y-4 pr-4">
                    {messages.map((message, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex items-start space-x-2 ${message.sender === 'user' ? 'justify-end' : ''}`}
                      >
                         {message.sender === 'bot' && <Bot className="w-6 h-6 text-primary flex-shrink-0" />}
                        <div className={`p-3 rounded-lg max-w-xs ${
                            message.sender === 'user'
                              ? 'bg-secondary text-secondary-foreground'
                              : 'bg-primary text-primary-foreground'
                          }`}>
                          <p className="text-sm">{message.text}</p>
                        </div>
                        {message.sender === 'user' && <User className="w-6 h-6 text-muted-foreground flex-shrink-0" />}
                      </motion.div>
                    ))}
                    {isSending && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-start space-x-2"
                      >
                        <Bot className="w-6 h-6 text-primary flex-shrink-0" />
                        <div className="bg-primary text-primary-foreground p-3 rounded-lg max-w-xs">
                           <div className="flex items-center justify-center space-x-1">
                                <span className="h-2 w-2 bg-primary-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="h-2 w-2 bg-primary-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="h-2 w-2 bg-primary-foreground rounded-full animate-bounce"></span>
                            </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
              <CardFooter className="p-4 border-t">
                <div className="w-full flex items-center space-x-2">
                  <Input 
                    type="text" 
                    placeholder={t('chatbot.input_placeholder')} 
                    className="flex-grow"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    disabled={isSending}
                  />
                  <Button size="icon" variant="ghost" onClick={handleSendMessage} disabled={isSending}>
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default FloatingChatbot;
