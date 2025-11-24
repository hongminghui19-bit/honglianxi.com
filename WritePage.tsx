import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { RotateCcw, CheckCircle, Target, Shuffle, Plus } from "lucide-react";
import { toast } from "sonner";
import { hskVocabulary } from "@/data/hskVocabulary";
import StrokeOrder from "@/components/StrokeOrder";

// Convert vocabulary to practice format and order by HSK level
const practiceCharacters = hskVocabulary.map(word => ({
  character: word.character,
  pinyin: word.pinyin,
  meaning: word.meaning,
  difficulty: word.level,
  example: word.example
})).sort((a, b) => {
  // Extract HSK level number for sorting (HSK 1 → 1, HSK 2 → 2, etc.)
  const levelA = parseInt(a.difficulty.replace('HSK ', ''));
  const levelB = parseInt(b.difficulty.replace('HSK ', ''));
  return levelA - levelB;
});

export default function WritePage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentCharacter, setCurrentCharacter] = useState(practiceCharacters[0]);
  const [score, setScore] = useState<number | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [customWord, setCustomWord] = useState("");
  const [customPinyin, setCustomPinyin] = useState("");
  const [customMeaning, setCustomMeaning] = useState("");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size to match display size
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    // Fill with white background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Set up canvas for smooth, realistic drawing
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 6; // Thicker for more realistic brush strokes
    ctx.strokeStyle = '#000000';
  }, []);

  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    
    if ('touches' in e) {
      // Touch event
      const touch = e.touches[0];
      return {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top
      };
    } else {
      // Mouse event
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    }
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    setIsDrawing(true);
    const coords = getCoordinates(e);
    if (!coords) return;

    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    ctx.beginPath();
    ctx.moveTo(coords.x, coords.y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    if (!isDrawing) return;

    const coords = getCoordinates(e);
    if (!coords) return;

    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear and fill with white background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    setScore(null);
  };

  const evaluateWriting = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Check if canvas has any drawing
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    
    let strokePixels = 0;
    for (let i = 0; i < pixels.length; i += 4) {
      const a = pixels[i + 3];
      const r = pixels[i];
      const g = pixels[i + 1];
      const b = pixels[i + 2];
      
      if (a > 0 && (r < 240 || g < 240 || b < 240)) {
        strokePixels++;
      }
    }

    if (strokePixels < 10) {
      setScore(0);
      setAttempts(prev => prev + 1);
      toast("Draw something first! Try writing the character on the canvas.");
      return;
    }

    // Show loading state indefinitely until complete
    const evaluatingToast = toast("AI is evaluating your handwriting...", { duration: Infinity });

    try {
      // Convert canvas to base64 image
      const canvasDataUrl = canvas.toDataURL('image/png');

      // Call edge function for AI evaluation
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/evaluate-handwriting`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
          },
          body: JSON.stringify({
            imageData: canvasDataUrl,
            character: currentCharacter.character,
            pinyin: currentCharacter.pinyin,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        toast.dismiss(evaluatingToast);
        toast.error(errorData.error || "Failed to evaluate handwriting");
        return;
      }

      const { score: aiScore, feedback } = await response.json();
      
      toast.dismiss(evaluatingToast);
      setScore(aiScore);
      setAttempts(prev => prev + 1);

      // Provide contextual feedback
      if (aiScore >= 85) {
        toast.success(`Excellent! ${aiScore}% - ${feedback.split('\n')[0]}`);
      } else if (aiScore >= 70) {
        toast(`Good effort! ${aiScore}% - ${feedback.split('\n')[0]}`);
      } else if (aiScore >= 55) {
        toast(`Keep practicing! ${aiScore}% - ${feedback.split('\n')[0]}`);
      } else {
        toast(`${aiScore}% - ${feedback.split('\n')[0]}`);
      }
    } catch (error) {
      console.error("Error evaluating handwriting:", error);
      toast.error("Failed to evaluate handwriting. Please try again.");
    }
  };

  const nextCharacter = () => {
    const nextIndex = (currentIndex + 1) % practiceCharacters.length;
    setCurrentIndex(nextIndex);
    setCurrentCharacter(practiceCharacters[nextIndex]);
    clearCanvas();
    setAttempts(0);
  };

  const randomCharacter = () => {
    const randomIndex = Math.floor(Math.random() * practiceCharacters.length);
    setCurrentIndex(randomIndex);
    setCurrentCharacter(practiceCharacters[randomIndex]);
    clearCanvas();
    setAttempts(0);
  };

  const useCustomWord = () => {
    if (!customWord.trim()) {
      toast.error("Please enter a Chinese character or word");
      return;
    }
    
    setCurrentCharacter({
      character: customWord.trim(),
      pinyin: customPinyin.trim() || "custom",
      meaning: customMeaning.trim() || "Custom word",
      difficulty: "Custom",
      example: ""
    });
    setCurrentIndex(-1);
    clearCanvas();
    setAttempts(0);
    toast.success(`Practicing custom word: ${customWord}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Chinese Character Writing Practice</h1>
          <p className="text-muted-foreground">Practice writing Chinese characters and get AI feedback on your handwriting</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Character Information */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                Current Character
                <span className="text-sm font-normal bg-secondary text-secondary-foreground px-2 py-1 rounded">
                  {currentCharacter.difficulty}
                </span>
              </CardTitle>
              <CardDescription>Study the character before practicing</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center space-y-4">
                <div className="text-8xl font-bold text-accent mb-4">
                  {currentCharacter.character}
                </div>
                
                {/* Stroke Order Visualization */}
                <div className="flex justify-center flex-wrap gap-2 mb-4">
                  {currentCharacter.character.split('').map((char, index) => (
                    <StrokeOrder key={`${char}-${index}`} character={char} />
                  ))}
                </div>
                
                <div className="space-y-2">
                  <p className="text-xl font-semibold">{currentCharacter.pinyin}</p>
                  <p className="text-lg text-muted-foreground">{currentCharacter.meaning}</p>
                  {currentCharacter.example && (
                    <p className="text-sm text-muted-foreground italic border-l-2 border-accent pl-2">
                      例: {currentCharacter.example}
                    </p>
                  )}
                </div>
                
                {score !== null && (
                  <div className="flex items-center justify-center space-x-2 mt-4 p-3 bg-muted rounded-lg">
                    <Target className="w-5 h-5 text-primary" />
                    <span className="font-semibold">Similarity: {score}%</span>
                    {score >= 85 && <CheckCircle className="w-5 h-5 text-success" />}
                  </div>
                )}
                
                <div className="text-sm text-muted-foreground space-y-1">
                  <div>Attempts: {attempts}</div>
                  <div>Character {currentIndex + 1} of {practiceCharacters.length}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Writing Canvas */}
          <Card>
            <CardHeader>
              <CardTitle>Practice Writing</CardTitle>
              <CardDescription>Draw the character in the canvas below</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-4 bg-muted/20">
                  <canvas
                    ref={canvasRef}
                    className="w-full h-64 bg-white rounded border cursor-crosshair touch-none"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                  />
                </div>
                
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    onClick={clearCanvas}
                    className="flex-1"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Clear
                  </Button>
                  <Button
                    onClick={evaluateWriting}
                    className="flex-1 bg-primary hover:bg-primary-hover"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Evaluate
                  </Button>
                </div>
                
                <div className="flex space-x-2">
                  <Button
                    onClick={nextCharacter}
                    variant="secondary"
                    className="flex-1"
                  >
                    Next Character
                  </Button>
                  <Button
                    onClick={randomCharacter}
                    variant="outline"
                    className="flex-1"
                  >
                    <Shuffle className="w-4 h-4 mr-2" />
                    Random
                  </Button>
                </div>

                <div className="mt-4 p-4 border-2 border-dashed border-border rounded-lg space-y-2">
                  <p className="text-sm font-semibold text-foreground">Practice Custom Word</p>
                  <Input
                    placeholder="Chinese character(s)"
                    value={customWord}
                    onChange={(e) => setCustomWord(e.target.value)}
                    className="text-center text-lg"
                  />
                  <Input
                    placeholder="Pinyin (optional)"
                    value={customPinyin}
                    onChange={(e) => setCustomPinyin(e.target.value)}
                  />
                  <Input
                    placeholder="Meaning (optional)"
                    value={customMeaning}
                    onChange={(e) => setCustomMeaning(e.target.value)}
                  />
                  <Button
                    onClick={useCustomWord}
                    variant="outline"
                    className="w-full"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Use Custom Word
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}