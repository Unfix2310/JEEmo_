"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

const data = [
  { subject: "Physics", correct: 65, incorrect: 35, "Weak Topics": 3 },
  { subject: "Chemistry", correct: 80, incorrect: 20, "Weak Topics": 1 },
  { subject: "Maths", correct: 50, incorrect: 50, "Weak Topics": 5 },
];

export function ProgressHeatmap() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Progress Heatmap</CardTitle>
        <CardDescription>
          Your performance across subjects.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <XAxis dataKey="subject" />
              <YAxis unit="%" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--background))",
                  borderColor: "hsl(var(--border))",
                  borderRadius: "var(--radius)",
                }}
              />
              <Legend />
              <Bar dataKey="correct" stackId="a" fill="hsl(var(--chart-1))" name="Correct %" />
              <Bar dataKey="incorrect" stackId="a" fill="hsl(var(--destructive) / 0.5)" name="Incorrect %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
