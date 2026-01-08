import { ChevronLeft, ChevronRight, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

interface SlideNavigationProps {
  currentSlide: number;
  totalSlides: number;
  onPrevious?: () => void;
  onNext?: () => void;
}

export const SlideNavigation = ({ 
  currentSlide, 
  totalSlides,
  onPrevious,
  onNext
}: SlideNavigationProps) => {
  const navigate = useNavigate();

  return (
    <div className="fixed bottom-8 left-0 right-0 flex items-center justify-between px-8 z-50">
      <Button
        variant="outline"
        size="icon"
        onClick={() => navigate("/")}
        className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card hover:border-primary/50"
      >
        <Home className="w-4 h-4" />
      </Button>

      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={onPrevious}
          disabled={currentSlide === 1}
          className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card hover:border-primary/50 disabled:opacity-30"
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>

        <div className="px-6 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-border/50">
          <span className="text-sm font-medium">
            <span className="text-primary">{currentSlide}</span>
            <span className="text-muted-foreground"> / {totalSlides}</span>
          </span>
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={onNext}
          disabled={currentSlide === totalSlides}
          className="bg-card/50 backdrop-blur-sm border-border/50 hover:bg-card hover:border-primary/50 disabled:opacity-30"
        >
          <ChevronRight className="w-5 h-5" />
        </Button>
      </div>

      <div className="w-10" /> {/* Spacer for symmetry */}
    </div>
  );
};
