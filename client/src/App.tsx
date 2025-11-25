import { Provider } from 'react-redux';
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { store } from "./store";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import { useCartPersist } from "./hooks/useCartPersist";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={ProductList} />
      <Route path={"/product/:id"} component={ProductDetail} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  useCartPersist();
  return <Router />;
}

function App() {
  return (
    <Provider store={store}>
      <ErrorBoundary>
        <ThemeProvider defaultTheme="light">
          <TooltipProvider>
            <Toaster />
            <AppContent />
          </TooltipProvider>
        </ThemeProvider>
      </ErrorBoundary>
    </Provider>
  );
}

export default App;
