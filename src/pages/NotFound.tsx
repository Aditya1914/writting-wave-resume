import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-6xl font-heading font-bold gradient-text mb-2">404</h1>
        <p className="text-sm text-muted-foreground mb-6">This page doesn't exist</p>
        <a href="/" className="btn-sleek-primary px-5 py-2 text-xs font-semibold inline-block">
          Back to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
