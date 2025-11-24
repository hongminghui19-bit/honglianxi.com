import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Languages, ArrowLeftRight, Copy, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Language = "zh-CN" | "zh-TW" | "en" | "yue";

const languages = {
  "zh-CN": "简体中文 (Simplified)",
  "zh-TW": "繁體中文 (Traditional)",
  "en": "English",
  "yue": "粵語 (Cantonese)"
};

const ZhongwenPage = () => {
  const [inputText, setInputText] = useState("");
  const [translatedText, setTranslatedText] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);
  const [sourceLang, setSourceLang] = useState<Language>("zh-CN");
  const [targetLang, setTargetLang] = useState<Language>("en");

  const getTranslationType = (source: Language, target: Language): string => {
    if (source === "zh-CN" && target === "en") return "zh-to-en";
    if (source === "zh-CN" && target === "zh-TW") return "zh-to-tc";
    if (source === "en" && target === "zh-CN") return "en-to-zh";
    if (source === "en" && target === "zh-TW") return "en-to-tc";
    if (source === "zh-TW" && target === "zh-CN") return "tc-to-zh";
    if (source === "zh-TW" && target === "en") return "tc-to-en";
    if (source === "yue" && target === "zh-CN") return "yue-to-zh";
    if (source === "yue" && target === "en") return "yue-to-en";
    if (source === "zh-CN" && target === "yue") return "zh-to-yue";
    if (source === "en" && target === "yue") return "en-to-yue";
    return "zh-to-en";
  };

  const swapLanguages = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(translatedText);
    setTranslatedText(inputText);
  };

  const handleTranslate = async () => {
    if (!inputText.trim()) {
      toast.error("Please enter text to translate");
      return;
    }

    if (sourceLang === targetLang) {
      toast.error("Source and target languages cannot be the same");
      return;
    }

    setIsTranslating(true);
    setTranslatedText("");

    try {
      const { data, error } = await supabase.functions.invoke("translate-text", {
        body: {
          text: inputText,
          translationType: getTranslationType(sourceLang, targetLang),
        },
      });

      if (error) throw error;

      setTranslatedText(data.translation);
      toast.success("Translation completed!");
    } catch (error) {
      console.error("Translation error:", error);
      toast.error("Translation failed. Please try again.");
    } finally {
      setIsTranslating(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };


  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Languages className="w-8 h-8 text-primary" />
              <h1 className="text-3xl font-bold text-foreground">Translate</h1>
            </div>
            <p className="text-muted-foreground">
              Powered by AI • Mandarin, English, Cantonese & Traditional Chinese
            </p>
          </div>

          {/* Translation Card */}
          <Card className="border-0 shadow-lg">
            {/* Language Selector Bar */}
            <div className="flex items-center gap-2 p-4 border-b bg-muted/30">
              <Select value={sourceLang} onValueChange={(v) => setSourceLang(v as Language)}>
                <SelectTrigger className="w-[200px] bg-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(languages).map(([key, label]) => (
                    <SelectItem key={key} value={key}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                variant="ghost"
                size="icon"
                onClick={swapLanguages}
                className="rounded-full hover:bg-accent"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </Button>

              <Select value={targetLang} onValueChange={(v) => setTargetLang(v as Language)}>
                <SelectTrigger className="w-[200px] bg-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(languages).map(([key, label]) => (
                    <SelectItem key={key} value={key}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Translation Area */}
            <div className="grid md:grid-cols-2">
              {/* Input Side */}
              <div className="p-6 border-r">
                <Textarea
                  placeholder={`Enter ${languages[sourceLang]}...`}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  className="min-h-[300px] text-lg border-0 resize-none focus-visible:ring-0 bg-transparent"
                />
                <div className="flex items-center gap-2 mt-4 pt-4 border-t">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(inputText)}
                    disabled={!inputText}
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </Button>
                  <div className="flex-1" />
                  <span className="text-sm text-muted-foreground">
                    {inputText.length} characters
                  </span>
                </div>
              </div>

              {/* Output Side */}
              <div className="p-6 bg-muted/20">
                {isTranslating ? (
                  <div className="min-h-[300px] flex items-center justify-center">
                    <Loader2 className="w-8 h-8 animate-spin text-primary" />
                  </div>
                ) : translatedText ? (
                  <>
                    <div className="min-h-[300px] text-lg">
                      {translatedText}
                    </div>
                    <div className="flex items-center gap-2 mt-4 pt-4 border-t">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard(translatedText)}
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        Copy
                      </Button>
                    </div>
                  </>
                ) : (
                  <div className="min-h-[300px] flex items-center justify-center text-muted-foreground">
                    Translation will appear here
                  </div>
                )}
              </div>
            </div>

            {/* Translate Button */}
            <div className="p-4 border-t bg-muted/30">
              <Button
                onClick={handleTranslate}
                disabled={isTranslating || !inputText.trim()}
                className="w-full"
                size="lg"
              >
                {isTranslating ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Translating...
                  </>
                ) : (
                  <>
                    <Languages className="w-4 h-4 mr-2" />
                    Translate
                  </>
                )}
              </Button>
            </div>
          </Card>

          {/* Features Info */}
          <div className="mt-6 grid md:grid-cols-3 gap-4 text-center text-sm">
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="font-semibold mb-1">Multi-Language Support</div>
              <div className="text-muted-foreground">
                Mandarin, Cantonese, Traditional & English
              </div>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="font-semibold mb-1">AI-Powered</div>
              <div className="text-muted-foreground">
                Accurate contextual translations
              </div>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <div className="font-semibold mb-1">Text-to-Speech</div>
              <div className="text-muted-foreground">
                Listen to pronunciations
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ZhongwenPage;
