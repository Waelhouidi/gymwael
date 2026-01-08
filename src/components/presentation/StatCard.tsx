import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  icon: LucideIcon;
  title: string;
  value: string | number;
  unit?: string;
  delay?: number;
  className?: string;
}

export const StatCard = ({ 
  icon: Icon, 
  title, 
  value, 
  unit,
  delay = 0,
  className 
}: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.05, y: -5 }}
      className={cn(
        "relative overflow-hidden rounded-xl border border-border/50 bg-card p-6",
        "hover:border-primary/50 transition-all duration-300",
        "group cursor-pointer",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 group-hover:animate-glow-pulse">
            <Icon className="w-6 h-6 text-primary" />
          </div>
        </div>
        
        <h3 className="text-sm font-medium text-muted-foreground mb-2">
          {title}
        </h3>
        
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold text-gradient">
            {value}
          </span>
          {unit && (
            <span className="text-sm text-muted-foreground">
              {unit}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
