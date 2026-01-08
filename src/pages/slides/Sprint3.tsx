import { motion } from "framer-motion";
import { Gift, Package, BarChart3, CalendarRange } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { StatCard } from "@/components/presentation/StatCard";
import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: Gift,
    title: "Parrainage & Récompenses",
    description: "Programme de parrainage avec récompenses pour fidéliser les clients",
  },
  {
    icon: Package,
    title: "Catalogue Produits",
    description: "Gestion complète des produits avec stock et commandes",
  },
  {
    icon: BarChart3,
    title: "Statistiques & Dashboards",
    description: "Analytics avancés pour clients, coachs et administrateurs",
  },
  {
    icon: CalendarRange,
    title: "Planning Avancé",
    description: "Gestion optimisée des plannings et disponibilités",
  },
];

export const Sprint3 = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer backgroundGradient>
      <SlideTitle 
        text="SPRINT 3: Fonctionnalités Avancées" 
        subtitle="Optimisation et Expérience Enrichie"
        icon={Gift}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 mb-8">
        <StatCard
          icon={Gift}
          title="User Stories"
          value="9"
          delay={0.2}
        />
        <StatCard
          icon={Package}
          title="Modules"
          value="4"
          delay={0.3}
        />
        <StatCard
          icon={BarChart3}
          title="Analytics"
          value="Avancés"
          delay={0.4}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="group cursor-pointer"
          >
            <div className="relative p-6 rounded-xl border border-accent/30 bg-card hover:border-accent/50 transition-all duration-300 h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
              
              <div className="relative z-10">
                <div className="p-3 rounded-lg bg-accent/10 border border-accent/20 inline-block mb-4 group-hover:animate-glow-pulse">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                
                <h3 className="text-xl font-bold mb-3 text-gradient">
                  {feature.title}
                </h3>
                
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="mt-8 flex items-center justify-center"
      >
        <div className="relative w-full max-w-4xl aspect-video rounded-xl border-2 border-accent/30 bg-card/50 backdrop-blur-sm overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4 p-8">
              <Gift className="w-20 h-20 text-accent/40 mx-auto animate-pulse" />
              <p className="text-lg text-muted-foreground">
                Diagramme UC Sprint 3
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <SlideNavigation 
        currentSlide={17} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/sprint2-acteurs")}
        onNext={() => navigate("/slides/sprint3-uc")}
      />
    </SlideContainer>
  );
};
