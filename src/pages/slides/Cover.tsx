import { motion } from "framer-motion";
import { Dumbbell } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

export const Cover = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer backgroundGradient>
      <div className="flex flex-col items-center justify-center text-center space-y-8">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
          className="p-6 rounded-2xl bg-primary/10 border-2 border-primary/30 animate-glow-pulse"
        >
          <Dumbbell className="w-20 h-20 text-primary" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-6"
        >
          <h1 className="text-7xl md:text-8xl font-black tracking-tight text-gradient">
            JNB FITNESS
          </h1>
          
          <p className="text-2xl md:text-3xl text-foreground/90 max-w-3xl mx-auto font-medium">
            Plateforme Complète de Gestion de Salle de Sport
          </p>

          <div className="flex flex-col gap-2 text-muted-foreground">
            <p className="text-lg">
              <span className="text-accent font-semibold">Backend:</span> ASP.NET Core 8 
              <span className="mx-3">|</span>
              <span className="text-accent font-semibold">Frontend:</span> React.js
              <span className="mx-3">|</span>
              <span className="text-accent font-semibold">Database:</span> MySQL
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="pt-8 space-y-4"
        >
          
          
          <div className="space-y-4 text-muted-foreground/80">
            <p className="text-base font-medium">Réalisé par:</p>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
              <div className="flex flex-col items-center gap-3">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/50 shadow-lg shadow-primary/20 flex items-center justify-center bg-card">
                  <img 
                    src="/images/wael.png" 
                    alt="wael houidi"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-lg font-semibold text-foreground">houidi wael</span>
              </div>
              
              <span className="hidden md:inline text-4xl text-primary">&</span>
              
              <div className="flex flex-col items-center gap-3">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-accent/50 shadow-lg shadow-accent/20 flex items-center justify-center bg-card">
                  <img 
                    src="/images/wael.png" 
                    alt="Dorra Chaabane"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-lg font-semibold text-foreground">Wael Houidi</span>
              </div>
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground/60 pt-2">
            Décembre 2025
          </p>
        </motion.div>
      </div>

      <SlideNavigation 
        currentSlide={1} 
        totalSlides={35}
        onNext={() => navigate("/slides/table-of-contents")}
      />
    </SlideContainer>
  );
};
