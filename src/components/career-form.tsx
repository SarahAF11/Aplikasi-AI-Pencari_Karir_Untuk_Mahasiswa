'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Upload } from 'lucide-react';
import { useState } from 'react';

const formSchema = z.object({
  educationHistory: z.string().min(10, {
    message: 'Education history must be at least 10 characters.',
  }),
  interests: z.string().min(10, {
    message: 'Interests must be at least 10 characters.',
  }),
  cv: z.any().refine((file) => file instanceof File, 'A CV file is required.'),
});

type CareerFormProps = {
  onSubmit: (data: {
    cvDataUri: string;
    educationHistory: string;
    interests: string;
  }) => void;
  isLoading: boolean;
};

const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result !== 'string') {
              return reject(new Error('File could not be read as a data URI'));
            }
            resolve(reader.result);
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
};

export function CareerForm({ onSubmit, isLoading }: CareerFormProps) {
  const [fileName, setFileName] = useState('');

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      educationHistory: '',
      interests: '',
      cv: undefined,
    },
  });

  async function handleFormSubmit(values: z.infer<typeof formSchema>) {
    try {
      const cvDataUri = await fileToDataUri(values.cv);
      onSubmit({
          cvDataUri,
          educationHistory: values.educationHistory,
          interests: values.interests
      });
    } catch(error) {
        form.setError("cv", { type: "manual", message: "Could not read the uploaded file." });
    }
  }
  
  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Discover Your Path</CardTitle>
        <CardDescription>
          Provide your details and let our AI find the perfect career for you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="educationHistory"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Education History</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., B.S. in Computer Science from University of Example (2020-2024)..."
                      {...field}
                      rows={3}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="interests"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Interests & Hobbies</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Web development, open-source projects, playing guitar, hiking..."
                      {...field}
                      rows={3}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="cv"
              render={({ field: { onChange, value, ...rest } }) => (
                <FormItem>
                  <FormLabel>Upload CV (PDF recommended)</FormLabel>
                  <FormControl>
                    <label className="relative flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border-2 border-dashed border-input bg-background p-4 text-center text-sm text-muted-foreground transition-colors hover:border-primary hover:bg-accent/10">
                        <Upload className="h-5 w-5" />
                        <span>{fileName || 'Click to upload your CV'}</span>
                        <Input
                            type="file"
                            className="sr-only"
                            accept=".pdf,.doc,.docx,.txt"
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                    onChange(file);
                                    setFileName(file.name);
                                }
                            }}
                            {...rest}
                        />
                    </label>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full !mt-8">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                'Find My Career Path'
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
