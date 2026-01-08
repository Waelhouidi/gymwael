import { motion } from "framer-motion";
import { Layout } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { CodeBlock } from "@/components/presentation/CodeBlock";
import { useNavigate } from "react-router-dom";

const folderStructure = `src/
├── pages/
│   ├── client/               (8 pages)
│   │   ├── ClientDashboard.tsx
│   │   ├── CollectiveClasses.tsx
│   │   ├── Coaching.tsx
│   │   └── ...
│   ├── coach/                (8 pages)
│   │   ├── CoachDashboard.tsx
│   │   ├── Availability.tsx
│   │   └── ...
│   ├── admin/                (10 pages)
│   │   ├── AdminDashboard.tsx
│   │   ├── Users.tsx
│   │   └── ...
│   └── shared/               (4 pages)
│       ├── Login.tsx
│       └── Register.tsx
├── components/
│   ├── common/               (Shared components)
│   ├── admin/                (Admin-specific)
│   └── ui/                   (UI components)
├── services/                 (API calls)
├── hooks/                    (Custom hooks)
└── utils/                    (Helpers)`;

const technologies = [
  { name: "React Query", description: "Data fetching & caching" },
  { name: "Axios", description: "HTTP client" },
  { name: "Zustand", description: "State management" },
  { name: "React Hook Form", description: "Forms & validation" },
  { name: "Tailwind CSS", description: "Styling framework" },
];

export const FrontendStructure = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle 
        text="Frontend Structure" 
        subtitle="Architecture React - Organisation par Rôles"
        icon={Layout}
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
            title="Structure du Projet React"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-6"
        >
          <div className="p-6 rounded-xl border border-accent/30 bg-card">
            <h3 className="text-lg font-bold text-gradient mb-4">Technologies & Libraries</h3>
            <div className="space-y-3">
              {technologies.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                  className="flex items-start gap-3 p-3 rounded-lg bg-accent/5 border border-accent/20"
                >
                  <span className="text-accent mt-0.5">•</span>
                  <div>
                    <div className="font-semibold text-foreground">{tech.name}</div>
                    <div className="text-sm text-muted-foreground">{tech.description}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
              <div className="text-2xl font-bold text-gradient mb-1">30+</div>
              <div className="text-xs text-muted-foreground">Pages</div>
            </div>
            <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
              <div className="text-2xl font-bold text-gradient mb-1">50+</div>
              <div className="text-xs text-muted-foreground">Composants</div>
            </div>
            <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
              <div className="text-2xl font-bold text-gradient mb-1">3</div>
              <div className="text-xs text-muted-foreground">Rôles</div>
            </div>
          </div>
        </motion.div>
      </div>

      <SlideNavigation 
        currentSlide={23} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/backend-controllers")}
        onNext={() => navigate("/slides/frontend-pages")}
      />
    </SlideContainer>
  );
};
