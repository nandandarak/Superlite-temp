import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import AppLayout from "@/components/AppLayout";
import { useEffect } from "react";
import { useAnalytics } from "@/hooks/use-analytics";

const PersonalInfo = () => {
  const { logPageView } = useAnalytics();

  useEffect(() => {
    logPageView("Personal Information");
  }, [logPageView]);

  // TODO: Replace with actual user data from authentication system
  const userData = {
    name: "John Smith",
    email: "john.smith@company.com",
    accountType: "Business Account",
    memberSince: "January 2024",
  };

  return (
    <AppLayout>
      <div className="container mx-auto px-6 py-8 max-w-4xl bg-background-dark">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-white mb-2 font-display">Account Information</h1>
          <p className="text-text-dim">View your account details and contact information</p>
        </div>

        <Separator className="mb-8 border-border-dark" />

        <Card className="bg-surface-dark border-border-dark">
          <CardHeader>
            <CardTitle className="text-white font-display">Account Details</CardTitle>
            <CardDescription className="text-text-dim">
              Your personal information is securely stored and protected
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-text-dim">Full Name</Label>
                <Input
                  id="name"
                  value={userData.name}
                  readOnly
                  disabled
                  className="bg-background-dark border-border-dark text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-text-dim">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={userData.email}
                  readOnly
                  disabled
                  className="bg-background-dark border-border-dark text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="accountType" className="text-text-dim">Account Type</Label>
                <Input
                  id="accountType"
                  value={userData.accountType}
                  readOnly
                  disabled
                  className="bg-background-dark border-border-dark text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="memberSince" className="text-text-dim">Member Since</Label>
                <Input
                  id="memberSince"
                  value={userData.memberSince}
                  readOnly
                  disabled
                  className="bg-background-dark border-border-dark text-white"
                />
              </div>
            </div>

            <Separator className="my-6 border-border-dark" />

            <div className="bg-surface-dark/50 p-4 rounded-lg border border-border-dark">
              <p className="text-sm text-text-dim">
                <strong className="text-white">Note:</strong> To update your account information, please contact our support team at <a href="mailto:help@superlite.ai" className="text-primary-orange hover:underline">help@superlite.ai</a> or call <a href="tel:+919030503377" className="text-primary-orange hover:underline">+91-9030503377</a>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default PersonalInfo;
