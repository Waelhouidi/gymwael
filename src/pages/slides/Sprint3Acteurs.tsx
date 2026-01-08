import { motion } from "framer-motion";
import { Users, User, UserCog, Shield } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

const acteurs = [
  {
    role: "CLIENT",
    icon: User,
    color: "accent",
    actions: [
      "Partage code parrai­nage",
      "Suivre ses filleuls",
      "Consulter catalogue produits",
      
    ],
  },
  {
    role: "COACH",
    icon: UserCog,
    color: "primary",
    actions: [
      "Gerer disponibilités",
      "Consulter statistiques",
      
    ],
  },
  {
    role: "ADMIN",
    icon: Shield,
    color: "secondary",
    actions: [
      "Gerer catalogue produits",
      "Consulter statistiques"
      
    ],
  },
];

export const Sprint3Acteurs = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer backgroundGradient>
      <SlideTitle 
        text="Sprint 3 - Acteurs & Fonctionnalités" 
        subtitle="Paiement Stripe & Statistiques"
        icon={Users}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {acteurs.map((acteur, index) => (
          <motion.div
            key={acteur.role}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="group"
          >
            <div className={`p-6 rounded-xl border border-${acteur.color}/30 bg-card hover:border-${acteur.color}/50 transition-all duration-300 h-full`}>
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-3 rounded-lg bg-${acteur.color}/10 border border-${acteur.color}/20`}>
                  <acteur.icon className={`w-6 h-6 text-${acteur.color}`} />
                </div>
                <h3 className="text-xl font-bold text-gradient">
                  {acteur.role}
                </h3>
              </div>

              <ul className="space-y-3">
                {acteur.actions.map((action, idx) => (
                  <motion.li
                    key={action}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 + index * 0.15 + idx * 0.05 }}
                    className="flex items-start gap-2"
                  >
                    <span className="text-accent mt-1 shrink-0">✓</span>
                    <span className="text-sm text-foreground">{action}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-8 p-6 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm text-center"
      >
        <p className="text-lg text-muted-foreground">
          <span className="text-primary font-bold">3 acteurs</span> pour la gestion des <span className="text-accent font-bold">paiements Stripe</span> et des statistiques avancées
        </p>
      </motion.div>

      <SlideNavigation 
        currentSlide={20} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/sprint3-classes")}
        onNext={() => navigate("/slides/backend-architecture")}
      />
    </SlideContainer>
  );
};
