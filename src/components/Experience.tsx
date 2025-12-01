import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    company: "New Bazaar Technologies (ShopSe)",
    location: "Bangalore",
    role: "DevSecOps Engineer",
    period: "Feb 2024 - Present",
    highlights: [
      "Managed AWS resources including IAM, VPC, EC2, ELB, ASG, EBS, S3, RDS, CloudWatch, CloudTrail, EventBridge, WAF & Shield",
      "Automated workflows with AWS Lambda to improve operational efficiency and reduce manual overhead",
      "Developed Jenkins-based CI/CD pipelines integrating Docker for containerization and Docker Swarm for orchestration",
      "Configured Wazuh SIEM and Filebeat → ELK Stack for centralized log analysis, alerting, and threat detection",
      "Participated in ISO, PCI, and SAR-DL audits, resolving all AWS Security Hub findings",
      "Implemented cost optimization initiatives resulting in ~30% reduction in monthly billing",
    ],
  },
  {
    company: "Sketch Brahma Technologies",
    location: "Bangalore",
    role: "Associate DevOps Engineer",
    period: "Nov 2022 - Feb 2024",
    highlights: [
      "Managed AWS Services (EC2, ECS, EBS, S3, RDS, AMI, ELB, ASG, IAM, VPC, Route53)",
      "Built and maintained CI/CD pipelines using Jenkins",
      "Infrastructure as Code using Terraform and configuration management using Ansible",
      "Handled daily incidents, changes, and troubleshooting",
      "AWS cost optimization and Linux system administration",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">
            Work <span className="text-primary">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mb-12" />
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card key={index} className="p-8 border-border bg-card hover:border-primary/50 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div className="flex items-start gap-4 mb-4 md:mb-0">
                    <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                      <Briefcase className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">{exp.role}</h3>
                      <p className="text-lg text-primary">{exp.company}</p>
                      <p className="text-sm text-muted-foreground">{exp.location}</p>
                    </div>
                  </div>
                  <Badge variant="outline" className="border-primary/30 text-primary font-mono text-xs self-start">
                    <Calendar className="h-3 w-3 mr-1" />
                    {exp.period}
                  </Badge>
                </div>
                
                <ul className="space-y-3">
                  {exp.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-muted-foreground">
                      <span className="text-primary mt-1">▸</span>
                      <span className="text-sm leading-relaxed">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
