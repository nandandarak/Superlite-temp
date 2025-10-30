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
    email: "john.smith@enterprise.com",
    accountType: "Enterprise Administrator",
    memberSince: "January 2024",
  };

  return (
    <AppLayout>
      <div className="container mx-auto px-6 py-8 max-w-4xl">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">Personal Information</h1>
          <p className="text-muted-foreground">View your account details and contact information</p>
        </div>

        <Separator className="mb-8" />

        <Card>
          <CardHeader>
            <CardTitle>Account Details</CardTitle>
            <CardDescription>
              Your personal information is securely stored and protected
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={userData.name}
                  readOnly
                  disabled
                  className="bg-muted"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={userData.email}
                  readOnly
                  disabled
                  className="bg-muted"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="accountType">Account Type</Label>
                <Input
                  id="accountType"
                  value={userData.accountType}
                  readOnly
                  disabled
                  className="bg-muted"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="memberSince">Member Since</Label>
                <Input
                  id="memberSince"
                  value={userData.memberSince}
                  readOnly
                  disabled
                  className="bg-muted"
                />
              </div>
            </div>

            <Separator className="my-6" />

            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">
                <strong>Note:</strong> To update your personal information, please contact your account administrator or reach out to our support team at enterprise@superlite.ai
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default PersonalInfo;
