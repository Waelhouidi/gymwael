import { motion } from "framer-motion";
import { Layers, ArrowDown } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

const layers = [
  {
    name: "FRONTEND",
    subtitle: "Couche Présentation",
    tech: "React.js",
    color: "from-accent/20 to-accent/5",
    borderColor: "border-accent/50",
  },
  {
    name: "BACKEND",
    subtitle: "Logique Métier",
    tech: "ASP.NET Core 8",
    color: "from-primary/20 to-primary/5",
    borderColor: "border-primary/50",
  },
  {
    name: "DATABASE",
    subtitle: "Persistance",
    tech: "MySQL 8.0",
    color: "from-secondary/20 to-secondary/5",
    borderColor: "border-secondary/50",
  },
];

export const Architecture = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="Architecture Générale" 
        subtitle="Architecture 3-tiers moderne"
        icon={Layers}
      />

      <div className="flex flex-col items-center gap-6 mt-12 max-w-3xl mx-auto">
        {layers.map((layer, index) => (
          <motion.div
            key={layer.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="w-full"
          >
            <div className={`relative p-8 rounded-xl border-2 ${layer.borderColor} bg-gradient-to-br ${layer.color} backdrop-blur-sm group hover:scale-105 transition-all duration-300`}>
              <div className="text-center space-y-2">
                <h3 className="text-3xl font-black text-gradient">
                  {layer.name}
                </h3>
                <p className="text-sm text-muted-foreground font-medium">
                  {layer.subtitle}
                </p>
                <div className="pt-2">
                  <span className="px-4 py-1.5 rounded-full bg-background/50 border border-border/50 text-sm font-medium inline-block">
                    {layer.tech}
                  </span>
                </div>
              </div>
            </div>

            {index < layers.length - 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                className="flex flex-col items-center my-4"
              >
                <ArrowDown className="w-8 h-8 text-primary animate-bounce" />
                <span className="text-xs text-muted-foreground mt-2 font-medium">
                  {index === 0 ? "API REST / JWT" : "SQL"}
                </span>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-12 grid grid-cols-3 gap-4 max-w-3xl mx-auto"
      >
        <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
          <p className="text-sm text-muted-foreground mb-1">Communication</p>
          <p className="font-semibold text-accent">RESTful API</p>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
          <p className="text-sm text-muted-foreground mb-1">Sécurité</p>
          <p className="font-semibold text-primary">JWT Tokens</p>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
          <p className="text-sm text-muted-foreground mb-1">Pattern</p>
          <p className="font-semibold text-secondary">Clean Architecture</p>
        </div>
      </motion.div>

      <SlideNavigation 
        currentSlide={5} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/solution")}
        onNext={() => navigate("/slides/environment")}
      />
    </SlideContainer>
  );
};
