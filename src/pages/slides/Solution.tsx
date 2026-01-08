import { motion } from "framer-motion";
import { CheckCircle, Laptop, Brain, Shield, BarChart } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

const solutions = [
  {
    icon: Laptop,
    title: "Plateforme Digitale Complète",
    description: "Interface web moderne et intuitive pour tous les acteurs"
  },
  {
    icon: Brain,
    title: "Gestion Intelligente",
    description: "Automatisation des réservations, planning et disponibilités"
  },
  {
    icon: Shield,
    title: "Sécurité & Paiements",
    description: "Wallet virtuel sécurisé avec double-écriture et JWT"
  },
  {
    icon: BarChart,
    title: "Analytics & Suivi",
    description: "Tableaux de bord temps réel pour clients, coachs et admins"
  },
];

export const Solution = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer backgroundGradient>
      <SlideTitle 
        text="Solution" 
        subtitle="JNB Fitness: Une plateforme complète et moderne"
        icon={CheckCircle}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        {solutions.map((solution, index) => (
          <motion.div
            key={solution.title}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="relative group cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative p-8 rounded-xl border border-primary/30 bg-card/80 backdrop-blur-sm hover:border-primary/60 transition-all duration-300 h-full">
              <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 inline-block mb-6 group-hover:animate-glow-pulse">
                <solution.icon className="w-8 h-8 text-primary" />
              </div>
              
              <h3 className="text-xl font-bold text-gradient mb-3">
                {solution.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {solution.description}
              </p>

              <div className="absolute top-4 right-4">
                <CheckCircle className="w-6 h-6 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-12 p-8 rounded-xl border border-accent/30 bg-accent/5 backdrop-blur-sm"
      >
        <p className="text-xl text-center font-medium">
          <span className="text-accent">✓</span> Une solution <span className="text-gradient font-bold">full-stack moderne</span> qui transforme l'expérience fitness
        </p>
      </motion.div>

      <SlideNavigation 
        currentSlide={4} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/problem")}
        onNext={() => navigate("/slides/architecture")}
      />
    </SlideContainer>
  );
};
