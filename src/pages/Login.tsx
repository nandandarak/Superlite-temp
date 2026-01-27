import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/auth/AuthProvider";
import { Link, useLocation, useNavigate } from "react-router-dom";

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
    <div className="min-h-screen bg-background-dark text-white">
      <div className="relative min-h-screen flex items-center justify-center px-6 py-14">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 size-[520px] rounded-full bg-primary-orange/10 blur-3xl" />
          <div className="absolute -bottom-44 -right-44 size-[520px] rounded-full bg-primary-orange/10 blur-3xl" />
        </div>

        <div className="relative w-full max-w-md">
          <div className="flex items-center justify-center mb-8">
            <Link to="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
              <div className="flex flex-col leading-tight">
                <span className="text-white text-2xl font-bold tracking-tight font-display">
                  SuperLite<span className="text-primary-orange">.ai</span>
                </span>
                <span className="text-xs text-text-dim font-mono">Secure sign-in</span>
              </div>
            </Link>
          </div>

          <Card className="border-border-dark bg-background-dark/70 backdrop-blur-sm shadow-xl shadow-black/30">
            <CardHeader>
              <CardTitle className="font-display text-2xl">Sign in to continue</CardTitle>
              <CardDescription className="text-text-dim font-mono leading-relaxed">
                Sign in with Google to access the MathLLM Playground.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button type="button" variant="action" onClick={handleLogin} className="w-full">
                Continue with Google
              </Button>

              <div className="mt-6 space-y-3">
                <p className="text-xs text-text-dim font-mono leading-relaxed">
                  Your session helps us keep the playground secure and tie usage to your account.
                </p>
                <div className="grid grid-cols-1 gap-3">
                  <div className="rounded-lg border border-border-dark bg-background-dark/40 p-4">
                    <p className="text-xs text-white/90 font-mono leading-relaxed">
                      Faster access to the Playground
                    </p>
                    <p className="text-[11px] text-text-dim font-mono leading-relaxed mt-1">
                      No extra setup. Sign in and start solving.
                    </p>
                  </div>
                  <div className="rounded-lg border border-border-dark bg-background-dark/40 p-4">
                    <p className="text-xs text-white/90 font-mono leading-relaxed">
                      Private by default
                    </p>
                    <p className="text-[11px] text-text-dim font-mono leading-relaxed mt-1">
                      We only use your Google account for authentication.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex-col items-start gap-2">
              <Link to="/" className="text-xs text-text-dim hover:text-white transition-colors font-mono">
                Back to home
              </Link>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Login;
