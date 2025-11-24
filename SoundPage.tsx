import { useState, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mic, StopCircle, CheckCircle, AlertCircle, Loader2, Plus } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { hskVocabulary } from "@/data/hskVocabulary";

type PracticeItem = {
  chinese: string;
  pinyin: string;
  meaning: string;
  level?: string;
};

export default function SoundPage() {
  const vocabularyItems: PracticeItem[] = hskVocabulary.map(word => ({
    chinese: word.character,
    pinyin: word.pinyin,
    meaning: word.meaning,
    level: word.level
  }));

  const [selectedExample, setSelectedExample] = useState<PracticeItem>(vocabularyItems[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<string>("");
  const [customSentence, setCustomSentence] = useState("");
  const [customPinyin, setCustomPinyin] = useState("");
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);


  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        await evaluatePronunciation(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
      toast("Recording... Speak now!");
    } catch (error) {
      console.error("Error accessing microphone:", error);
      toast.error("Could not access microphone. Please grant permission.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const practiceCustomSentence = () => {
    if (!customSentence.trim()) {
      toast.error("Please enter a sentence");
      return;
    }
    setSelectedExample({
      chinese: customSentence,
      pinyin: customPinyin || customSentence,
      meaning: "Custom sentence"
    });
    setScore(null);
    setFeedback("");
    toast.success("Custom sentence ready for practice!");
  };

  const evaluatePronunciation = async (audioBlob: Blob) => {
    setIsEvaluating(true);
    const analyzingToast = toast("AI is analyzing your pronunciation...", { duration: Infinity });

    try {
      // Convert audio blob to base64
      const reader = new FileReader();
      reader.readAsDataURL(audioBlob);
      
      reader.onloadend = async () => {
        const base64Audio = reader.result as string;

        const { data, error } = await supabase.functions.invoke('evaluate-pronunciation', {
          body: {
            audioData: base64Audio,
            targetPinyin: selectedExample.pinyin,
            targetChinese: selectedExample.chinese
          }
        });

        if (error) {
          console.error("Error evaluating pronunciation:", error);
          toast.dismiss(analyzingToast);
          toast.error("Failed to evaluate pronunciation. Please try again.");
          setIsEvaluating(false);
          return;
        }

        toast.dismiss(analyzingToast);
        setScore(data.score);
        setFeedback(data.feedback);
        setIsEvaluating(false);

        if (data.score >= 85) {
          toast.success(`Excellent! ${data.score}%`);
        } else if (data.score >= 70) {
          toast(`Good effort! ${data.score}%`);
        } else {
          toast(`Keep practicing! ${data.score}%`);
        }
      };
    } catch (error) {
      console.error("Error evaluating pronunciation:", error);
      toast.error("Failed to evaluate pronunciation. Please try again.");
      setIsEvaluating(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">声音练习 Pronunciation Practice</h1>
          <p className="text-muted-foreground">Practice Chinese pronunciation with AI-powered feedback</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle className="text-lg">Practice Content</CardTitle>
              <CardDescription>Select vocabulary or create custom sentences</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="vocabulary" className="w-full">
                <TabsList className="w-full mb-4">
                  <TabsTrigger value="vocabulary" className="flex-1">Vocabulary</TabsTrigger>
                  <TabsTrigger value="custom" className="flex-1">Custom</TabsTrigger>
                </TabsList>
                
                <TabsContent value="vocabulary" className="space-y-2 max-h-[500px] overflow-y-auto">
                  {vocabularyItems.map((item, index) => (
                    <Button
                      key={index}
                      variant={selectedExample.chinese === item.chinese ? "default" : "outline"}
                      className="w-full justify-start text-left h-auto p-3"
                      onClick={() => {
                        setSelectedExample(item);
                        setScore(null);
                        setFeedback("");
                      }}
                    >
                      <div className="w-full">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-lg font-bold text-accent">{item.chinese}</span>
                          {item.level && (
                            <Badge variant="secondary" className="text-xs">
                              {item.level}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm opacity-70">{item.pinyin}</p>
                      </div>
                    </Button>
                  ))}
                </TabsContent>

                <TabsContent value="custom" className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Chinese Sentence</label>
                    <Textarea
                      placeholder="Enter your Chinese sentence..."
                      value={customSentence}
                      onChange={(e) => setCustomSentence(e.target.value)}
                      className="min-h-[100px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Pinyin (Optional)</label>
                    <Input
                      placeholder="Enter pinyin..."
                      value={customPinyin}
                      onChange={(e) => setCustomPinyin(e.target.value)}
                    />
                  </div>
                  <Button 
                    onClick={practiceCustomSentence}
                    className="w-full"
                    disabled={!customSentence.trim()}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Practice This Sentence
                  </Button>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Current Practice
                {selectedExample.level && (
                  <Badge variant="secondary">{selectedExample.level}</Badge>
                )}
              </CardTitle>
              <CardDescription>Listen, practice, and record your pronunciation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-6">
                  <div className="text-center space-y-4">
                    <div className="text-6xl font-bold text-accent">
                      {selectedExample.chinese}
                    </div>
                    <div className="text-2xl font-semibold text-primary">
                      {selectedExample.pinyin}
                    </div>
                    <div className="text-lg text-muted-foreground">
                      {selectedExample.meaning}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  {!isRecording ? (
                    <Button
                      onClick={startRecording}
                      className="flex-1 bg-primary hover:bg-primary-hover"
                      disabled={isEvaluating}
                    >
                      <Mic className="w-4 h-4 mr-2" />
                      Record
                    </Button>
                  ) : (
                    <Button
                      onClick={stopRecording}
                      variant="destructive"
                      className="flex-1"
                    >
                      <StopCircle className="w-4 h-4 mr-2" />
                      Stop Recording
                    </Button>
                  )}
                </div>

                {isEvaluating && (
                  <div className="flex items-center justify-center space-x-2 p-4 bg-muted rounded-lg">
                    <Loader2 className="w-5 h-5 animate-spin text-primary" />
                    <span className="text-sm">Analyzing your pronunciation...</span>
                  </div>
                )}

                {score !== null && !isEvaluating && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center space-x-3 p-4 bg-muted rounded-lg">
                      {score >= 85 ? (
                        <CheckCircle className="w-6 h-6 text-green-500" />
                      ) : (
                        <AlertCircle className="w-6 h-6 text-orange-500" />
                      )}
                      <div className="text-center">
                        <div className="text-2xl font-bold">Score: {score}%</div>
                        <div className="text-sm text-muted-foreground">
                          {score >= 85 ? "Excellent!" : score >= 70 ? "Good!" : "Keep practicing!"}
                        </div>
                      </div>
                    </div>

                    {feedback && (
                      <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                        <h3 className="font-semibold mb-2">AI Feedback:</h3>
                        <p className="text-sm text-muted-foreground">{feedback}</p>
                      </div>
                    )}
                  </div>
                )}

                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                  <h3 className="font-semibold text-sm mb-2">Tips for Better Pronunciation:</h3>
                  <ul className="text-xs space-y-1 text-muted-foreground">
                    <li>• Listen to the example pronunciation first</li>
                    <li>• Pay attention to tones - they change word meanings</li>
                    <li>• Speak clearly and at a natural pace</li>
                    <li>• Try to mimic the rhythm and intonation</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
