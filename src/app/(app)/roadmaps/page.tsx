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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getRoadmap } from '@/lib/actions';
import type { RoadmapOutput } from '@/ai/flows/ai-roadmap-generator';
import { Loader2, Route } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const formSchema = z.object({
  career: z.string().min(2, 'Please enter a career title.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function RoadmapsPage() {
  const [roadmap, setRoadmap] = useState<RoadmapOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentCareer, setCurrentCareer] = useState<string>('');

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      career: 'Software Engineer',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setError(null);
    setRoadmap(null);
    setCurrentCareer(data.career);

    const result = await getRoadmap({ career: data.career });

    if ('error' in result) {
      setError(result.error);
    } else {
      setRoadmap(result);
    }
    setIsLoading(false);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Roadmap Explorer
        </h1>
        <p className="text-muted-foreground">
          Enter any career to generate a detailed step-by-step roadmap.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Explore a Career Path</CardTitle>
          <CardDescription>
            What career are you interested in?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start gap-4">
              <FormField
                control={form.control}
                name="career"
                render={({ field }) => (
                  <FormItem className="flex-grow">
                    <FormLabel className="sr-only">Career</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Marine Biologist, UX Designer..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="mt-0">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Roadmap
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
         <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center animate-pulse">
            <Loader2 className="h-12 w-12 text-muted-foreground animate-spin mb-4" />
            <p className="font-semibold">AI is paving the way for a {currentCareer}...</p>
            <p className="text-sm text-muted-foreground">This may take a moment.</p>
        </div>
      )}

      {error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {roadmap && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Route /> Roadmap to becoming a {currentCareer}
            </CardTitle>
            <CardDescription>
              Here is a step-by-step guide to help you on your journey.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
                {roadmap.steps.map((step, index) => (
                    <div key={index} className="flex gap-4">
                        <div className="flex flex-col items-center">
                            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-primary-foreground font-bold">
                                {index + 1}
                            </div>
                            {index < roadmap.steps.length - 1 && (
                                <div className="w-px flex-grow bg-border my-2"></div>
                            )}
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold">{step.title}</h3>
                            <p className="text-muted-foreground">{step.description}</p>
                        </div>
                    </div>
                ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
