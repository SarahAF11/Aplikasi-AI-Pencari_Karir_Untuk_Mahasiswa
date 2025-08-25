'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { CareerForm } from '@/components/career-form';
import { ResultsDisplay } from '@/components/results-display';
import { ResourceGuide } from '@/components/resource-guide';
import { getCareerPath } from '@/app/actions';
import type { CareerPathRecommendationOutput } from '@/ai/flows/career-path-recommendation';
import { GraduationCap } from 'lucide-react';

type UserProfile = {
  educationHistory: string;
  interests: string;
};

export default function Home() {
  const [results, setResults] = useState<CareerPathRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const { toast } = useToast();

  const handleFormSubmit = async (data: {
    cvDataUri: string;
    educationHistory: string;
    interests: string;
  }) => {
    setIsLoading(true);
    setResults(null);
    const profile = { educationHistory: data.educationHistory, interests: data.interests };
    setUserProfile(profile);
    
    try {
      localStorage.setItem('userProfile', JSON.stringify(profile));
    } catch (error) {
      console.warn('Could not save profile to localStorage:', error);
    }
    
    const response = await getCareerPath(data);
    
    if ('error' in response) {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: response.error,
      });
    } else {
      setResults(response);
    }
    
    setIsLoading(false);
  };
  
  const getProfileString = () => {
    if (!userProfile) return '';
    return `Education: ${userProfile.educationHistory}\nInterests: ${userProfile.interests}`;
  }

  return (
    <main className="flex min-h-screen flex-col items-center bg-background">
      <header className="w-full py-12 md:py-20 text-center bg-card border-b">
          <div className="container mx-auto px-4">
              <div className="flex justify-center items-center gap-4">
                <GraduationCap className="h-12 w-12 text-primary" />
                <h1 className="text-5xl md:text-6xl font-bold font-headline text-primary tracking-tight">CareerWise</h1>
              </div>
              <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
                  Your personal AI career counselor. Turn your aspirations into achievements.
              </p>
          </div>
      </header>

      <div className="container mx-auto p-4 md:p-8 flex-1 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-2 sticky top-8">
                <CareerForm onSubmit={handleFormSubmit} isLoading={isLoading} />
            </div>
            <div className="lg:col-span-3">
                <ResultsDisplay results={results} isLoading={isLoading} userProfile={getProfileString()} />
            </div>
        </div>
      </div>
      
      <ResourceGuide />

      <footer className="w-full py-6 bg-card border-t mt-12">
          <div className="container mx-auto text-center text-sm text-muted-foreground">
              <p>&copy; {new Date().getFullYear()} CareerWise. All rights reserved.</p>
          </div>
      </footer>
    </main>
  );
}
