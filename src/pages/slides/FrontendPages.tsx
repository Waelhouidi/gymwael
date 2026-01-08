import { motion } from "framer-motion";
import { User, UserCog, Shield } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

const roles = [
  {
    name: "CLIENT",
    icon: User,
    color: "accent",
    count: 8,
    pages: [
      "ClientDashboard",
      "CollectiveClasses",
      "Coaching",
      "Subscriptions",
      "Products",
      "Articles",
      "Notifications",
      "Profile",
    ],
  },
  {
    name: "COACH",
    icon: UserCog,
    color: "primary",
    count: 8,
    pages: [
      "CoachDashboard",
      "CollectiveClasses",
      "Availability",
      "Reservations",
      "Articles",
      "Products",
      "Notifications",
      "Profile",
    ],
  },
  {
    name: "ADMIN",
    icon: Shield,
    color: "secondary",
    count: 10,
    pages: [
      "AdminDashboard",
      "Users (CRUD)",
      "CollectiveClasses (CRUD)",
      "Subscriptions",
      "Payments",
      "Products",
      "Articles (Validation)",
      "VirtualCards",
      "Settings",
      "Analytics",
    ],
  },
];

export const FrontendPages = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer backgroundGradient>
      <SlideTitle 
        text="Frontend Pages" 
        subtitle="30+ Pages Organisées par Rôle"
        icon={User}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {roles.map((role, index) => (
          <motion.div
            key={role.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            className="group"
          >
            <div className={`p-6 rounded-xl border border-${role.color}/30 bg-card hover:border-${role.color}/50 transition-all duration-300 h-full`}>
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-lg bg-${role.color}/10 border border-${role.color}/20`}>
                    <role.icon className={`w-6 h-6 text-${role.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-gradient">
                    {role.name}
                  </h3>
                </div>
                <div className={`px-3 py-1 rounded-full bg-${role.color}/10 border border-${role.color}/20`}>
                  <span className={`text-sm font-bold text-${role.color}`}>{role.count}</span>
                </div>
              </div>

              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
                {role.pages.map((page, idx) => (
                  <motion.div
                    key={page}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 + index * 0.15 + idx * 0.03 }}
                    className="flex items-center gap-2 p-2 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                  >
                    <span className="text-accent text-xs">•</span>
                    <span className="text-sm text-foreground font-medium">{page}</span>
                  </motion.div>
                ))}
              </div>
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
          <span className="text-primary font-bold">Architecture modulaire</span> avec séparation claire des responsabilités par rôle
        </p>
      </motion.div>

      <SlideNavigation 
        currentSlide={24} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/frontend-structure")}
        onNext={() => navigate("/slides/test-strategy")}
      />
    </SlideContainer>
  );
};
