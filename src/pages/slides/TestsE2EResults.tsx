import { motion } from "framer-motion";
import { Video, CheckCircle } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

export const TestsE2EResults = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="Résultats Tests E2E" 
        subtitle="Démonstration Playwright - Scénarios Complets"
        icon={Video}
      />

      <div className="flex flex-col items-center mt-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-5xl"
        >
          <div className="rounded-xl border-2 border-accent/30 bg-card/50 backdrop-blur-sm overflow-hidden">
            <div className="p-3 bg-accent/10 border-b border-accent/20 flex items-center gap-2">
              <Video className="w-5 h-5 text-accent" />
              <h3 className="text-lg font-bold text-accent">Exécution des Tests E2E - Playwright</h3>
            </div>
            <div className="p-4">
              <video 
                src="/images/ResTestSystem.mp4" 
                controls
                autoPlay
                muted
                loop
                className="w-full h-auto rounded-lg"
                style={{ maxHeight: '450px' }}
              >
                Votre navigateur ne supporte pas la lecture de vidéos.
              </video>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 flex justify-center gap-8"
        >
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span className="text-muted-foreground">Tests Passés</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="w-3 h-3 rounded-full bg-accent" />
            <span className="text-muted-foreground">Cross-Browser</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-muted-foreground">Scénarios Complets</span>
          </div>
        </motion.div>
      </div>

      <SlideNavigation 
        currentSlide={29} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/tests-e2e")}
        onNext={() => navigate("/slides/devops-tools")}
      />
    </SlideContainer>
  );
};
