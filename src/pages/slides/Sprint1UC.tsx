import { motion } from "framer-motion";
import { Network } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

export const Sprint1UC = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer backgroundGradient>
      <SlideTitle 
        text="Use Cases Sprint 1" 
        subtitle="Structure en Entonnoir - Convergence vers S'authentifier"
        icon={Network}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8 flex items-center justify-center"
      >
        <div className="relative w-full max-w-5xl rounded-xl border-2 border-primary/30 bg-card/50 backdrop-blur-sm overflow-hidden">
          <img 
            src="/images/UseCasesSprint1.jpg" 
            alt="Diagramme Use Cases Sprint 1"
            className="w-full h-auto object-contain"
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-8 p-6 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm"
      >
        <p className="text-center text-muted-foreground">
          <span className="text-primary font-bold">13 use cases</span> convergent vers le point central <span className="text-accent font-bold">"S'authentifier"</span> dans une structure en entonnoir
        </p>
      </motion.div>

      <SlideNavigation 
        currentSlide={10} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/sprint1-overview")}
        onNext={() => navigate("/slides/sprint1-classes")}
      />
    </SlideContainer>
  );
};
