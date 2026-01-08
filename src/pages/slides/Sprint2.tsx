import { motion } from "framer-motion";
import { FileText, Bell, Mail, Clock } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { StatCard } from "@/components/presentation/StatCard";
import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: FileText,
    title: "Articles Blog",
    description: "Système de publication avec brouillon, validation et publication",
  },
  {
    icon: Bell,
    title: "Notifications",
    description: "Système de notifications en temps réel pour tous les utilisateurs",
  },
  {
    icon: Mail,
    title: "Newsletter",
    description: "Gestion des abonnements et envoi de newsletters",
  },
  {
    icon: Clock,
    title: "Rappels Automatiques",
    description: "Notifications automatiques pour les réservations et événements",
  },
];

export const Sprint2 = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="SPRINT 2: Blog & Notifications" 
        subtitle="Communication et Engagement Utilisateur"
        icon={FileText}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 mb-8">
        <StatCard
          icon={FileText}
          title="User Stories"
          value="10"
          delay={0.2}
        />
        <StatCard
          icon={Bell}
          title="Fonctionnalités"
          value="4"
          delay={0.3}
        />
        <StatCard
          icon={Clock}
          title="Durée"
          value="2"
          unit="semaines"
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
            <div className="relative p-6 rounded-xl border border-primary/30 bg-card hover:border-primary/50 transition-all duration-300 h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />
              
              <div className="relative z-10">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 inline-block mb-4 group-hover:animate-glow-pulse">
                  <feature.icon className="w-6 h-6 text-primary" />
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
        <div className="relative w-full max-w-4xl aspect-video rounded-xl border-2 border-primary/30 bg-card/50 backdrop-blur-sm overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4 p-8">
              <FileText className="w-20 h-20 text-primary/40 mx-auto animate-pulse" />
              <p className="text-lg text-muted-foreground">
                Diagramme UC Sprint 2
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      <SlideNavigation 
        currentSlide={13} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/sprint1-acteurs")}
        onNext={() => navigate("/slides/sprint2-uc")}
      />
    </SlideContainer>
  );
};
