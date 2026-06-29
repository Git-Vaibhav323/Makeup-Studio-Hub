import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  service: z.string().min(1, 'Please select a service'),
  date: z.string().optional(),
  message: z.string().min(10, 'Please provide more details'),
});

type FormValues = z.infer<typeof formSchema>;

export default function Contact() {
  const { toast } = useToast();
  
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      service: '',
      date: '',
      message: '',
    },
  });

  const onSubmit = (data: FormValues) => {
    console.log(data);
    toast({
      title: "Inquiry Sent",
      description: "We have received your message and will be in touch shortly.",
    });
    form.reset();
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Details & Map Side */}
          <div className="w-full lg:w-5/12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-sm tracking-[0.2em] uppercase text-primary mb-4 block">
                Connect With Us
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6">
                Reserve Your Date
              </h2>
              <p className="text-foreground/70 text-lg font-light mb-12">
                Our calendar fills up months in advance. Reach out today to check availability for your special date and schedule a consultation.
              </p>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-foreground mb-1">The Atelier</h4>
                    <p className="text-foreground/70 font-light text-sm">
                      124 Luxury Lane, Suite 300<br />
                      Beverly Hills, CA 90210
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary shrink-0">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-foreground mb-1">Call Us</h4>
                    <p className="text-foreground/70 font-light text-sm">
                      +1 (555) 123-4567<br />
                      Mon-Sat, 9am to 6pm
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-foreground mb-1">Email</h4>
                    <p className="text-foreground/70 font-light text-sm">
                      hello@luminastudio.com
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="w-full h-48 bg-muted border border-border flex items-center justify-center relative overflow-hidden grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                <div className="absolute inset-0 bg-background/10 mix-blend-multiply" />
                <div className="text-center z-10 p-4 bg-background/80 backdrop-blur-sm rounded">
                  <MapPin className="mx-auto mb-2 text-primary" size={24} />
                  <span className="text-sm font-medium tracking-wider uppercase text-foreground">Interactive Map</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Form Side */}
          <div className="w-full lg:w-7/12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-background p-8 md:p-12 border border-border/50 shadow-xl relative"
            >
              {/* WhatsApp Floating Button */}
              <a 
                href="https://wa.me/15551234567" 
                target="_blank" 
                rel="noreferrer"
                className="absolute -top-6 -right-6 md:-right-8 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform duration-300 z-20 flex items-center gap-2 group"
              >
                <MessageCircle size={24} />
                <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-500 font-medium text-sm">
                  WhatsApp Us
                </span>
              </a>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-widest text-foreground/60">Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Jane Doe" className="rounded-none border-t-0 border-x-0 border-b border-border bg-transparent focus-visible:ring-0 focus-visible:border-primary px-0 pb-2 h-10" {...field} />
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
                          <FormLabel className="text-xs uppercase tracking-widest text-foreground/60">Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="jane@example.com" type="email" className="rounded-none border-t-0 border-x-0 border-b border-border bg-transparent focus-visible:ring-0 focus-visible:border-primary px-0 pb-2 h-10" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-widest text-foreground/60">Phone Number</FormLabel>
                          <FormControl>
                            <Input placeholder="+1 (555) 000-0000" type="tel" className="rounded-none border-t-0 border-x-0 border-b border-border bg-transparent focus-visible:ring-0 focus-visible:border-primary px-0 pb-2 h-10" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="date"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-xs uppercase tracking-widest text-foreground/60">Event Date</FormLabel>
                          <FormControl>
                            <Input placeholder="DD/MM/YYYY" type="date" className="rounded-none border-t-0 border-x-0 border-b border-border bg-transparent focus-visible:ring-0 focus-visible:border-primary px-0 pb-2 h-10 text-foreground/80" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-widest text-foreground/60">Service Required</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger className="rounded-none border-t-0 border-x-0 border-b border-border bg-transparent focus:ring-0 focus:border-primary px-0 pb-2 h-10 rounded-none shadow-none">
                              <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className="rounded-none border-border">
                            <SelectItem value="bridal">Bridal Makeup</SelectItem>
                            <SelectItem value="party">Party Makeup</SelectItem>
                            <SelectItem value="prewedding">Pre-Wedding Shoot</SelectItem>
                            <SelectItem value="airbrush">Airbrush HD Makeup</SelectItem>
                            <SelectItem value="other">Other Inquiry</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs uppercase tracking-widest text-foreground/60">Event Details</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about your event, location, time to be ready, and bridal party size..." 
                            className="resize-none rounded-none border-t-0 border-x-0 border-b border-border bg-transparent focus-visible:ring-0 focus-visible:border-primary px-0 pb-2 min-h-[100px]" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full rounded-none h-14 bg-foreground text-background hover:bg-primary transition-colors text-sm uppercase tracking-widest mt-4"
                  >
                    Submit Inquiry
                  </Button>
                </form>
              </Form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
