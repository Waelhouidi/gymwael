import { motion } from "framer-motion";
import { Box } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

export const Sprint2Classes = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="Diagramme de Classe Sprint 2" 
        subtitle="Entities Blog & Notifications"
        icon={Box}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8 flex items-center justify-center"
      >
        <div className="relative w-full max-w-5xl rounded-xl border-2 border-secondary/30 bg-card/50 backdrop-blur-sm overflow-hidden">
          <img 
            src="/images/classeSprint2.jpg" 
            alt="Diagramme de Classe Sprint 2"
            className="w-full h-auto object-contain"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-8 grid grid-cols-4 gap-4"
      >
        <div className="p-4 rounded-lg border border-border/50 bg-card/30 text-center">
          <div className="text-lg font-bold text-gradient mb-1">Article</div>
          <div className="text-xs text-muted-foreground">Blog</div>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-card/30 text-center">
          <div className="text-lg font-bold text-gradient mb-1">Notification</div>
          <div className="text-xs text-muted-foreground">Alertes</div>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-card/30 text-center">
          <div className="text-lg font-bold text-gradient mb-1">Newsletter</div>
          <div className="text-xs text-muted-foreground">Abonnement</div>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-card/30 text-center">
          <div className="text-lg font-bold text-gradient mb-1">Rappel</div>
          <div className="text-xs text-muted-foreground">Automatique</div>
        </div>
      </motion.div>

      <SlideNavigation 
        currentSlide={15} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/sprint2-uc")}
        onNext={() => navigate("/slides/sprint2-acteurs")}
      />
    </SlideContainer>
  );
};
