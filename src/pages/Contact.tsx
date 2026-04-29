import { useState } from "react";
import Layout from "@/components/Layout";
import { MapPin, Phone, MessageCircle, Mail, Send } from "lucide-react";
import { getWhatsAppLink } from "@/data/categories";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    const message = form.message.trim();
    if (!name || !message) return;

    // Send via WhatsApp as fallback (no backend)
    const waMessage = `Hi, my name is ${name}.${form.phone ? ` Phone: ${form.phone}.` : ""}${form.email ? ` Email: ${form.email}.` : ""}\n\n${message}`;
    window.open(getWhatsAppLink(waMessage), "_blank");
    toast({ title: "Redirecting to WhatsApp", description: "Your message is being sent via WhatsApp." });
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-16 max-w-5xl">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-center mb-8">Contact Us</h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info + Map */}
          <div className="space-y-5">
            <div className="grid gap-4">
              {[
                { icon: MapPin, color: "primary", title: "Our Address", content: " Ramprasad Chambers, Behind Kirad Hospital, 368/3, 368, Pune-2, near Shradha Medical, New Nana Peth, Pune, Maharashtra 411002" },
                { icon: Phone, color: "primary", title: "Phone", content: "+91 80555 59501", href: "tel:+918055559501" },
                { icon: MessageCircle, color: "whatsapp", title: "WhatsApp", content: "Chat with us on WhatsApp", href: getWhatsAppLink("Hi, I'd like to inquire about your products."), external: true },
                { icon: Mail, color: "primary", title: "Email", content: "solankitraderspune@gmail.com", href: "mailto:solankitraderspune@gmail.com" },
              ].map((item) => (
                <div key={item.title} className="bg-card border border-border rounded-xl p-4 flex items-start gap-4">
                  <div className={`w-10 h-10 bg-${item.color}/10 rounded-full flex items-center justify-center shrink-0`}>
                    <item.icon className={`text-${item.color}`} size={18} />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-sm mb-0.5">{item.title}</h3>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className={`text-muted-foreground text-xs hover:text-${item.color} transition-colors`}
                      >
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-muted-foreground text-xs">{item.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="rounded-xl overflow-hidden border border-border h-56">
              <iframe
                title="HardwareHub Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d118074.69066289326!2d73.7551732390625!3d18.509249015154605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c043c5449f07%3A0xc5b0e4fa08877956!2sSolanki%20Traders!5e1!3m2!1sen!2sin!4v1772699556615!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card border border-border rounded-xl p-6 md:p-8">
            <h2 className="font-heading text-xl font-bold mb-1">Send Us a Message</h2>
            <p className="text-muted-foreground text-sm mb-6">We'll get back to you as soon as possible</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Name *</label>
                <Input
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  maxLength={100}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Email</label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  maxLength={255}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Phone</label>
                <Input
                  type="tel"
                  placeholder="+91 XXXXX XXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  maxLength={15}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Message *</label>
                <Textarea
                  placeholder="Tell us what you need..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  maxLength={1000}
                  rows={4}
                />
              </div>
              <Button type="submit" className="w-full gap-2">
                <Send size={16} /> Send via WhatsApp
              </Button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
