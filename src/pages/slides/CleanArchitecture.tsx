import { motion } from "framer-motion";
import { Box } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

const architectureLayers = [
  {
    name: "Domain",
    level: 1,
    size: "w-48 h-48",
    items: ["Entities", "Value Objects", "Interfaces"],
    color: "from-accent/30 to-accent/10",
    borderColor: "border-accent/60",
  },
  {
    name: "Application",
    level: 2,
    size: "w-64 h-64",
    items: ["Services", "DTOs", "MappingProfiles"],
    color: "from-primary/20 to-primary/5",
    borderColor: "border-primary/50",
  },
  {
    name: "Infrastructure",
    level: 3,
    size: "w-80 h-80",
    items: ["Repositories", "DbContext", "External Services"],
    color: "from-secondary/20 to-secondary/5",
    borderColor: "border-secondary/50",
  },
  {
    name: "Presentation/API",
    level: 4,
    size: "w-96 h-96",
    items: ["Controllers", "Middlewares", "JWT"],
    color: "from-destructive/15 to-destructive/5",
    borderColor: "border-destructive/40",
  },
];

export const CleanArchitecture = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer backgroundGradient>
      <SlideTitle 
        text="Clean Architecture" 
        subtitle="Architecture en couches - Séparation des responsabilités"
        icon={Box}
      />

      <div className="flex items-center justify-center mt-16 relative min-h-[500px]">
        {architectureLayers.map((layer, index) => (
          <motion.div
            key={layer.name}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              duration: 0.6, 
              delay: (architectureLayers.length - 1 - index) * 0.15,
              type: "spring",
              stiffness: 100
            }}
            className={`absolute ${layer.size} flex items-center justify-center`}
          >
            <div className={`w-full h-full rounded-full border-4 ${layer.borderColor} bg-gradient-to-br ${layer.color} backdrop-blur-sm p-8 flex flex-col items-center justify-center gap-3`}>
              <h3 className={`font-bold text-gradient ${index === 0 ? 'text-lg' : index === 1 ? 'text-xl' : index === 2 ? 'text-2xl' : 'text-3xl'}`}>
                {layer.name}
              </h3>
              {index === 0 && (
                <div className="text-center space-y-1">
                  {layer.items.map((item) => (
                    <p key={item} className="text-xs text-muted-foreground">
                      • {item}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {architectureLayers.map((layer, index) => (
          <div key={layer.name} className="p-4 rounded-lg border border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${layer.color}`} />
              <h4 className="font-semibold text-sm">{layer.name}</h4>
            </div>
            <ul className="space-y-1">
              {layer.items.map((item) => (
                <li key={item} className="text-xs text-muted-foreground">
                  • {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </motion.div>

      <SlideNavigation 
        currentSlide={7} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/environment")}
        onNext={() => navigate("/slides/conception-uc")}
      />
    </SlideContainer>
  );
};
