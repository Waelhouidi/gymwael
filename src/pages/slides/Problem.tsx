import { motion } from "framer-motion";
import { X, Calendar, Users, CreditCard, TrendingDown } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

const problems = [
  {
    icon: Calendar,
    title: "Gestion Manuelle des Réservations",
    description: "Processus lent et source d'erreurs"
  },
  {
    icon: Users,
    title: "Absence de Plateforme Unifiée",
    description: "Données dispersées, pas de centralisation"
  },
  {
    icon: TrendingDown,
    title: "Difficulté Suivi Clients/Coachs",
    description: "Aucune traçabilité des performances"
  },
  {
    icon: CreditCard,
    title: "Paiements Non Sécurisés",
    description: "Transactions manuelles, risques financiers"
  },
  {
    icon: TrendingDown,
    title: "Pas de Suivi Performance Coach",
    description: "Impossible d'évaluer la qualité du service"
  },
];

export const Problem = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="Problématique" 
        subtitle="Les défis du secteur fitness traditionnel"
        icon={X}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        {problems.map((problem, index) => (
          <motion.div
            key={problem.title}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="relative group"
          >
            <div className="p-6 rounded-xl border-2 border-destructive/30 bg-destructive/5 hover:border-destructive/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 shrink-0 animate-pulse">
                  <problem.icon className="w-6 h-6 text-destructive" />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start gap-2 mb-2">
                    <X className="w-5 h-5 text-destructive mt-1 shrink-0" />
                    <h3 className="text-lg font-semibold text-foreground">
                      {problem.title}
                    </h3>
                  </div>
                  <p className="text-muted-foreground">
                    {problem.description}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-12 p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm"
      >
        <p className="text-lg text-center text-muted-foreground">
          <span className="text-destructive font-semibold">Résultat:</span> Expérience utilisateur dégradée, perte de temps, et manque à gagner pour les salles de sport
        </p>
      </motion.div>

      <SlideNavigation 
        currentSlide={3} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/table-of-contents")}
        onNext={() => navigate("/slides/solution")}
      />
    </SlideContainer>
  );
};
