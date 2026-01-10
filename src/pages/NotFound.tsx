import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { useAnalytics } from "@/hooks/use-analytics";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();
  const { logPageView } = useAnalytics();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
    logPageView("404 Not Found");
  }, [location.pathname, logPageView]);

  return (
    <div className="min-h-screen flex flex-col bg-background-dark">
      <Header />
      <main className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold text-white font-display">404</h1>
          <p className="mb-4 text-xl text-text-dim">Oops! Page not found</p>
          <Link to="/" className="text-primary-orange underline hover:text-primary-orange/80 transition-colors">
            Return to Home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
