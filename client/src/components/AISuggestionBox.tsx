import { Card } from "@/components/ui/card";
import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

interface AISuggestionBoxProps {
  suggestion: string;
}

export default function AISuggestionBox({ suggestion }: AISuggestionBoxProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < suggestion.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + suggestion[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 30);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, suggestion]);

  return (
    <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-primary rounded-md">
          <Sparkles className="w-5 h-5 text-primary-foreground" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold mb-2">AI Recycling Suggestion</h3>
          <p className="text-sm">
            {displayedText}
            {currentIndex < suggestion.length && (
              <span className="inline-block w-2 h-4 bg-primary ml-1 animate-pulse" />
            )}
          </p>
        </div>
      </div>
    </Card>
  );
}
