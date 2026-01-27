import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ContactDialog from "./ContactDialog";
import { useAuth } from "@/auth/AuthProvider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Sparkles, Calculator } from "lucide-react";

const Header = () => {
  const [contactDialogOpen, setContactDialogOpen] = useState(false);
  const navigate = useNavigate();
  const { user, signOutUser } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-background-dark/95 backdrop-blur-sm border-b border-border-dark h-16 flex items-center justify-between px-6 lg:px-8">
      <Link to="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
        <div className="size-8 bg-primary-orange/10 flex items-center justify-center rounded border border-primary-orange/20">
          <span className="material-symbols-outlined text-primary-orange text-[20px]">hub</span>
        </div>
        <h2 className="text-white text-lg font-bold tracking-tight font-display">
          SuperLite<span className="text-primary-orange">.ai</span>
        </h2>
      </Link>
      <nav className="hidden md:flex items-center gap-8">
        <DropdownMenu>
          <DropdownMenuTrigger className="text-sm font-medium text-text-dim hover:text-white transition-colors duration-150 font-mono uppercase tracking-wide flex items-center gap-1 outline-none">
            Products
            <ChevronDown className="w-4 h-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="bg-background-dark border-border-dark min-w-[360px] p-3">
            <DropdownMenuItem asChild className="focus:bg-transparent p-0">
              <Link 
                to="/phoebe" 
                className="cursor-pointer w-full group"
              >
                <div className="flex items-start gap-4 p-4 rounded-lg border border-border-dark/50 bg-background-dark/50 hover:border-primary-orange/30 hover:bg-background-dark transition-all duration-200 group-hover:shadow-lg group-hover:shadow-primary-orange/10">
                  <div className="flex-shrink-0 mt-1">
                    <div className="size-12 rounded-lg bg-primary-orange/10 border border-primary-orange/20 flex items-center justify-center group-hover:bg-primary-orange/20 transition-colors">
                      <Sparkles className="w-6 h-6 text-primary-orange" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-white mb-1 group-hover:text-primary-orange transition-colors">
                      Phoebe by SuperLite.ai
                    </h3>
                    <p className="text-sm text-text-dim leading-relaxed">
                      The on-device personal assistant that keeps your data private
                    </p>
                  </div>
                </div>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild className="focus:bg-transparent p-0 mt-2">
              <Link 
                to="/mathllm" 
                className="cursor-pointer w-full group"
              >
                <div className="flex items-start gap-4 p-4 rounded-lg border border-border-dark/50 bg-background-dark/50 hover:border-primary-orange/30 hover:bg-background-dark transition-all duration-200 group-hover:shadow-lg group-hover:shadow-primary-orange/10">
                  <div className="flex-shrink-0 mt-1">
                    <div className="size-12 rounded-lg bg-primary-orange/10 border border-primary-orange/20 flex items-center justify-center group-hover:bg-primary-orange/20 transition-colors">
                      <Calculator className="w-6 h-6 text-primary-orange" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-semibold text-white mb-1 group-hover:text-primary-orange transition-colors">
                      Ramanujan by SuperLite.ai
                    </h3>
                    <p className="text-sm text-text-dim leading-relaxed">
                      Advanced mathematical reasoning and problem-solving AI
                    </p>
                  </div>
                </div>
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>
      <div className="flex items-center gap-3">
        <button 
          onClick={() => setContactDialogOpen(true)}
          className="flex items-center justify-center rounded-lg h-9 px-4 bg-primary-orange text-white text-xs font-bold uppercase tracking-wider hover:bg-opacity-90 transition-all duration-150 border border-transparent hover:border-white/20"
        >
          <span>Contact Us</span>
        </button>

        {user ? (
          <button
            onClick={async () => {
              await signOutUser();
              navigate("/");
            }}
            className="flex items-center justify-center rounded-lg h-9 px-4 bg-transparent text-white text-xs font-bold uppercase tracking-wider transition-all duration-150 border border-border-dark hover:border-primary-orange hover:text-primary-orange"
          >
            <span>Sign out</span>
          </button>
        ) : null}
      </div>
      <ContactDialog open={contactDialogOpen} onOpenChange={setContactDialogOpen} />
    </header>
  );
};

export default Header;
