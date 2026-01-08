import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { Cover } from "./pages/slides/Cover";
import { TableOfContents } from "./pages/slides/TableOfContents";
import { Problem } from "./pages/slides/Problem";
import { Solution } from "./pages/slides/Solution";
import { Architecture } from "./pages/slides/Architecture";
import { CleanArchitecture } from "./pages/slides/CleanArchitecture";
import { Environment } from "./pages/slides/Environment";
import { Conclusion } from "./pages/slides/Conclusion";
import { ConceptionUC } from "./pages/slides/ConceptionUC";
import { Sprint1Overview } from "./pages/slides/Sprint1Overview";
import { Sprint1UC } from "./pages/slides/Sprint1UC";
import { Sprint1Classes } from "./pages/slides/Sprint1Classes";
import { Sprint1Acteurs } from "./pages/slides/Sprint1Acteurs";
import { Sprint2 } from "./pages/slides/Sprint2";
import { Sprint2UC } from "./pages/slides/Sprint2UC";
import { Sprint2Classes } from "./pages/slides/Sprint2Classes";
import { Sprint2Acteurs } from "./pages/slides/Sprint2Acteurs";
import { Sprint3 } from "./pages/slides/Sprint3";
import { Sprint3UC } from "./pages/slides/Sprint3UC";
import { Sprint3Classes } from "./pages/slides/Sprint3Classes";
import { Sprint3Acteurs } from "./pages/slides/Sprint3Acteurs";
import { BackendArchitecture } from "./pages/slides/BackendArchitecture";
import { BackendControllers } from "./pages/slides/BackendControllers";
import { FrontendStructure } from "./pages/slides/FrontendStructure";
import { FrontendPages } from "./pages/slides/FrontendPages";
import { TestStrategy } from "./pages/slides/TestStrategy";
import { TestsUnit } from "./pages/slides/TestsUnit";
import { TestsResults } from "./pages/slides/TestsResults";
import { TestsE2E } from "./pages/slides/TestsE2E";
import { TestsE2EResults } from "./pages/slides/TestsE2EResults";
import { DevopsTools } from "./pages/slides/DevopsTools";
import { DevopsDemo } from "./pages/slides/DevopsDemo";
import { Security } from "./pages/slides/Security";
import { Payments } from "./pages/slides/Payments";
import { Statistics } from "./pages/slides/Statistics";
import { Future } from "./pages/slides/Future";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/slides/cover" element={<Cover />} />
          <Route path="/slides/table-of-contents" element={<TableOfContents />} />
          <Route path="/slides/problem" element={<Problem />} />
          <Route path="/slides/solution" element={<Solution />} />
          <Route path="/slides/architecture" element={<Architecture />} />
          <Route path="/slides/clean-architecture" element={<CleanArchitecture />} />
          <Route path="/slides/environment" element={<Environment />} />
          <Route path="/slides/conclusion" element={<Conclusion />} />
          <Route path="/slides/conception-uc" element={<ConceptionUC />} />
          <Route path="/slides/sprint1-overview" element={<Sprint1Overview />} />
          <Route path="/slides/sprint1-uc" element={<Sprint1UC />} />
          <Route path="/slides/sprint1-classes" element={<Sprint1Classes />} />
          <Route path="/slides/sprint1-acteurs" element={<Sprint1Acteurs />} />
          <Route path="/slides/sprint2" element={<Sprint2 />} />
          <Route path="/slides/sprint2-uc" element={<Sprint2UC />} />
          <Route path="/slides/sprint2-classes" element={<Sprint2Classes />} />
          <Route path="/slides/sprint2-acteurs" element={<Sprint2Acteurs />} />
          <Route path="/slides/sprint3" element={<Sprint3 />} />
          <Route path="/slides/sprint3-uc" element={<Sprint3UC />} />
          <Route path="/slides/sprint3-classes" element={<Sprint3Classes />} />
          <Route path="/slides/sprint3-acteurs" element={<Sprint3Acteurs />} />
          <Route path="/slides/backend-architecture" element={<BackendArchitecture />} />
          <Route path="/slides/backend-controllers" element={<BackendControllers />} />
          <Route path="/slides/frontend-structure" element={<FrontendStructure />} />
          <Route path="/slides/frontend-pages" element={<FrontendPages />} />
          <Route path="/slides/test-strategy" element={<TestStrategy />} />
          <Route path="/slides/tests-unit" element={<TestsUnit />} />
          <Route path="/slides/tests-results" element={<TestsResults />} />
          <Route path="/slides/tests-e2e" element={<TestsE2E />} />
          <Route path="/slides/tests-e2e-results" element={<TestsE2EResults />} />
          <Route path="/slides/devops-tools" element={<DevopsTools />} />
          <Route path="/slides/devops-demo" element={<DevopsDemo />} />
          <Route path="/slides/security" element={<Security />} />
          <Route path="/slides/payments" element={<Payments />} />
          <Route path="/slides/statistics" element={<Statistics />} />
          <Route path="/slides/future" element={<Future />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
