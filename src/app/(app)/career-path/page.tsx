'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getCareerRecommendations } from '@/lib/actions';
import type { CareerPathRecommendationsOutput } from '@/ai/flows/ai-career-path-recommendations';
import { Loader2, Route, BookOpen, Trophy, Briefcase, GraduationCap, Code, Globe } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';

const formSchema = z.object({
  interests: z.string().min(3, 'Please describe your interests.'),
  skills: z.string().min(3, 'Please list some of your skills.'),
  academicPerformance: z.string().min(3, 'Briefly describe your academic performance.'),
  achievements: z.string().min(3, 'List any notable achievements.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function CareerPathPage() {
  const [recommendations, setRecommendations] = useState<CareerPathRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      interests: 'AI, machine learning, data visualization',
      skills: 'Python, SQL, data analysis',
      academicPerformance: 'Good grades in math and computer science',
      achievements: 'Won a local hackathon for a data project',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setError(null);
    setRecommendations(null);

    const result = await getCareerRecommendations(data);

    if ('error' in result) {
      setError(result.error);
    } else {
      setRecommendations(result);
    }
    setIsLoading(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          AI Career Path Generator
        </h1>
        <p className="text-muted-foreground">
          Fill in your details, and our AI will generate a personalized career
          path for you.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Profile</CardTitle>
          <CardDescription>
            The more detail you provide, the better the recommendations.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="interests"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Interests</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Playing guitar, competitive gaming, building robots" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="skills"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Skills</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Python, public speaking, video editing" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="academicPerformance"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Academic Performance</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Top 10% in class, strong in sciences" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="achievements"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Achievements</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Hackathon winner, scholarship recipient" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate My Career Path
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
         <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center animate-pulse">
            <Loader2 className="h-12 w-12 text-muted-foreground animate-spin mb-4" />
            <p className="font-semibold">AI is crafting your future...</p>
            <p className="text-sm text-muted-foreground">This may take a moment.</p>
        </div>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {recommendations && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Route /> Your Personalized Career Plan
            </CardTitle>
            <CardDescription>
              Based on your profile, here are our AI-driven suggestions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-lg font-semibold">
                    Career Recommendations
                </AccordionTrigger>
                <AccordionContent className="pt-2 text-base">
                    <div className="flex flex-wrap gap-2">
                        {recommendations.careerRecommendations.split(',').map(c => c.trim()).filter(c => c).map((career, i) => (
                            <Badge key={i} variant="secondary" className="text-base px-3 py-1">{career}</Badge>
                        ))}
                    </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-lg font-semibold">
                    <div className="flex items-center gap-2"><Route className="h-5 w-5"/>Step-by-Step Roadmap</div>
                </AccordionTrigger>
                <AccordionContent className="pt-2">
                    <ol className="list-decimal list-inside space-y-2">
                        {recommendations.roadmap.split('. ').filter(s => s).map((step, i) => <li key={i}>{step.replace(/^\d+\.\s*/, '')}</li>)}
                    </ol>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-lg font-semibold">
                    <div className="flex items-center gap-2"><BookOpen className="h-5 w-5"/>Suggested Resources</div>
                </AccordionTrigger>
                <AccordionContent className="pt-4 space-y-4">
                    <div>
                        <h4 className="font-semibold flex items-center gap-2 mb-2"><GraduationCap className="h-5 w-5 text-primary" />Courses</h4>
                        <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            {recommendations.suggestedResources.courses.map((course, i) => <li key={i}>{course}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold flex items-center gap-2 mb-2"><BookOpen className="h-5 w-5 text-primary" />Books</h4>
                         <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            {recommendations.suggestedResources.books.map((book, i) => <li key={i}>{book}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold flex items-center gap-2 mb-2"><Globe className="h-5 w-5 text-primary" />Online Platforms</h4>
                         <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            {recommendations.suggestedResources.onlinePlatforms.map((platform, i) => <li key={i}>{platform}</li>)}
                        </ul>
                    </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger className="text-lg font-semibold">
                    <div className="flex items-center gap-2"><Trophy className="h-5 w-5" /> Internships & Challenges</div>
                </AccordionTrigger>
                <AccordionContent className="pt-2">
                    <p>{recommendations.suggestedInternshipsHackathonsChallenges}</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
