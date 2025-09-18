'use client';

import { useState } from 'react';
import { useForm, FormProvider, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Step1PersonalInfo } from '@/components/onboarding/step1-personal-info';
import { Step2AcademicInfo } from '@/components/onboarding/step2-academic-info';
import { Step3InterestsSkills } from '@/components/onboarding/step3-interests-skills';
import { Step4Confirmation } from '@/components/onboarding/step4-confirmation';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  dob: z.string().optional(),
  nationality: z.string().optional(),
  school: z.string().min(2, 'School/College name is required'),
  grade: z.string().min(1, 'Grade/Stream is required'),
  gpa: z.string().optional(),
  interests: z.string().min(3, 'Please list some interests'),
  skills: z.string().min(3, 'Please list some skills'),
});

type FormValues = z.infer<typeof formSchema>;

const TOTAL_STEPS = 3;

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const router = useRouter();

  const methods = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: '',
      dob: '',
      nationality: '',
      school: '',
      grade: '',
      gpa: '',
      interests: '',
      skills: '',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log('Profile data:', data);
    setStep(step + 1); // Move to confirmation screen
  };

  const handleNext = async () => {
    const fieldsToValidate = {
      1: ['fullName'],
      2: ['school', 'grade'],
      3: ['interests', 'skills'],
    }[step] as (keyof FormValues)[];

    const isValid = await methods.trigger(fieldsToValidate);
    if (isValid) {
      if (step < TOTAL_STEPS) {
        setStep(step + 1);
      } else {
        methods.handleSubmit(onSubmit)();
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleFinish = () => {
    router.push('/dashboard');
  }

  const progress = (step / (TOTAL_STEPS + 1)) * 100;

  const renderStep = () => {
    switch (step) {
      case 1:
        return <Step1PersonalInfo />;
      case 2:
        return <Step2AcademicInfo />;
      case 3:
        return <Step3InterestsSkills />;
      case 4:
        return <Step4Confirmation onFinish={handleFinish} />;
      default:
        return null;
    }
  };

  const stepTitles = {
    1: 'Personal Information',
    2: 'Academic Information',
    3: 'Interests & Skills',
    4: 'Setup Complete!',
  };

  const stepDescriptions = {
    1: "Let's start with the basics. Tell us a bit about yourself.",
    2: 'Your academic background helps us tailor your path.',
    3: 'What are you passionate about? What are you good at?',
    4: "Your personalized dashboard is ready. Let's explore your future!",
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <Progress value={progress} className="mb-4" />
        <CardTitle>{stepTitles[step as keyof typeof stepTitles]}</CardTitle>
        <CardDescription>{stepDescriptions[step as keyof typeof stepDescriptions]}</CardDescription>
      </CardHeader>
      <CardContent>
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmit)}>
            {renderStep()}
            
            {step <= TOTAL_STEPS && (
                <div className="mt-8 flex justify-between">
                {step > 1 && step <= TOTAL_STEPS && (
                    <Button type="button" variant="outline" onClick={handleBack}>
                    Back
                    </Button>
                )}
                <div className="flex-grow" />
                <Button type="button" onClick={handleNext}>
                    {step === TOTAL_STEPS ? 'Finish' : 'Next'}
                </Button>
                </div>
            )}
          </form>
        </FormProvider>
      </CardContent>
    </Card>
  );
}
