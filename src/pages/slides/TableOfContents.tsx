import { motion } from "framer-motion";
import { Target, Building2, Hammer, Code, CheckCircle, Rocket, BarChart3, Sparkles, FileText } from "lucide-react";
import { SlideContainer } from "@/components/presentation/SlideContainer";
import { SlideTitle } from "@/components/presentation/SlideTitle";
import { SlideNavigation } from "@/components/presentation/SlideNavigation";
import { useNavigate } from "react-router-dom";

const sections = [
  { icon: Target, title: "Problématique & Solution", number: "01", slides: "3-4" },
  { icon: Building2, title: "Conception & Architecture", number: "02", slides: "5-8" },
  { icon: Hammer, title: "Réalisation & Sprints", number: "03", slides: "9-14" },
  { icon: Code, title: "Backend & Frontend", number: "04", slides: "15-18" },
  { icon: CheckCircle, title: "Tests & Qualité", number: "05", slides: "19-21" },
  { icon: Rocket, title: "DevOps & CI/CD", number: "06", slides: "22-24" },
  { icon: BarChart3, title: "Fonctionnalités Clés", number: "07", slides: "25-27" },
  { icon: Sparkles, title: "Futur du Projet", number: "08", slides: "28" },
  { icon: FileText, title: "Conclusion", number: "09", slides: "29" },
];

export const TableOfContents = () => {
  const navigate = useNavigate();

  return (
    <SlideContainer>
      <SlideTitle text="Plan de la Présentation" subtitle="Vue d'ensemble du projet JNB Fitness" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {sections.map((section, index) => (
          <motion.div
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="relative group cursor-pointer"
          >
            <div className="p-6 rounded-xl border border-border/50 bg-card hover:border-primary/50 transition-all duration-300 h-full">
              <div className="absolute top-4 right-4 text-4xl font-black text-primary/10 group-hover:text-primary/20 transition-colors">
                {section.number}
              </div>
              
              <div className="relative z-10">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 inline-block mb-4 group-hover:animate-glow-pulse">
                  <section.icon className="w-6 h-6 text-primary" />
                </div>
                
                <h3 className="text-lg font-semibold text-foreground group-hover:text-gradient transition-all">
                  {section.title}
                </h3>
                
                <p className="text-xs text-muted-foreground mt-2">
                  Slides {section.slides}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <SlideNavigation 
        currentSlide={2} 
        totalSlides={35}
        onPrevious={() => navigate("/slides/cover")}
        onNext={() => navigate("/slides/problem")}
      />
    </SlideContainer>
  );
};
