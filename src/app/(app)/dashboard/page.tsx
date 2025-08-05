import { Header } from "@/components/layout/header";
import { ProgressHeatmap } from "@/components/progress-heatmap";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRight, Target } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const suggestions = [
    {
      topic: "Thermodynamics",
      subject: "Physics",
      reason: "Low accuracy in recent practice.",
    },
    {
      topic: "Calculus",
      subject: "Mathematics",
      reason: "Identified as a weak area.",
    },
  ];

  return (
    <>
      <Header title="Dashboard" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-1 md:gap-8 lg:grid-cols-1">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Personalized Learning Path
              </CardTitle>
              <CardDescription>
                Your next steps to conquer the JEE.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {suggestions.map((item, index) => (
                  <li key={index} className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold">{item.topic}</p>
                      <div className="text-sm text-muted-foreground">
                        <Badge variant="secondary" className="mr-2">{item.subject}</Badge>
                        {item.reason}
                      </div>
                    </div>
                    <Link href="/practice" className="flex items-center text-sm text-primary hover:underline">
                      Practice <ArrowRight className="h-4 w-4 ml-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
        <ProgressHeatmap />
      </main>
    </>
  );
}
