import { motion } from "framer-motion";
import { Github, Container } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

export const DevopsDemo = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="GitHub & Docker" 
        subtitle="Démonstration - Outils DevOps Utilisés"
        icon={Github}
      />

      <div className="flex gap-6 mt-8">
        {/* GitHub */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex-1"
        >
          <div className="rounded-xl border-2 border-accent/30 bg-card/50 backdrop-blur-sm overflow-hidden">
            <div className="p-3 bg-accent/10 border-b border-accent/20 flex items-center gap-2">
              <Github className="w-5 h-5 text-accent" />
              <h3 className="text-lg font-bold text-accent">GitHub Repository</h3>
            </div>
            <img 
              src="/images/github.jpg" 
              alt="GitHub Repository"
              className="w-full h-auto object-contain"
            />
          </div>
        </motion.div>

        {/* Docker */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex-1"
        >
          <div className="rounded-xl border-2 border-primary/30 bg-card/50 backdrop-blur-sm overflow-hidden">
            <div className="p-3 bg-primary/10 border-b border-primary/20 flex items-center gap-2">
              <Container className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-primary">Docker Hub</h3>
            </div>
            <img 
              src="/images/docker.jpg" 
              alt="Docker Hub"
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
          <span className="w-3 h-3 rounded-full bg-accent" />
          <span className="text-muted-foreground">Version Control</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-muted-foreground">Containerisation</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="w-3 h-3 rounded-full bg-green-500" />
          <span className="text-muted-foreground">Déploiement</span>
        </div>
      </motion.div>

      <SlideNavigation 
        currentSlide={30} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/devops-tools")}
        onNext={() => navigate("/slides/security")}
      />
    </SlideContainer>
  );
};
