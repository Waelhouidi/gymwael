import { motion } from "framer-motion";
import { Zap, CheckCircle, Calendar, Target } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { StatCard } from "@/components/presentation/StatCard";
import { useNavigate } from "react-router-dom";

const objectives = [
  { name: "Auth & JWT", completed: true },
  { name: "Wallet Virtuel", completed: true },
  { name: "Abonnements", completed: true },
  { name: "Coaching", completed: true },
];

export const Sprint1Overview = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="SPRINT 1: MVP" 
        subtitle="Minimum Viable Product - Fonctionnalités Essentielles"
        icon={Zap}
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12 mb-8">
        <StatCard
          icon={Calendar}
          title="Durée"
          value="2"
          unit="semaines"
          delay={0.2}
        />
        <StatCard
          icon={Target}
          title="User Stories"
          value="18"
          delay={0.3}
        />
        <StatCard
          icon={CheckCircle}
          title="Statut"
          value="100%"
          delay={0.4}
        />
        <StatCard
          icon={Zap}
          title="Objectifs"
          value="4"
          delay={0.5}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {objectives.map((objective, index) => (
          <motion.div
            key={objective.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
            className="relative group"
          >
            <div className="p-6 rounded-xl border border-primary/30 bg-card hover:border-accent/50 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-foreground">
                  {objective.name}
                </h3>
                <CheckCircle className="w-6 h-6 text-accent" />
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                  className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                />
              </div>
              <p className="text-sm text-muted-foreground mt-2">Complété ✓</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        className="mt-8 p-6 rounded-xl border border-accent/30 bg-accent/5 backdrop-blur-sm text-center"
      >
        <p className="text-lg font-medium">
          <span className="text-accent font-bold">Sprint 1</span> établit les fondations solides du projet avec l'authentification, la gestion des paiements et les réservations
        </p>
      </motion.div>

      <SlideNavigation 
        currentSlide={9} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/conception-uc")}
        onNext={() => navigate("/slides/sprint1-uc")}
      />
    </SlideContainer>
  );
};
