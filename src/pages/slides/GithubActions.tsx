import { motion } from "framer-motion";
import { GitBranch, CheckCircle } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

const pipelineStages = [
  { name: "Trigger", description: "Push to main branch", icon: "📥", color: "accent" },
  { name: "Build", description: ".NET + React build", icon: "🔨", color: "primary" },
  { name: "Run Tests", description: "NUnit + Playwright", icon: "✅", color: "accent" },
  { name: "Code Quality", description: "SonarQube analysis", icon: "📊", color: "secondary" },
  { name: "Build Docker", description: "Create container image", icon: "🐳", color: "primary" },
  { name: "Push Registry", description: "Upload to Docker Hub", icon: "📤", color: "accent" },
  { name: "Deploy", description: "Deploy to production", icon: "🚀", color: "secondary" },
];

export const GithubActions = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer backgroundGradient>
      <SlideTitle 
        text="GitHub Actions Pipeline" 
        subtitle="CI/CD Automatisé - Déploiement Continu"
        icon={GitBranch}
      />

      <div className="mt-12 max-w-4xl mx-auto">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-secondary" />

          <div className="space-y-6">
            {pipelineStages.map((stage, index) => (
              <motion.div
                key={stage.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative pl-20"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.15 + 0.2 }}
                  className={`absolute left-0 w-16 h-16 rounded-full bg-${stage.color}/10 border-2 border-${stage.color}/30 flex items-center justify-center text-2xl backdrop-blur-sm`}
                >
                  {stage.icon}
                </motion.div>

                <div className="p-6 rounded-xl border border-border/50 bg-card hover:border-primary/50 transition-all duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-gradient">{stage.name}</h3>
                    <CheckCircle className="w-5 h-5 text-accent" />
                  </div>
                  <p className="text-muted-foreground">{stage.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="mt-12 grid grid-cols-3 gap-4"
      >
        <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
          <div className="text-2xl font-bold text-gradient mb-1">Auto</div>
          <div className="text-sm text-muted-foreground">Automated Pipeline</div>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
          <div className="text-2xl font-bold text-gradient mb-1">7</div>
          <div className="text-sm text-muted-foreground">Pipeline Stages</div>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
          <div className="text-2xl font-bold text-gradient mb-1">CD</div>
          <div className="text-sm text-muted-foreground">Continuous Delivery</div>
        </div>
      </motion.div>

      <SlideNavigation 
        currentSlide={31} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/docker-architecture")}
        onNext={() => navigate("/slides/security")}
      />
    </SlideContainer>
  );
};
