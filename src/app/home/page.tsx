import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Logo } from '@/components/logo';
import { ArrowRight, Bot, Compass, FileText, Trophy } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: <Compass className="h-8 w-8 text-primary" />,
    title: 'AI Career Path',
    description: 'Personalized career recommendations and roadmaps.',
  },
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'AI Chat Mentor',
    description: 'Get answers to your career questions in real-time.',
  },
  {
    icon: <Trophy className="h-8 w-8 text-primary" />,
    title: 'Skills Quizzes',
    description: 'Sharpen your abilities with targeted challenges.',
  },
  {
    icon: <FileText className="h-8 w-8 text-primary" />,
    title: 'Document Storage',
    description: 'A secure digital locker for all your achievements.',
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Logo />
        <div>
            <Button asChild variant="ghost">
                <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
                <Link href="/signup">Sign Up</Link>
            </Button>
        </div>
      </header>
      <main className="flex-grow flex items-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16 md:py-24">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary">
              Find Your Future with CareerGuider
            </h1>
            <p className="max-w-3xl mx-auto text-lg md:text-xl text-foreground/80 mb-8">
              Your AI-powered companion for navigating the path from student to
              successful professional. Get personalized guidance, track your
              progress, and build your skills.
            </p>
            <Button asChild size="lg">
              <Link href="/dashboard">
                Get Started <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-16">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 text-center shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
                <div className="flex justify-center mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <footer className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-muted-foreground text-sm">
        <p>&copy; 2025 CareerGuider. All rights reserved.</p>
      </footer>
    </div>
  );
}
