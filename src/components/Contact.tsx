import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mb-12" />
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="p-6 border-border bg-card text-center hover:border-primary/50 transition-all duration-300">
              <div className="inline-flex p-3 rounded-lg bg-primary/10 border border-primary/20 mb-4">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Email</h3>
              <a 
                href="mailto:satheshdvps@gmail.com" 
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                satheshdvps@gmail.com
              </a>
            </Card>
            
            <Card className="p-6 border-border bg-card text-center hover:border-primary/50 transition-all duration-300">
              <div className="inline-flex p-3 rounded-lg bg-primary/10 border border-primary/20 mb-4">
                <Phone className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Phone</h3>
              <a 
                href="tel:+919952446675" 
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                +91 99524 46675
              </a>
            </Card>
            
            <Card className="p-6 border-border bg-card text-center hover:border-primary/50 transition-all duration-300">
              <div className="inline-flex p-3 rounded-lg bg-primary/10 border border-primary/20 mb-4">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Location</h3>
              <p className="text-sm text-muted-foreground">
                Udumalpet, Tiruppur
                <br />
                Tamil Nadu, India
              </p>
            </Card>
          </div>
          
          <Card className="p-8 border-border bg-card">
            <div className="text-center">
              <p className="text-muted-foreground mb-6">
                I'm always open to discussing new opportunities, collaborations, or just having a conversation about DevOps and cloud technologies.
              </p>
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
                onClick={() => window.location.href = 'mailto:satheshdvps@gmail.com'}
              >
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
