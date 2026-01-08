import { useEffect, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// Définition de l'ordre des slides
const slideOrder = [
  "/slides/cover",
  "/slides/table-of-contents",
  "/slides/problem",
  "/slides/solution",
  "/slides/architecture",
  "/slides/environment",
  "/slides/clean-architecture",
  "/slides/conception-uc",
  "/slides/sprint1-overview",
  "/slides/sprint1-uc",
  "/slides/sprint1-classes",
  "/slides/sprint1-acteurs",
  "/slides/sprint2",
  "/slides/sprint2-uc",
  "/slides/sprint2-classes",
  "/slides/sprint2-acteurs",
  "/slides/sprint3",
  "/slides/sprint3-uc",
  "/slides/sprint3-classes",
  "/slides/sprint3-acteurs",
  "/slides/backend-architecture",
  "/slides/backend-controllers",
  "/slides/frontend-structure",
  "/slides/frontend-pages",
  "/slides/test-strategy",
  "/slides/tests-unit",
  "/slides/tests-results",
  "/slides/tests-e2e",
  "/slides/tests-e2e-results",
  "/slides/devops-tools",
  "/slides/devops-demo",
  "/slides/security",
  "/slides/payments",
  "/slides/statistics",
  "/slides/future",
  "/slides/conclusion",
];

export const useKeyboardNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const getCurrentSlideIndex = useCallback(() => {
    return slideOrder.findIndex((slide) => slide === location.pathname);
  }, [location.pathname]);

  const goToNextSlide = useCallback(() => {
    const currentIndex = getCurrentSlideIndex();
    if (currentIndex < slideOrder.length - 1) {
      navigate(slideOrder[currentIndex + 1]);
    }
  }, [getCurrentSlideIndex, navigate]);

  const goToPreviousSlide = useCallback(() => {
    const currentIndex = getCurrentSlideIndex();
    if (currentIndex > 0) {
      navigate(slideOrder[currentIndex - 1]);
    }
  }, [getCurrentSlideIndex, navigate]);

  const goToFirstSlide = useCallback(() => {
    navigate(slideOrder[0]);
  }, [navigate]);

  const goToLastSlide = useCallback(() => {
    navigate(slideOrder[slideOrder.length - 1]);
  }, [navigate]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ignore si l'utilisateur est dans un input
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      switch (event.key) {
        case "ArrowRight":
        case " ": // Espace
          event.preventDefault();
          goToNextSlide();
          break;
        case "ArrowLeft":
          event.preventDefault();
          goToPreviousSlide();
          break;
        case "Home":
          event.preventDefault();
          goToFirstSlide();
          break;
        case "End":
          event.preventDefault();
          goToLastSlide();
          break;
        case "f":
        case "F":
          event.preventDefault();
          toggleFullscreen();
          break;
        case "Escape":
          if (document.fullscreenElement) {
            document.exitFullscreen();
          }
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNextSlide, goToPreviousSlide, goToFirstSlide, goToLastSlide, toggleFullscreen]);

  return {
    currentSlideIndex: getCurrentSlideIndex(),
    totalSlides: slideOrder.length,
    goToNextSlide,
    goToPreviousSlide,
    goToFirstSlide,
    goToLastSlide,
    toggleFullscreen,
  };
};
