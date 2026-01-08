import { motion } from "framer-motion";
import { Rocket, Github, Container } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

const tools = [
  {
    name: "GitHub",
    icon: Github,
    color: "accent",
    features: [
      "Version Control",
      "Pull Requests",
      "Code Review",
      "Issues Tracking",
    ],
  },
  {
    name: "Docker",
    icon: Container,
    color: "primary",
    features: [
      "Containerisation Backend",
      "Dockerfile optimisé",
      "Docker Compose",
      "Images hub.docker.com",
    ],
  },
];

export const DevopsTools = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer backgroundGradient>
      <SlideTitle 
        text="DevOps Tools" 
        subtitle="Automatisation & Déploiement Continu"
        icon={Rocket}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
        {tools.map((tool, index) => (
          <motion.div
            key={tool.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="group cursor-pointer"
          >
            <div className={`relative p-6 rounded-xl border border-${tool.color}/30 bg-card hover:border-${tool.color}/50 transition-all duration-300 h-full`}>
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
              
              <div className="relative z-10">
                <div className={`p-4 rounded-xl bg-${tool.color}/10 border border-${tool.color}/20 inline-block mb-6 group-hover:animate-glow-pulse`}>
                  <tool.icon className={`w-8 h-8 text-${tool.color}`} />
                </div>
                
                <h3 className="text-xl font-bold text-gradient mb-4">
                  {tool.name}
                </h3>
                
                <ul className="space-y-2">
                  {tool.features.map((feature, idx) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.4 + index * 0.15 + idx * 0.05 }}
                      className="flex items-start gap-2 text-sm"
                    >
                      <span className="text-accent mt-0.5">✓</span>
                      <span className="text-muted-foreground">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-12 grid grid-cols-2 gap-4 max-w-2xl mx-auto"
      >
        <div className="p-6 rounded-lg border border-border/50 bg-card/50 text-center">
          <div className="text-2xl font-bold text-gradient mb-1">Git</div>
          <div className="text-sm text-muted-foreground">Version Control</div>
        </div>
        <div className="p-6 rounded-lg border border-border/50 bg-card/50 text-center">
          <div className="text-2xl font-bold text-gradient mb-1">Docker</div>
          <div className="text-sm text-muted-foreground">Containers</div>
        </div>
      </motion.div>

      <SlideNavigation 
        currentSlide={29} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/tests-e2e-results")}
        onNext={() => navigate("/slides/devops-demo")}
      />
    </SlideContainer>
  );
};
