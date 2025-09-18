'use client';

import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';

interface Step4ConfirmationProps {
    onFinish: () => void;
}

export function Step4Confirmation({ onFinish }: Step4ConfirmationProps) {
  return (
    <div className="text-center py-8">
      <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
      <h2 className="text-xl font-semibold mb-2">You're All Set!</h2>
      <p className="text-muted-foreground mb-6">
        We're now personalizing your dashboard. Get ready to explore your future career path.
      </p>
      <Button onClick={onFinish}>Go to My Dashboard</Button>
    </div>
  );
}
