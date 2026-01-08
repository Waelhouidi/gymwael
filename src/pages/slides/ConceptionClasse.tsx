import { motion } from "framer-motion";
import { Box } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

export const ConceptionClasse = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer backgroundGradient>
      <SlideTitle 
        text="Diagramme de Classe" 
        subtitle="Entities Principales - Relations Complètes"
        icon={Box}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8 flex items-center justify-center"
      >
        <div className="relative w-full max-w-5xl aspect-video rounded-xl border-2 border-secondary/30 bg-card/50 backdrop-blur-sm overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4 p-8">
              <Box className="w-24 h-24 text-secondary/40 mx-auto animate-pulse" />
              <p className="text-xl text-muted-foreground">
                Insérer votre diagramme de Classe Général
              </p>
              <p className="text-sm text-muted-foreground/60">
                Format recommandé: PNG/SVG haute résolution
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-8 grid grid-cols-2 gap-4"
      >
        <div className="p-4 rounded-lg border border-border/50 bg-card/30 text-center">
          <div className="text-2xl font-bold text-gradient mb-1">20+</div>
          <div className="text-sm text-muted-foreground">Classes Métier</div>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-card/30 text-center">
          <div className="text-2xl font-bold text-gradient mb-1">Complexes</div>
          <div className="text-sm text-muted-foreground">Relations</div>
        </div>
      </motion.div>

      <SlideNavigation 
        currentSlide={6} 
        totalSlides={30}
        onPrevious={() => navigate("/slides/conception-uc")}
        onNext={() => navigate("/slides/architecture")}
      />
    </SlideContainer>
  );
};
