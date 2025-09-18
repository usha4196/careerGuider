'use client';

import { useFormContext } from 'react-hook-form';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';

export function Step2AcademicInfo() {
  const { control } = useFormContext();

  return (
    <div className="space-y-4">
      <FormField
        control={control}
        name="school"
        render={({ field }) => (
          <FormItem>
            <FormLabel>School / College Name</FormLabel>
            <FormControl>
              <Input placeholder="e.g., University of Technology" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="grade"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Class / Grade / Stream</FormLabel>
            <FormControl>
              <Input placeholder="e.g., B.Tech Computer Science" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={control}
        name="gpa"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Current CGPA / Percentage (Optional)</FormLabel>
            <FormControl>
              <Input placeholder="e.g., 8.5 or 85%" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
