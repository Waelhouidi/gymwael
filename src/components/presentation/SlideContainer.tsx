import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useKeyboardNavigation } from "@/hooks/useKeyboardNavigation";

interface SlideContainerProps {
  children: ReactNode;
  className?: string;
  backgroundGradient?: boolean;
}

export const SlideContainer = ({ 
  children, 
  className,
  backgroundGradient = false 
}: SlideContainerProps) => {
  // Active keyboard navigation for all slides
  useKeyboardNavigation();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "min-h-screen w-full flex flex-col",
        backgroundGradient ? "gradient-dark" : "bg-background",
        className
      )}
    >
      <div className="slide-content flex-1 flex flex-col justify-center">
        {children}
      </div>
    </motion.div>
  );
};
