import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { adminConfigured, passwordTooWeak } from "@/lib/auth";
import { loginAction } from "@/app/admin/actions";

const ERRORS = {
  wrong: "Wrong password. Try again.",
  locked: "Too many attempts. Wait 15 minutes and try again.",
  weak: "The admin password is too short. Set a password of at least 12 characters in ADMIN_PASSWORD.",
};

export function AdminLogin({ error }) {
  const configured = adminConfigured();
  const weak = passwordTooWeak();
  return (
    <div className="container max-w-md py-6 md:py-20">
      <Card>
        <CardHeader>
          <CardTitle>Admin login</CardTitle>
          <CardDescription>
            {!configured ? "Set ADMIN_PASSWORD in your environment variables to enable the admin." : "Enter the admin password."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={loginAction} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required autoComplete="current-password" />
            </div>
            {(error || weak) && <p className="text-sm text-destructive">{ERRORS[weak ? "weak" : error] || ERRORS.wrong}</p>}
            <Button type="submit" className="w-full" disabled={!configured}>Log in</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
