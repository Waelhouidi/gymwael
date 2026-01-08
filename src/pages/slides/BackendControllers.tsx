import { motion } from "framer-motion";
import { Terminal } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

const controllers = [
  { name: "AuthController", endpoints: "POST /login, /register", roles: "All" },
  { name: "UtilisateursController", endpoints: "CRUD profil", roles: "All" },
  { name: "ClientsController", endpoints: "GET liste, détails", roles: "Admin, Coach" },
  { name: "CoachsController", endpoints: "GET, PUT profil", roles: "Admin, Coach" },
  { name: "AbonnementsController", endpoints: "CRUD, GET actifs", roles: "Admin, Client" },
  { name: "CoursCollectifsController", endpoints: "CRUD courses, sessions", roles: "Admin" },
  { name: "ReservationsCoachingController", endpoints: "Booking, cancel, complete", roles: "Client, Coach" },
  { name: "ReservationsCoursController", endpoints: "Booking, participants", roles: "Client, Admin" },
  { name: "DisponibilitesController", endpoints: "CRUD disponibilités", roles: "Coach" },
  { name: "PaiementsController", endpoints: "POST, GET historique", roles: "Admin, Client" },
  { name: "TransfertsController", endpoints: "Transferts wallet", roles: "Admin, Client" },
  { name: "ProduitsController", endpoints: "CRUD produits", roles: "Admin" },
  { name: "ArticlesController", endpoints: "CRUD articles, validation", roles: "Admin, Coach" },
  { name: "CartesController", endpoints: "Wallet management", roles: "Admin" },
  { name: "NotificationsController", endpoints: "GET, Mark as read", roles: "All" },
];

export const BackendControllers = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer backgroundGradient>
      <SlideTitle 
        text="Backend Controllers" 
        subtitle="15 Contrôleurs RESTful API"
        icon={Terminal}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-12 overflow-hidden rounded-xl border border-border/50 bg-card"
      >
        <div className="max-h-[500px] overflow-y-auto">
          <table className="w-full">
            <thead className="sticky top-0 bg-card/95 backdrop-blur-sm border-b border-border">
              <tr>
                <th className="text-left p-4 font-bold text-primary">Contrôleur</th>
                <th className="text-left p-4 font-bold text-accent">Endpoints Principaux</th>
                <th className="text-left p-4 font-bold text-secondary">Rôles</th>
              </tr>
            </thead>
            <tbody>
              {controllers.map((controller, index) => (
                <motion.tr
                  key={controller.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                  className="border-b border-border/30 hover:bg-primary/5 transition-colors"
                >
                  <td className="p-4">
                    <span className="font-semibold text-foreground">{controller.name}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-muted-foreground font-mono">{controller.endpoints}</span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/20">
                      {controller.roles}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="mt-8 grid grid-cols-3 gap-4"
      >
        <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
          <div className="text-2xl font-bold text-gradient mb-1">15</div>
          <div className="text-sm text-muted-foreground">Contrôleurs API</div>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
          <div className="text-2xl font-bold text-gradient mb-1">50+</div>
          <div className="text-sm text-muted-foreground">Endpoints REST</div>
        </div>
        <div className="p-4 rounded-lg border border-border/50 bg-card/50 text-center">
          <div className="text-2xl font-bold text-gradient mb-1">RBAC</div>
          <div className="text-sm text-muted-foreground">Role-Based Access</div>
        </div>
      </motion.div>

      <SlideNavigation 
        currentSlide={22} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/backend-architecture")}
        onNext={() => navigate("/slides/frontend-structure")}
      />
    </SlideContainer>
  );
};
