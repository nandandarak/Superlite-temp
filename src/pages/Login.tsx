import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/auth/AuthProvider";
import { useLocation, useNavigate } from "react-router-dom";

type LocationState = {
  from?: {
    pathname?: string;
  };
};

const Login = () => {
  const { toast } = useToast();
  const { signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state as LocationState | null;
  const fromPath = state?.from?.pathname ?? "/mathllm-playground";

  const handleLogin = async () => {
    try {
      await signInWithGoogle();
      navigate(fromPath, { replace: true });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Login failed";
      toast({
        title: "Login failed",
        description: message,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background-dark text-white">
      <Header />
      <main className="flex-1">
        <div className="max-w-2xl mx-auto px-6 py-16">
          <h1 className="text-4xl font-bold mb-4 tracking-tight font-display">Sign in</h1>
          <p className="text-text-dim font-mono leading-relaxed mb-8">
            You need to sign in with Google to access the MathLLM Playground.
          </p>
          <Button type="button" variant="action" onClick={handleLogin}>
            Continue with Google
          </Button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Login;
