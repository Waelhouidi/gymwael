import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SlideTitleProps {
  text: string;
  subtitle?: string;
  icon?: LucideIcon;
  className?: string;
  gradient?: boolean;
}

export const SlideTitle = ({ 
  text, 
  subtitle, 
  icon: Icon,
  className,
  gradient = true
}: SlideTitleProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className={cn("mb-12", className)}
    >
      <div className="flex items-center gap-4 mb-4">
        {Icon && (
          <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
            <Icon className="w-8 h-8 text-primary" />
          </div>
        )}
        <h1 className={cn(
          "text-5xl md:text-6xl font-bold tracking-tight",
          gradient && "text-gradient"
        )}>
          {text}
        </h1>
      </div>
      {subtitle && (
        <p className="text-xl text-muted-foreground pl-16">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
