import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cloud, Shield, Container, Activity, Database, Code } from "lucide-react";

const skillCategories = [
  {
    icon: Cloud,
    title: "AWS Core Services",
    skills: ["EC2", "S3", "EBS", "EFS", "IAM", "VPC", "RDS", "CloudFront", "Route53", "Lambda", "CloudFormation", "Elastic Beanstalk"],
  },
  {
    icon: Shield,
    title: "Security & Compliance",
    skills: ["ISO 27001", "PCI DSS", "SAR-DL", "SOC-2","WAF", "Shield", "KMS", "Certificate Manager", "Secrets Manager", "GuardDuty", "Inspector"],
  },
  {
    icon: Container,
    title: "Containerization & DevOps",
    skills: ["Docker", "ECS", "EKS", "Fargate", "ECR", "Jenkins", "JFrog", "CodePipeline", "Terraform", "Ansible"],
  },
  {
    icon: Activity,
    title: "Monitoring & Observability",
    skills: ["ELK Stack", "Wazuh-SIEM", "Filebeat", "CloudWatch", "CloudTrail", "Cost Anomaly Detection"],
  },
  {
    icon: Database,
    title: "Analytics & Data",
    skills: ["Athena", "Metabase", "NiFi", "RDS", "PostgreSQL", "ETL Workflows"],
  },
  {
    icon: Code,
    title: "Additional Tools",
    skills: ["Nginx", "Linux", "AWS CLI", "Git", "Blue-Green Deployment", "SonarQube"],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">
            Technical <span className="text-primary">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-primary mx-auto mb-12" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => {
              const IconComponent = category.icon;
              return (
                <Card key={index} className="p-6 border-border bg-card hover:border-primary/50 transition-all duration-300 group">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
                      <IconComponent className="h-5 w-5 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, idx) => (
                      <Badge 
                        key={idx} 
                        variant="secondary" 
                        className="bg-secondary/50 hover:bg-primary/20 hover:border-primary/40 border-border transition-colors text-xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
