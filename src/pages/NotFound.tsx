import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useAnalytics } from "@/hooks/use-analytics";

const NotFound = () => {
  const location = useLocation();
  const { logPageView } = useAnalytics();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
    logPageView("404 Not Found");
  }, [location.pathname, logPageView]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold text-foreground">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
        <a href="/" className="text-action underline hover:text-action/80 transition-colors">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
