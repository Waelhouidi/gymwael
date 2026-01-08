import { motion } from "framer-motion";
import { Network } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

export const ConceptionUC = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="Diagramme de Cas d'Utilisation" 
        subtitle="Vue Générale - Architecture Complète"
        icon={Network}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8 flex items-center justify-center"
      >
        <div className="relative w-full max-w-5xl rounded-xl border-2 border-primary/30 bg-card/50 backdrop-blur-sm overflow-hidden group">
          <img 
            src="/images/cas_utilisation_general.jpg" 
            alt="Diagramme de Cas d'Utilisation Général"
            className="w-full h-auto object-contain"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-8 grid grid-cols-3 gap-4"
      >
        <div className="p-4 rounded-lg border border-border/50 bg-card/30 text-center">
          <div className="text-2xl font-bold text-primary mb-1">12+</div>
          <div className="text-sm text-muted-foreground">Use Cases</div>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-card/30 text-center">
          <div className="text-2xl font-bold text-accent mb-1">4</div>
          <div className="text-sm text-muted-foreground">Acteurs</div>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-card/30 text-center">
          <div className="text-2xl font-bold text-secondary mb-1">Entonnoir</div>
          <div className="text-sm text-muted-foreground">Architecture</div>
        </div>
      </motion.div>

      <SlideNavigation 
        currentSlide={8} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/clean-architecture")}
        onNext={() => navigate("/slides/sprint1-overview")}
      />
    </SlideContainer>
  );
};
