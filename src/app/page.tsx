import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center text-center p-4">
      <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4 font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-primary">
        Welcome to CareerCompass
      </h1>
      <p className="max-w-2xl text-lg md:text-xl text-foreground/80 mb-8">
        This is your project's starting point. Let's build something amazing!
      </p>
      <Button asChild size="lg">
        <Link href="/home">
          Go to Home Page <ArrowRight className="ml-2" />
        </Link>
      </Button>
    </div>
  );
}
