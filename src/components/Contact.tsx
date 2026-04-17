import { useState, useRef } from 'react';
import { Mail, Phone, ChevronDown, Send, Loader2, CheckCircle } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { motion } from 'framer-motion';

type FormState = 'idle' | 'sending' | 'success' | 'error';

export const Contact = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobilePhoneExpanded, setIsMobilePhoneExpanded] = useState(false);
  const isMobile = useIsMobile();
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState<FormState>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    try {
      const mailtoLink = `mailto:aditya75871@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(formData.name)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;
      window.open(mailtoLink, '_self');
      setFormState('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormState('idle'), 3000);
    } catch {
      setFormState('error');
      setTimeout(() => setFormState('idle'), 3000);
    }
  };

  return (
    <section id="contact" className="py-10 sm:py-14 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-6 sm:mb-8"
        >
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-heading font-bold gradient-text mb-2">
            Get In Touch
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
            Ready to collaborate? Let's discuss your next project
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="glass-card p-4 rounded-xl h-full">
              <h3 className="text-sm font-bold mb-4 gradient-text">Contact Info</h3>
              <div className="space-y-2">
                <a href="mailto:aditya75871@gmail.com"
                  className="flex items-center gap-2.5 p-2.5 rounded-lg hover:bg-muted/20 transition-all group">
                  <div className="w-8 h-8 bg-foreground rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-3.5 h-3.5 text-background" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-xs group-hover:text-primary transition-colors">Email</p>
                    <p className="text-muted-foreground text-[10px] truncate">aditya75871@gmail.com</p>
                  </div>
                </a>

                <div
                  onMouseEnter={() => !isMobile && setIsHovered(true)}
                  onMouseLeave={() => !isMobile && setIsHovered(false)}
                >
                  <div
                    className="flex items-center gap-2.5 p-2.5 rounded-lg hover:bg-muted/20 transition-all group cursor-pointer"
                    onClick={() => isMobile && setIsMobilePhoneExpanded(!isMobilePhoneExpanded)}
                    role="button" tabIndex={0}
                  >
                    <div className="w-8 h-8 bg-foreground rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-3.5 h-3.5 text-background" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-xs group-hover:text-primary transition-colors">Phone</p>
                      <p className="text-muted-foreground text-[10px]">
                        {(isMobilePhoneExpanded && isMobile) || isHovered ? '+91 7569051904' : 'Tap to reveal'}
                      </p>
                    </div>
                    <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isHovered || isMobilePhoneExpanded ? 'rotate-180' : ''}`} />
                  </div>
                  {(isHovered || (isMobile && isMobilePhoneExpanded)) && (
                    <div className="mt-1 mx-2 p-2 rounded-lg border border-border/30 bg-card/80 text-center">
                      <a href="tel:+917569051904" className="text-xs hover:text-primary transition-colors">+91 7569051904</a>
                      <p className="text-[10px] text-muted-foreground mt-0.5">Mon-Fri, 9AM-6PM IST</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div className="glass-card p-4 rounded-xl">
              <h3 className="text-sm font-bold mb-4 gradient-text">Send a Message</h3>
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="contact-name" className="block text-[10px] font-medium mb-1 text-foreground">Name</label>
                    <input id="contact-name" type="text" required value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg bg-muted/30 border border-border/50 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all text-xs"
                      placeholder="Your name" />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-[10px] font-medium mb-1 text-foreground">Email</label>
                    <input id="contact-email" type="email" required value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full px-3 py-2 rounded-lg bg-muted/30 border border-border/50 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all text-xs"
                      placeholder="your@email.com" />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-[10px] font-medium mb-1 text-foreground">Message</label>
                  <textarea id="contact-message" required rows={4} value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    className="w-full px-3 py-2 rounded-lg bg-muted/30 border border-border/50 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all resize-none text-xs"
                    placeholder="Tell me about your project..." />
                </div>
                <button type="submit" disabled={formState === 'sending'}
                  className="btn-sleek-primary w-full px-4 py-2 text-xs font-semibold flex items-center justify-center gap-1.5 disabled:opacity-60">
                  {formState === 'sending' && <Loader2 className="w-3 h-3 animate-spin" />}
                  {formState === 'success' && <CheckCircle className="w-3 h-3" />}
                  {formState === 'idle' && <Send className="w-3 h-3" />}
                  {formState === 'error' && <Send className="w-3 h-3" />}
                  {formState === 'idle' && 'Send Message'}
                  {formState === 'sending' && 'Opening mail...'}
                  {formState === 'success' && 'Sent!'}
                  {formState === 'error' && 'Try again'}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
