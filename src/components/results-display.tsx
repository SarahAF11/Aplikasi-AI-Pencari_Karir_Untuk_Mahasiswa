'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Loader2, Lightbulb, Target, Briefcase, DollarSign, BrainCircuit, BookOpen, AlertCircle } from 'lucide-react';
import type { CareerPathRecommendationOutput } from '@/ai/flows/career-path-recommendation';
import type { SkillGapAnalysisOutput } from '@/ai/flows/skill-gap-analysis';
import { getSkillGap } from '@/app/actions';

type ResultsDisplayProps = {
  results: CareerPathRecommendationOutput | null;
  isLoading: boolean;
  userProfile: string;
};

export function ResultsDisplay({ results, isLoading, userProfile }: ResultsDisplayProps) {
  const [isGapLoading, setGapLoading] = useState(false);
  const [gapAnalysis, setGapAnalysis] = useState<SkillGapAnalysisOutput | null>(null);
  const [selectedJob, setSelectedJob] = useState<string | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyzeGap = async (jobTitle: string, jobDescription: string) => {
    setSelectedJob(jobTitle);
    setGapLoading(true);
    setError(null);
    setGapAnalysis(null);
    setDialogOpen(true);

    const response = await getSkillGap({
      profile: userProfile,
      jobDescription: `Job Title: ${jobTitle}\nDescription: ${jobDescription}`,
    });

    if ('error' in response) {
      setError(response.error);
    } else {
      setGapAnalysis(response);
    }
    setGapLoading(false);
  };
  
  if (isLoading) {
    return <ResultsSkeleton />;
  }

  if (!results) {
    return (
      <Card className="flex h-full min-h-[50vh] w-full flex-col items-center justify-center bg-card/50 border-2 border-dashed">
        <CardContent className="text-center p-6">
            <BrainCircuit className="mx-auto h-20 w-20 text-primary/30" />
            <h3 className="mt-4 text-2xl font-semibold font-headline">Ready for Your Future?</h3>
            <p className="mt-2 text-muted-foreground">
              Fill out the form to let our AI illuminate your career possibilities.
            </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="w-full space-y-6">
        <h2 className="text-3xl font-bold font-headline text-center">Your Recommended Career Paths</h2>
        {results.careerPaths.map((path, index) => (
            <Card key={index} className="overflow-hidden shadow-md transition-shadow hover:shadow-xl">
                <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-2xl font-headline">
                        <Briefcase className="h-8 w-8 text-accent" />
                        {path.jobTitle}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2 pt-2 text-base">
                        <DollarSign className="h-5 w-5 text-green-600" />
                        <div>
                            <span className="font-semibold">Projected Salary:</span> {path.salaryProjection}
                        </div>
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible>
                        <AccordionItem value={`item-${index}`} className="border-b-0">
                            <AccordionTrigger>Job Description</AccordionTrigger>
                            <AccordionContent className="text-base leading-relaxed text-muted-foreground">
                            {path.jobDescription}
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </CardContent>
                <CardFooter className="bg-muted/50 p-4">
                    <Button onClick={() => handleAnalyzeGap(path.jobTitle, path.jobDescription)} className="w-full bg-accent/90 text-accent-foreground hover:bg-accent">
                        <Lightbulb className="mr-2 h-4 w-4" />
                        Analyze Skill Gap
                    </Button>
                </CardFooter>
            </Card>
        ))}

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle className="font-headline text-2xl flex items-center gap-2"><Target className="h-6 w-6 text-accent" /> Skill Gap for {selectedJob}</DialogTitle>
                    <DialogDescription>
                    Here are the skills you need to develop and courses to help you get there.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                {isGapLoading && (
                    <div className="flex items-center justify-center p-8">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                )}
                {error && <Alert variant="destructive"><AlertCircle className="h-4 w-4" /><AlertTitle>Error</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}
                {gapAnalysis && (
                    <div className="space-y-6">
                        <div>
                            <h4 className="font-semibold mb-3 flex items-center gap-2"><BrainCircuit className="h-5 w-5 text-primary" />Missing Skills</h4>
                            <div className="flex flex-wrap gap-2">
                                {gapAnalysis.skillGaps.map(skill => <Badge key={skill} variant="secondary" className="text-base py-1">{skill}</Badge>)}
                            </div>
                        </div>
                         <div>
                            <h4 className="font-semibold mb-3 flex items-center gap-2"><BookOpen className="h-5 w-5 text-primary" />Recommended Learning</h4>
                            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                                {gapAnalysis.recommendedCourses.map(course => <li key={course}>{course}</li>)}
                            </ul>
                        </div>
                    </div>
                )}
                </div>
            </DialogContent>
        </Dialog>
    </div>
  );
}

const ResultsSkeleton = () => (
    <div className="w-full space-y-6">
        <Skeleton className="h-10 w-3/4 mx-auto" />
        {[...Array(3)].map((_, i) => (
             <Card key={i}>
                <CardHeader>
                    <Skeleton className="h-8 w-1/2" />
                    <Skeleton className="h-4 w-1/3 mt-2" />
                </CardHeader>
                <CardContent>
                    <Skeleton className="h-10 w-full" />
                </CardContent>
                <CardFooter className="bg-muted/50 p-4">
                    <Skeleton className="h-10 w-full" />
                </CardFooter>
            </Card>
        ))}
    </div>
);
