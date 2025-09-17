
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { KeyRound, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function IdGeneratorPage() {
  const [uniqueId, setUniqueId] = useState('');
  const { toast } = useToast();

  const generateId = () => {
    const newId = crypto.randomUUID();
    setUniqueId(newId);
  };

  const copyToClipboard = () => {
    if (uniqueId) {
      navigator.clipboard.writeText(uniqueId);
      toast({
        title: 'Copied!',
        description: 'The unique ID has been copied to your clipboard.',
      });
    }
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <h2 className="text-3xl font-bold tracking-tight font-headline">
        Unique ID Generator
      </h2>
      <p className="text-muted-foreground">
        Generate a new cryptographically secure unique identifier.
      </p>
      <Card className="max-w-md">
        <CardHeader>
          <CardTitle>Your Secure ID</CardTitle>
          <CardDescription>
            Click the button to generate a new ID. This ID is generated on your
            device and is not stored.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Input
              readOnly
              value={uniqueId}
              placeholder="Your new unique ID will appear here"
              className="pr-10"
            />
            {uniqueId && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                onClick={copyToClipboard}
              >
                <Copy className="h-4 w-4" />
                <span className="sr-only">Copy</span>
              </Button>
            )}
          </div>
          <Button onClick={generateId}>
            <KeyRound className="mr-2 h-4 w-4" />
            Generate New ID
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
