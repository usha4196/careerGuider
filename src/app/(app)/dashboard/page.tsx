import { CareerReadiness } from '@/components/dashboard/career-readiness';
import { SkillGaps } from '@/components/dashboard/skill-gaps';
import { StrengthsInterests } from '@/components/dashboard/strengths-interests';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Zap, Star } from 'lucide-react';

const nextSteps = [
    { icon: <Zap className="text-yellow-500"/>, text: "Complete the 'Advanced Python' quiz" },
    { icon: <CheckCircle className="text-green-500"/>, text: "Add 2 more achievements to your profile" },
    { icon: <Star className="text-blue-500"/>, text: "Explore the 'Data Scientist' career path" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Welcome back!
        </h1>
        <p className="text-muted-foreground">
          Here's a snapshot of your career journey.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
            <CareerReadiness />
        </div>
        <div className="lg:col-span-2">
            <SkillGaps />
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <StrengthsInterests />
        </div>
        <div className="lg:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle>Suggested Next Steps</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4">
                        {nextSteps.map((step, index) => (
                            <li key={index} className="flex items-center gap-3">
                                <div className="flex-shrink-0">{step.icon}</div>
                                <span className="text-sm">{step.text}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
