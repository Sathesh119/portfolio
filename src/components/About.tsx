import { Card } from "@/components/ui/card";
import { Award, Target, TrendingUp } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">
            About <span className="text-primary">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mb-12" />
          
          <Card className="p-8 mb-8 border-border bg-card">
            <div className="flex items-start gap-4 mb-6">
              <Target className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Career Objective</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To leverage my AWS Solutions Architect and DevSecOps expertise to build secure, scalable, 
                  and cost-optimized cloud infrastructures that drive business resilience, automation, 
                  and operational excellence.
                </p>
              </div>
            </div>
          </Card>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 border-border bg-card hover:border-primary/50 transition-all duration-300">
              <Award className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2 text-foreground">Certified Professional</h3>
              <p className="text-sm text-muted-foreground">
                AWS Certified Solutions Architect Associate with expertise in architecting highly 
                available and cost-efficient cloud systems.
              </p>
            </Card>
            
            <Card className="p-6 border-border bg-card hover:border-primary/50 transition-all duration-300">
              <TrendingUp className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2 text-foreground">Results-Driven</h3>
              <p className="text-sm text-muted-foreground">
                Proven track record of achieving ~30% cost reduction through optimization strategies 
                while maintaining peak performance.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
