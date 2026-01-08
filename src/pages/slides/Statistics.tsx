import { motion } from "framer-motion";
import { BarChart3, FileCode, Layers, TestTube, CheckCircle, FileText } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { StatCard } from "@/components/presentation/StatCard";
import { useNavigate } from "react-router-dom";

export const Statistics = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="Statistiques du Projet" 
        subtitle="Chiffres Clés & Métriques"
        icon={BarChart3}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <StatCard
          icon={FileText}
          title="Slides Présentation"
          value="30"
          delay={0.2}
        />
        <StatCard
          icon={FileCode}
          title="Contrôleurs .NET"
          value="15"
          delay={0.3}
        />
        <StatCard
          icon={Layers}
          title="Pages React"
          value="30+"
          delay={0.4}
        />
        <StatCard
          icon={Layers}
          title="Composants"
          value="50+"
          delay={0.5}
        />
        <StatCard
          icon={TestTube}
          title="Couverture Tests"
          value="85"
          unit="%+"
          delay={0.6}
        />
        <StatCard
          icon={CheckCircle}
          title="User Stories"
          value="55"
          delay={0.7}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="p-6 rounded-xl border border-primary/30 bg-card">
          <h3 className="text-xl font-bold text-gradient mb-4">Backend (.NET)</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-sm text-muted-foreground">Contrôleurs API</span>
              <span className="font-bold text-primary">15</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-sm text-muted-foreground">Endpoints REST</span>
              <span className="font-bold text-primary">50+</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-sm text-muted-foreground">Entities</span>
              <span className="font-bold text-primary">20+</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-sm text-muted-foreground">Tests Unitaires</span>
              <span className="font-bold text-primary">100+</span>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-xl border border-accent/30 bg-card">
          <h3 className="text-xl font-bold text-gradient mb-4">Frontend (React)</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-sm text-muted-foreground">Pages</span>
              <span className="font-bold text-accent">30+</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-sm text-muted-foreground">Composants</span>
              <span className="font-bold text-accent">50+</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-sm text-muted-foreground">Rôles Utilisateur</span>
              <span className="font-bold text-accent">3</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-sm text-muted-foreground">Tests E2E</span>
              <span className="font-bold text-accent">15+</span>
            </div>
          </div>
        </div>
      </motion.div>

      <SlideNavigation 
        currentSlide={33} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/payments")}
        onNext={() => navigate("/slides/future")}
      />
    </SlideContainer>
  );
};
