import { motion } from "framer-motion";
import { Workflow } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

export const Sprint3UC = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="Diagramme de Cas d'Utilisation Sprint 3" 
        subtitle="Paiement & Statistiques"
        icon={Workflow}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8 flex items-center justify-center"
      >
        <div className="relative w-full max-w-5xl rounded-xl border-2 border-primary/30 bg-card/50 backdrop-blur-sm overflow-hidden shadow-lg">
          <img 
            src="/images/UseCasesSprint3.jpg" 
            alt="Diagramme de Cas d'Utilisation Sprint 3"
            className="w-full h-auto object-contain"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-6 flex justify-center gap-4"
      >
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="w-3 h-3 rounded-full bg-green-500" />
          <span>Paiement Stripe</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="w-3 h-3 rounded-full bg-blue-500" />
          <span>Statistiques</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="w-3 h-3 rounded-full bg-purple-500" />
          <span>Rapports</span>
        </div>
      </motion.div>

      <SlideNavigation 
        currentSlide={18} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/sprint3")}
        onNext={() => navigate("/slides/sprint3-classes")}
      />
    </SlideContainer>
  );
};
