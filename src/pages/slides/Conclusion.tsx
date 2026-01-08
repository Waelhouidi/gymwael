import { motion } from "framer-motion";
import { CheckCircle, Mail, Github, Linkedin, Sparkles } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const strengths = [
  "Clean Architecture avec séparation des couches",
  "Tests complets (Unitaires + E2E)",
  "DevOps automation (Docker + GitHub Actions)",
  "Sécurité JWT + Double-écriture",
];

export const Conclusion = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer backgroundGradient>
      <SlideTitle 
        text="Conclusion" 
        subtitle="JNB Fitness - Un projet full-stack complet"
        icon={Sparkles}
      />

      <div className="space-y-12 mt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="p-8 rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm"
        >
          <h3 className="text-2xl font-bold text-gradient mb-6">Points Forts du Projet</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {strengths.map((strength, index) => (
              <motion.div
                key={strength}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/20"
              >
                <CheckCircle className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span className="text-foreground font-medium">{strength}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="p-8 rounded-xl border border-accent/30 bg-accent/5 backdrop-blur-sm text-center"
        >
          <p className="text-xl font-medium mb-4">
            <span className="text-gradient text-2xl font-bold">JNB Fitness</span>
          </p>
          <p className="text-lg text-muted-foreground">
            Une plateforme complète & scalable pour révolutionner la gestion des salles de sport
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center space-y-6"
        >
          <h3 className="text-2xl font-bold">Contact & Ressources</h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button variant="outline" className="gap-2" size="lg">
              <Mail className="w-4 h-4" />
              contact@jnbfitness.com
            </Button>
            <Button variant="outline" className="gap-2" size="lg">
              <Github className="w-4 h-4" />
              GitHub Repository
            </Button>
            <Button variant="outline" className="gap-2" size="lg">
              <Linkedin className="w-4 h-4" />
              LinkedIn Profile
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="text-center pt-8"
        >
          <p className="text-muted-foreground">
            Merci pour votre attention
          </p>
          <p className="text-sm text-muted-foreground/60 mt-2">
            © 2025 JNB Fitness - Présentation Professionnelle
          </p>
        </motion.div>
      </div>

      <SlideNavigation 
        currentSlide={35} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/future")}
      />
    </SlideContainer>
  );
};
