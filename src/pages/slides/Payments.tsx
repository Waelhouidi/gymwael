import { motion } from "framer-motion";
import { Wallet, ArrowRightLeft } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

export const Payments = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer backgroundGradient>
      <SlideTitle 
        text="Système de Paiements" 
        subtitle="Wallet Virtuel & Double-Écriture"
        icon={Wallet}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="p-8 rounded-xl border border-primary/30 bg-card"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
              <Wallet className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-2xl font-bold text-gradient">Carte Virtuelle</h3>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
              <div className="font-semibold text-foreground mb-2">Wallet Interne</div>
              <p className="text-sm text-muted-foreground">
                Chaque utilisateur possède un wallet virtuel avec un solde en centimes
              </p>
            </div>
            <div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
              <div className="font-semibold text-foreground mb-2">Identifiant Unique</div>
              <p className="text-sm text-muted-foreground">
                Carte identifiée par ID utilisateur + numéro unique
              </p>
            </div>
            <div className="p-4 rounded-lg bg-secondary/5 border border-secondary/20">
              <div className="font-semibold text-foreground mb-2">Traçabilité</div>
              <p className="text-sm text-muted-foreground">
                Historique complet de toutes les transactions
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="p-8 rounded-xl border border-accent/30 bg-card"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-lg bg-accent/10 border border-accent/20">
              <ArrowRightLeft className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-2xl font-bold text-gradient">Transferts</h3>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 rounded-lg bg-accent/5 border border-accent/20">
              <div className="font-semibold text-foreground mb-2">Double-Écriture</div>
              <p className="text-sm text-muted-foreground">
                Chaque transfert génère 2 lignes: DEBIT (source) + CREDIT (destination)
              </p>
            </div>
            <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
              <div className="font-semibold text-foreground mb-2">Atomique</div>
              <p className="text-sm text-muted-foreground">
                Opérations en transaction pour garantir la cohérence
              </p>
            </div>
            <div className="p-4 rounded-lg bg-secondary/5 border border-secondary/20">
              <div className="font-semibold text-foreground mb-2">Audit Trail</div>
              <p className="text-sm text-muted-foreground">
                Toutes les transactions sont loguées et traçables
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-8 p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm"
      >
        <h4 className="text-center font-bold text-lg mb-4">Exemple de Transfert</h4>
        <div className="flex items-center justify-center gap-8">
          <div className="p-6 rounded-xl border-2 border-destructive/30 bg-destructive/5 text-center">
            <div className="text-sm text-muted-foreground mb-2">Client A</div>
            <div className="text-2xl font-bold text-destructive">-100€</div>
            <div className="text-xs text-muted-foreground mt-2">DEBIT</div>
          </div>
          
          <ArrowRightLeft className="w-12 h-12 text-primary animate-pulse" />
          
          <div className="p-6 rounded-xl border-2 border-accent/30 bg-accent/5 text-center">
            <div className="text-sm text-muted-foreground mb-2">Admin</div>
            <div className="text-2xl font-bold text-accent">+100€</div>
            <div className="text-xs text-muted-foreground mt-2">CREDIT</div>
          </div>
        </div>
      </motion.div>

      <SlideNavigation 
        currentSlide={32} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/security")}
        onNext={() => navigate("/slides/statistics")}
      />
    </SlideContainer>
  );
};
