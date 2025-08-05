
"use client";

import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Save } from "lucide-react";
import { useTheme } from "next-themes";

function DarkModeToggle() {
    const { theme, setTheme } = useTheme();
    const isDark = theme === 'dark';

    const toggleTheme = () => {
        setTheme(isDark ? 'light' : 'dark');
    };

    return (
        <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
                <Label htmlFor="dark-mode" className="font-semibold">Dark Mode</Label>
                <p className="text-sm text-muted-foreground">Toggle between light and dark themes.</p>
            </div>
            <Switch id="dark-mode" checked={isDark} onCheckedChange={toggleTheme} />
        </div>
    );
}


export default function SettingsPage() {
  return (
    <>
      <Header title="Settings" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="mx-auto grid w-full max-w-2xl gap-6">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Account Settings</CardTitle>
                    <CardDescription>Manage your account preferences.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                            <Label htmlFor="notifications" className="font-semibold">Email Notifications</Label>
                            <p className="text-sm text-muted-foreground">Receive updates about your progress and new features.</p>
                        </div>
                        <Switch id="notifications" defaultChecked />
                    </div>
                    <DarkModeToggle />
                     <Button>
                        <Save className="mr-2 h-4 w-4" />
                        Save Preferences
                    </Button>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-destructive">Delete Account</CardTitle>
                    <CardDescription>Permanently delete your account and all associated data. This action cannot be undone.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant="destructive">Delete My Account</Button>
                </CardContent>
            </Card>
        </div>
      </main>
    </>
  );
}
