import { motion } from "framer-motion";
import { TestTube } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

const testLevels = [
  {
    name: "Unit Tests",
    percentage: 60,
    tools: "NUnit + NSubstitute",
    color: "from-accent/30 to-accent/10",
    size: "h-48",
  },
  {
    name: "Integration Tests",
    percentage: 30,
    tools: "NUnit + NSubstitute",
    color: "from-primary/30 to-primary/10",
    size: "h-32",
  },
  {
    name: "E2E Tests",
    percentage: 10,
    tools: "Playwright",
    color: "from-secondary/30 to-secondary/10",
    size: "h-20",
  },
];

export const TestStrategy = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="Stratégie de Tests" 
        subtitle="Pyramide de Test - Couverture Complète"
        icon={TestTube}
      />

      <div className="flex flex-col items-center mt-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-full max-w-2xl"
        >
          <div className="space-y-4">
            {testLevels.map((level, index) => (
              <motion.div
                key={level.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 + (testLevels.length - 1 - index) * 0.2 }}
                className={`${level.size} mx-auto flex items-center justify-center`}
                style={{ width: `${100 - index * 20}%` }}
              >
                <div className={`w-full h-full rounded-xl border-2 border-primary/30 bg-gradient-to-br ${level.color} backdrop-blur-sm p-6 flex flex-col items-center justify-center gap-2 hover:scale-105 transition-all duration-300`}>
                  <h3 className="text-2xl font-bold text-gradient">
                    {level.name}
                  </h3>
                  <p className="text-3xl font-black text-primary">
                    {level.percentage}%
                  </p>
                  <p className="text-sm text-muted-foreground font-medium">
                    {level.tools}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-16 grid grid-cols-3 gap-6 w-full max-w-4xl"
        >
          <div className="p-6 rounded-xl border border-border/50 bg-card text-center">
            <div className="text-3xl font-bold text-gradient mb-2">85%+</div>
            <div className="text-sm text-muted-foreground">Couverture Code</div>
          </div>
          <div className="p-6 rounded-xl border border-border/50 bg-card text-center">
            <div className="text-3xl font-bold text-gradient mb-2">150+</div>
            <div className="text-sm text-muted-foreground">Tests Totaux</div>
          </div>
          <div className="p-6 rounded-xl border border-border/50 bg-card text-center">
            <div className="text-3xl font-bold text-gradient mb-2">CI/CD</div>
            <div className="text-sm text-muted-foreground">Automatisés</div>
          </div>
        </motion.div>
      </div>

      <SlideNavigation 
        currentSlide={25} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/frontend-pages")}
        onNext={()=> navigate("/slides/tests-unit")}
      />
    </SlideContainer>
  );
};
