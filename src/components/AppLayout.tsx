import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import Footer from "@/components/Footer";
import logo from "@/assets/logo.png";

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        
        <div className="flex-1 flex flex-col">
          <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
            <div className="flex h-16 items-center gap-4 px-6">
              <SidebarTrigger className="hover:bg-muted" />
              
              <div className="flex items-center gap-2">
                <img src={logo} alt="SuperLite.AI Logo" className="h-10 w-10" />
                <h1 className="text-xl font-bold text-foreground">
                  SuperLite<span className="text-action">.AI</span>
                </h1>
              </div>
            </div>
          </header>

          <main className="flex-1">
            {children}
          </main>

          <Footer />
        </div>
      </div>
    </SidebarProvider>
  );
};

export default AppLayout;
