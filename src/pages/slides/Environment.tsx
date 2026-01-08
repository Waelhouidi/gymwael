import { motion } from "framer-motion";
import { Code2, Database, TestTube } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { StatCard } from "@/components/presentation/StatCard";
import { useNavigate } from "react-router-dom";

const backendTools = [
  { name: ".NET 8", description: "Framework backend moderne" },
  { name: "Visual Studio 2022", description: "IDE professionnel" },
  { name: "NUnit + NSubstitute", description: "Tests unitaires & mocks" },
  { name: "Clean Architecture", description: "Pattern architectural" },
];

const frontendTools = [
  { name: "React 18+", description: "Library UI moderne" },
  { name: "VS Code", description: "Éditeur léger" },
  { name: "Playwright", description: "Tests E2E" },
  { name: "Tailwind CSS", description: "Framework CSS utility-first" },
];

const databaseTools = [
  { name: "MySQL 8.0", description: "Base de données relationnelle" },
  { name: "WAMP Server", description: "Environnement local" },
  { name: "Entity Framework Core", description: "ORM .NET" },
  { name: "Migrations", description: "Gestion versions DB" },
];

export const Environment = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="Environnement de Développement" 
        subtitle="Stack technique & outils utilisés"
        icon={Code2}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 mb-8">
        <StatCard
          icon={Code2}
          title="Backend"
          value="ASP.NET Core"
          delay={0.2}
        />
        <StatCard
          icon={Code2}
          title="Frontend"
          value="React 18+"
          delay={0.3}
        />
        <StatCard
          icon={Database}
          title="Database"
          value="MySQL 8.0"
          delay={0.4}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="p-6 rounded-xl border border-primary/30 bg-card/50"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <Code2 className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-gradient">Backend</h3>
          </div>
          <ul className="space-y-3">
            {backendTools.map((tool, idx) => (
              <motion.li
                key={tool.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.6 + idx * 0.1 }}
                className="flex flex-col gap-1"
              >
                <span className="font-semibold text-foreground">{tool.name}</span>
                <span className="text-sm text-muted-foreground">{tool.description}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="p-6 rounded-xl border border-accent/30 bg-card/50"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-accent/10 border border-accent/20">
              <Code2 className="w-5 h-5 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-gradient">Frontend</h3>
          </div>
          <ul className="space-y-3">
            {frontendTools.map((tool, idx) => (
              <motion.li
                key={tool.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.8 + idx * 0.1 }}
                className="flex flex-col gap-1"
              >
                <span className="font-semibold text-foreground">{tool.name}</span>
                <span className="text-sm text-muted-foreground">{tool.description}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="p-6 rounded-xl border border-secondary/30 bg-card/50"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-secondary/10 border border-secondary/20">
              <Database className="w-5 h-5 text-secondary" />
            </div>
            <h3 className="text-xl font-bold text-gradient">Database</h3>
          </div>
          <ul className="space-y-3">
            {databaseTools.map((tool, idx) => (
              <motion.li
                key={tool.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 1 + idx * 0.1 }}
                className="flex flex-col gap-1"
              >
                <span className="font-semibold text-foreground">{tool.name}</span>
                <span className="text-sm text-muted-foreground">{tool.description}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>

      <SlideNavigation 
        currentSlide={6} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/architecture")}
        onNext={() => navigate("/slides/clean-architecture")}
      />
    </SlideContainer>
  );
};
