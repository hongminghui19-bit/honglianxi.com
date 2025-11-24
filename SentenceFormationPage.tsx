import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, XCircle, Lightbulb, Send } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { hskVocabulary } from "@/data/hskVocabulary";
import { grammarTopics } from "@/data/hskGrammar";

interface Evaluation {
  isCorrect: boolean;
  feedback: string;
  correction?: string;
  explanation: string;
}

export default function SentenceFormationPage() {
  const [prompt, setPrompt] = useState("");
  const [userSentence, setUserSentence] = useState("");
  const [evaluation, setEvaluation] = useState<Evaluation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hskLevel, setHskLevel] = useState<string>("HSK 1");

  const evaluateSentence = async () => {
    if (!userSentence.trim()) {
      toast.error("Please write a sentence to evaluate");
      return;
    }

    setIsLoading(true);
    setEvaluation(null);

    // Get relevant HSK data
    const hskWords = hskVocabulary.filter(word => word.level === hskLevel).slice(0, 10);
    const hskGrammar = grammarTopics.filter(topic => topic.level === hskLevel).slice(0, 5);

    try {
      const { data, error } = await supabase.functions.invoke('evaluate-sentence', {
        body: { 
          prompt: prompt || "Form a simple sentence in Chinese",
          userSentence: userSentence,
          hskLevel: hskLevel,
          hskVocabulary: hskWords,
          hskGrammar: hskGrammar
        }
      });

      if (error) {
        console.error('Evaluation error:', error);
        toast.error('Failed to evaluate sentence. Please try again.');
        setIsLoading(false);
        return;
      }

      if (!data?.evaluation) {
        toast.error('Invalid response from AI. Please try again.');
        setIsLoading(false);
        return;
      }

      setEvaluation(data.evaluation);
      setIsLoading(false);
    } catch (error) {
      console.error('Evaluation error:', error);
      toast.error('Failed to evaluate sentence. Please try again.');
      setIsLoading(false);
    }
  };

  const resetExercise = () => {
    setUserSentence("");
    setEvaluation(null);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Sentence Formation Practice</h1>
          <p className="text-muted-foreground">Learn to construct proper Chinese sentences with AI guidance</p>
        </div>

        <div className="grid gap-6">
          {/* HSK Level Selection */}
          <Card>
            <CardHeader>
              <CardTitle>HSK Level</CardTitle>
              <CardDescription>Choose your current HSK level for targeted practice</CardDescription>
            </CardHeader>
            <CardContent>
              <Select value={hskLevel} onValueChange={setHskLevel}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="HSK 1">HSK 1 - Beginner</SelectItem>
                  <SelectItem value="HSK 2">HSK 2 - Elementary</SelectItem>
                  <SelectItem value="HSK 3">HSK 3 - Intermediate</SelectItem>
                  <SelectItem value="HSK 4">HSK 4 - Upper Intermediate</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Prompt Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Lightbulb className="w-5 h-5 mr-2 text-primary" />
                Sentence Task
              </CardTitle>
              <CardDescription>What kind of sentence do you want to practice?</CardDescription>
            </CardHeader>
            <CardContent>
              <Input
                placeholder="e.g., 'Describe what you did yesterday' or leave blank for general practice"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="mb-2"
              />
              <p className="text-xs text-muted-foreground">
                Leave blank for general sentence formation practice, or specify a topic/scenario
              </p>
            </CardContent>
          </Card>

          {/* Input Card */}
          <Card>
            <CardHeader>
              <CardTitle>Your Sentence</CardTitle>
              <CardDescription>Write your Chinese sentence below (include pinyin if helpful)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                placeholder="Write your Chinese sentence here...&#10;例如：我今天去了图书馆。(Wǒ jīntiān qùle túshūguǎn.)"
                value={userSentence}
                onChange={(e) => setUserSentence(e.target.value)}
                className="min-h-[100px]"
              />
              
              <div className="flex gap-2">
                <Button 
                  onClick={evaluateSentence}
                  disabled={!userSentence.trim() || isLoading}
                  className="flex-1"
                >
                  <Send className="w-4 h-4 mr-2" />
                  {isLoading ? 'Evaluating...' : 'Evaluate Sentence'}
                </Button>
                {evaluation && (
                  <Button 
                    onClick={resetExercise}
                    variant="outline"
                  >
                    Try Another
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Evaluation Card */}
          {evaluation && (
            <Card className={evaluation.isCorrect ? "border-green-500" : "border-yellow-500"}>
              <CardHeader>
                <CardTitle className="flex items-center">
                  {evaluation.isCorrect ? (
                    <>
                      <CheckCircle className="w-5 h-5 mr-2 text-green-500" />
                      Excellent!
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 mr-2 text-yellow-500" />
                      Needs Improvement
                    </>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Feedback:</h3>
                  <p className="text-muted-foreground">{evaluation.feedback}</p>
                </div>

                {evaluation.correction && (
                  <div className="bg-muted p-4 rounded-lg">
                    <h3 className="font-semibold mb-2">Corrected Version:</h3>
                    <p className="text-lg">{evaluation.correction}</p>
                  </div>
                )}

                <div>
                  <h3 className="font-semibold mb-2">Explanation:</h3>
                  <p className="text-muted-foreground whitespace-pre-line">{evaluation.explanation}</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
