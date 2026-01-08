import { motion } from "framer-motion";
import { Server } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { CodeBlock } from "@/components/presentation/CodeBlock";
import { useNavigate } from "react-router-dom";

const folderStructure = `JNBFitness/
├── Api/
│   ├── Controllers/          (15 contrôleurs)
│   │   ├── AuthController.cs
│   │   ├── UtilisateursController.cs
│   │   ├── ClientsController.cs
│   │   ├── CoachsController.cs
│   │   └── ...
│   ├── Middlewares/
│   │   ├── JwtMiddleware.cs
│   │   └── ExceptionMiddleware.cs
│   └── Program.cs
├── Application/
│   ├── Services/             (Business Logic)
│   ├── DTOs/                 (Data Transfer Objects)
│   └── MappingProfiles/      (AutoMapper)
├── Domain/
│   ├── Entities/             (20+ classes)
│   └── Interfaces/           (Repository contracts)
└── Infrastructure/
    ├── Repositories/         (Data access)
    ├── Database/             (DbContext, Migrations)
    └── ExternalServices/     (Email, etc.)`;

export const BackendArchitecture = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="Backend Architecture" 
        subtitle="Structure .NET - Clean Architecture"
        icon={Server}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <CodeBlock
            code={folderStructure}
            language="text"
            title="Structure du Projet .NET"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-4"
        >
          <div className="p-6 rounded-xl border border-primary/30 bg-card">
            <h3 className="text-lg font-bold text-gradient mb-4">Couches Principales</h3>
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
                <div className="font-semibold text-primary mb-1">Api Layer</div>
                <p className="text-sm text-muted-foreground">Controllers, Middlewares, JWT</p>
              </div>
              <div className="p-3 rounded-lg bg-accent/5 border border-accent/20">
                <div className="font-semibold text-accent mb-1">Application Layer</div>
                <p className="text-sm text-muted-foreground">Services, DTOs, Mapping</p>
              </div>
              <div className="p-3 rounded-lg bg-secondary/5 border border-secondary/20">
                <div className="font-semibold text-secondary mb-1">Domain Layer</div>
                <p className="text-sm text-muted-foreground">Entities, Interfaces</p>
              </div>
              <div className="p-3 rounded-lg bg-muted/50 border border-border">
                <div className="font-semibold text-foreground mb-1">Infrastructure Layer</div>
                <p className="text-sm text-muted-foreground">Repositories, DbContext</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
              <div className="text-2xl font-bold text-gradient mb-1">15</div>
              <div className="text-sm text-muted-foreground">Contrôleurs</div>
            </div>
            <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
              <div className="text-2xl font-bold text-gradient mb-1">20+</div>
              <div className="text-sm text-muted-foreground">Entities</div>
            </div>
          </div>
        </motion.div>
      </div>

      <SlideNavigation 
        currentSlide={21} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/sprint3-acteurs")}
        onNext={() => navigate("/slides/backend-controllers")}
      />
    </SlideContainer>
  );
};
