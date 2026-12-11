import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { setBaseUrl } from "@workspace/api-client-react";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Layout } from "@/components/Layout";
import NotFound from "@/pages/not-found";
import Analyzer from "@/pages/Analyzer";
import PdfUpload from "@/pages/PdfUpload";
import History from "@/pages/History";
import ResultDetail from "@/pages/ResultDetail";
import KnowledgeGraph from "@/pages/KnowledgeGraph";
import Stats from "@/pages/Stats";

setBaseUrl(import.meta.env.VITE_API_URL || null);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Analyzer} />
        <Route path="/pdf" component={PdfUpload} />
        <Route path="/history" component={History} />
        <Route path="/result/:id" component={ResultDetail} />
        <Route path="/graph/:id" component={KnowledgeGraph} />
        <Route path="/stats" component={Stats} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
