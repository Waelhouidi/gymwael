import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

export const TestsResults = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="Résultats des Tests" 
        subtitle="Tests Unitaires & Tests d'Intégration"
        icon={CheckCircle}
      />

      <div className="flex gap-6 mt-8">
        {/* Tests Unitaires */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1"
        >
          <div className="rounded-xl border-2 border-accent/30 bg-card/50 backdrop-blur-sm overflow-hidden">
            <div className="p-3 bg-accent/10 border-b border-accent/20">
              <h3 className="text-lg font-bold text-accent text-center">Tests Unitaires</h3>
            </div>
            <img 
              src="/images/ResTestUnit.jpg" 
              alt="Résultats Tests Unitaires"
              className="w-full h-auto object-contain"
            />
          </div>
        </motion.div>

        {/* Tests d'Intégration */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex-1"
        >
          <div className="rounded-xl border-2 border-primary/30 bg-card/50 backdrop-blur-sm overflow-hidden">
            <div className="p-3 bg-primary/10 border-b border-primary/20">
              <h3 className="text-lg font-bold text-primary text-center">Tests d'Intégration</h3>
            </div>
            <img 
              src="/images/RestTestIntegration.jpg" 
              alt="Résultats Tests d'Intégration"
              className="w-full h-auto object-contain"
            />
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-6 flex justify-center gap-8"
      >
        <div className="flex items-center gap-2 text-sm">
          <span className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-muted-foreground">Tests Passés</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="w-3 h-3 rounded-full bg-accent" />
          <span className="text-muted-foreground">Couverture Complète</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-muted-foreground">Validation OK</span>
        </div>
      </motion.div>

      <SlideNavigation 
        currentSlide={27} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/tests-unit")}
        onNext={() => navigate("/slides/tests-e2e")}
      />
    </SlideContainer>
  );
};
