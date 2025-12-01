import { Card } from "@/components/ui/card";
import { Award, CheckCircle } from "lucide-react";

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">
            Certifications <span className="text-primary">& Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mb-12" />
          
          <Card className="p-8 border-border bg-card hover:border-primary/50 transition-all duration-300">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/20 shrink-0">
                {/* <Award className="h-12 w-12 text-primary" /> */}
                <img src="/public/AWS_CERTIFICATE.png" alt="certificate" className="h-12 w-12"/>
              </div>
              
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  AWS Certified Solutions Architect - Associate
                </h3>
                <p className="text-muted-foreground mb-4">
                  Validated expertise in designing distributed systems and applications on AWS platform
                </p>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Architecting highly available and cost-efficient systems</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Strong observability and compliance measures</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    <span>Cloud infrastructure best practices</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
