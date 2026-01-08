import { motion } from "framer-motion";
import { Sparkles, ShoppingCart, Smartphone, Brain, Globe } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

const phases = [
  {
    quarter: "Q1 2026",
    title: "E-commerce Produits",
    icon: ShoppingCart,
    features: [
      "Panier d'achat complet",
      "Paiement réel (Stripe/PayPal)",
      "Gestion commandes & livraisons",
      "Stock en temps réel",
    ],
  },
  {
    quarter: "Q2 2026",
    title: "Mobile App",
    icon: Smartphone,
    features: [
      "Application React Native",
      "Push notifications",
      "Mode offline",
      "Sync automatique",
    ],
  },
  {
    quarter: "Q3 2026",
    title: "IA & Analytics",
    icon: Brain,
    features: [
      "Recommandation coachs",
      "Prédiction attrition clients",
      "Dashboard analytics avancé",
      "ML pour optimisation planning",
    ],
  },
  {
    quarter: "Q4 2026",
    title: "Multi-langue & Régions",
    icon: Globe,
    features: [
      "Support i18n",
      "Multiple devises",
      "Gestion multi-salles",
      "Géolocalisation",
    ],
  },
];

export const Future = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer backgroundGradient>
      <SlideTitle 
        text="Futur du Projet" 
        subtitle="Roadmap 2026-2027 - Évolutions Planifiées"
        icon={Sparkles}
      />

      <div className="mt-12 relative">
        {/* Timeline horizontal line */}
        <div className="hidden md:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-secondary" />

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {phases.map((phase, index) => (
            <motion.div
              key={phase.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.15 + 0.2 }}
                className="hidden md:flex absolute top-20 left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-primary/20 border-2 border-primary items-center justify-center backdrop-blur-sm z-10"
              >
                <phase.icon className="w-6 h-6 text-primary" />
              </motion.div>

              <div className="pt-0 md:pt-32">
                <div className="p-6 rounded-xl border border-primary/30 bg-card hover:border-primary/50 transition-all duration-300 h-full">
                  <div className="flex md:hidden items-center gap-3 mb-4">
                    <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                      <phase.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                      <span className="text-sm font-bold text-primary">{phase.quarter}</span>
                    </div>
                  </div>

                  <div className="hidden md:block mb-4">
                    <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-sm font-bold text-primary">
                      {phase.quarter}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-gradient mb-4">
                    {phase.title}
                  </h3>

                  <ul className="space-y-2">
                    {phase.features.map((feature, idx) => (
                      <motion.li
                        key={feature}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.15 + 0.4 + idx * 0.05 }}
                        className="flex items-start gap-2 text-sm"
                      >
                        <span className="text-accent mt-0.5">•</span>
                        <span className="text-muted-foreground">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="mt-12 p-6 rounded-xl border border-accent/30 bg-accent/5 backdrop-blur-sm text-center"
      >
        <p className="text-lg font-medium">
          <span className="text-gradient font-bold">Vision 2027:</span> Une plateforme fitness complète, intelligente et internationale
        </p>
      </motion.div>

      <SlideNavigation 
        currentSlide={34} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/statistics")}
        onNext={() => navigate("/slides/conclusion")}
      />
    </SlideContainer>
  );
};
