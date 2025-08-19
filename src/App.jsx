import { useRoutes, useLocation } from "react-router-dom";
import { routes } from "./route";
import PageLayout from "./layout/PageLayout";
import { DarkModeProvider } from "./components/context/DarkModeContext";
import { useLenis } from "./components/hooks/useLenis";
import { useEffect } from "react";

const AppRoutes = () => {
  return useRoutes(routes);
};

function App() {
  const lenisRef = useLenis(); 
  const location = useLocation(); 

  useEffect(() => {
    const lenis = lenisRef.current;

    if (lenis) {
      lenis.scrollTo(0); 
    }
  }, [location.pathname]); 

  return (
    <DarkModeProvider>
      <PageLayout>
        <AppRoutes />
      </PageLayout>
    </DarkModeProvider>
  );
}

export default App;
