
"use client";

import { useState } from 'react';
import { generateProjectIdeas, type GenerateProjectIdeasInput, type GenerateProjectIdeasOutput } from '@/ai/flows/generate-project-ideas';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Loader2, Mail } from 'lucide-react';

const MAX_CHAR_LIMIT = 300;

export default function AiToolsPage() {
  const [ideasAndInterests, setIdeasAndInterests] = useState('');
  const [projectIdeas, setProjectIdeas] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    setProjectIdeas([]);

    try {
      const input: GenerateProjectIdeasInput = { ideasAndInterests };
      const result: GenerateProjectIdeasOutput = await generateProjectIdeas(input);
      setProjectIdeas(result.projectIdeas);
    } catch (e) {
      setError('Failed to generate project ideas. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendEmail = () => {
    const subject = encodeURIComponent("Project Ideas from technomad.online");
    const body = encodeURIComponent(
      `Hi Henry,\n\nHere are some project ideas we brainstormed:\n\n` +
      `My Initial Ideas & Interests:\n"${ideasAndInterests}"\n\n` +
      `AI Suggested Project Ideas:\n` +
      `${projectIdeas.map((idea, index) => `${index + 1}. ${idea}`).join('\n')}\n\n` +
      `Best,\n`
    );
    window.location.href = `mailto:henrykor210@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-2xl mx-auto shadow-xl">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary">Share Your Idea with AI Assist</CardTitle>
          <CardDescription>
            Unsure what to share about your project? Describe your blueprint idea, and let our AI suggest some project ideas!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="ideasAndInterests" className="block text-sm font-medium text-foreground mb-1">
                Your Ideas and Interests
              </Label>
              <Textarea
                id="ideasAndInterests"
                value={ideasAndInterests}
                onChange={(e) => setIdeasAndInterests(e.target.value)}
                placeholder="e.g., A full-stack web app for tracking personal fitness goals, using AI to suggest workouts..."
                rows={5}
                className="focus:ring-accent focus:border-accent"
                required
                maxLength={MAX_CHAR_LIMIT}
              />
              <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                <p>Be as detailed as possible for better suggestions.</p>
                <p>
                  {ideasAndInterests.length} / {MAX_CHAR_LIMIT}
                </p>
              </div>
            </div>
            <Button type="submit" disabled={isLoading || !ideasAndInterests.trim()} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating Ideas...
                </>
              ) : (
                'Get Project Ideas'
              )}
            </Button>
          </form>
        </CardContent>
        {(projectIdeas.length > 0 || error) && (
            <CardFooter className="flex flex-col items-start mt-6">
                {error && <p className="text-sm text-destructive mb-4">{error}</p>}
                {projectIdeas.length > 0 && (
                <div className="w-full">
                    <h3 className="text-xl font-semibold text-primary mb-3">Suggested Project Ideas:</h3>
                    <ul className="space-y-2 text-foreground mb-6 list-none p-0">
                    {projectIdeas.map((idea, index) => (
                        <li key={index} className="p-2 bg-secondary/50 rounded-md">{idea}</li>
                    ))}
                    </ul>
                    <Button onClick={handleSendEmail} className="w-full">
                        <Mail className="mr-2 h-4 w-4" />
                        Send Ideas to Henry
                    </Button>
                </div>
                )}
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
