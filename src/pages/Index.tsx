import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Dumbbell, PlayCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen gradient-dark flex items-center justify-center p-8">
      <div className="text-center space-y-8 max-w-4xl mx-auto">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
          className="inline-block p-8 rounded-3xl bg-primary/10 border-2 border-primary/30 animate-glow-pulse"
        >
          <Dumbbell className="w-24 h-24 text-primary" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="space-y-4"
        >
          <h1 className="text-6xl md:text-8xl font-black tracking-tight text-gradient">
            JNB FITNESS
          </h1>
          <p className="text-2xl md:text-3xl text-foreground/90 font-medium">
            Présentation Professionnelle Interactive
          </p>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Plateforme complète de gestion de salle de sport - Stack moderne: ASP.NET Core 8, React 18, MySQL
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
        >
          <Button 
            size="lg" 
            className="gap-2 text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
            onClick={() => navigate("/slides/cover")}
          >
            <PlayCircle className="w-5 h-5" />
            Démarrer la Présentation
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="pt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center"
        >
          <div className="p-6 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm">
            <div className="text-3xl font-bold text-gradient mb-2">36</div>
            <div className="text-sm text-muted-foreground">Slides Complètes</div>
          </div>
          <div className="p-6 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm">
            <div className="text-3xl font-bold text-gradient mb-2">3-Tier</div>
            <div className="text-sm text-muted-foreground">Architecture</div>
          </div>
          <div className="p-6 rounded-xl border border-border/50 bg-card/30 backdrop-blur-sm">
            <div className="text-3xl font-bold text-gradient mb-2">Full-Stack</div>
            <div className="text-sm text-muted-foreground">Solution Moderne</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="pt-8 text-sm text-muted-foreground/60"
        >
          <p>Utilisez les flèches ← → pour naviguer entre les slides</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Index;
