import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PenTool, BookOpen, GraduationCap, MessageCircle, CheckCircle, Volume2, Languages, Lightbulb } from "lucide-react";

export default function HowToUsePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">如何使用洪练习</h1>
          <p className="text-lg text-muted-foreground mb-4">How to Use 洪练习</p>
          <p className="text-muted-foreground">Complete guide for beginners and intermediate learners</p>
        </div>

        {/* Quick Start Guide */}
        <Card className="mb-6 border-primary/50 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Lightbulb className="w-5 h-5 mr-2 text-primary" />
              新手快速入门 (Quick Start for Beginners)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">如果你是完全初学者 (Complete Beginner):</h3>
              <p className="text-sm pl-6">→ Start with <strong>Vocabulary</strong> page, select HSK 1</p>
              <p className="text-sm pl-6">→ Learn 10-15 basic words first</p>
              <p className="text-sm pl-6">→ Then go to <strong>Write Chinese</strong> to practice writing those characters</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">如果你已经懂一些中文 (Know Some Chinese):</h3>
              <p className="text-sm pl-6">→ Start with <strong>声音练习 (Sound Practice)</strong> to practice pronunciation</p>
              <p className="text-sm pl-6">→ Use <strong>Practice with AI</strong> to have conversations</p>
              <p className="text-sm pl-6">→ Study <strong>Grammar & Tests</strong> to improve sentence structure</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-lg">学习顺序建议 (Recommended Learning Order):</h3>
              <p className="text-sm pl-6">Vocabulary → Write Chinese → 声音练习 → Grammar → Practice with AI</p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {/* Write Chinese Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <PenTool className="w-5 h-5 mr-2 text-primary" />
                写汉字 (Write Chinese)
              </CardTitle>
              <CardDescription>Practice writing characters with AI feedback - 用AI评分练习写汉字</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">看左边的汉字、拼音和意思</p>
                  <p className="text-xs text-muted-foreground">Study the character, pinyin, and meaning on the left</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">观看笔画顺序动画</p>
                  <p className="text-xs text-muted-foreground">Watch the stroke order animation to learn proper formation</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">在画布上写汉字 (用鼠标或手指)</p>
                  <p className="text-xs text-muted-foreground">Draw the character on the canvas using mouse or touch</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">点击"Evaluate"获得AI评分</p>
                  <p className="text-xs text-muted-foreground">Click "Evaluate" to get AI feedback on accuracy (score 0-100)</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">用"Clear"重写，或"Next Character"换下一个</p>
                  <p className="text-xs text-muted-foreground">Use "Clear" to try again, or "Next Character" for more practice</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vocabulary Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BookOpen className="w-5 h-5 mr-2 text-primary" />
                词汇 (Vocabulary)
              </CardTitle>
              <CardDescription>Study HSK 1-4 vocabulary - 学习HSK 1-4级词汇</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">选择HSK级别 (1-4)</p>
                  <p className="text-xs text-muted-foreground">Select your HSK level: HSK 1 (150 words) → HSK 4 (1200 words)</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">用搜索栏找词</p>
                  <p className="text-xs text-muted-foreground">Use search bar to find specific characters, pinyin, or meanings</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">看例句学习用法</p>
                  <p className="text-xs text-muted-foreground">Review example sentences to understand context</p>
                </div>
              </div>
              <div className="bg-muted/50 p-3 rounded-lg mt-2">
                <p className="text-xs font-medium">建议 (Tip): Start with HSK 1 if you're a beginner. Master each level before moving up!</p>
              </div>
            </CardContent>
          </Card>

          {/* Sound Practice Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Volume2 className="w-5 h-5 mr-2 text-primary" />
                声音练习 (Sound Practice)
              </CardTitle>
              <CardDescription>Practice pronunciation with AI evaluation - AI评价你的发音</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">看汉字和拼音</p>
                  <p className="text-xs text-muted-foreground">Read the Chinese character and pinyin shown</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">点击麦克风按钮开始录音</p>
                  <p className="text-xs text-muted-foreground">Click microphone button to start recording</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">说出汉字的发音</p>
                  <p className="text-xs text-muted-foreground">Pronounce the character clearly</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">AI会评分你的声调和清晰度</p>
                  <p className="text-xs text-muted-foreground">AI evaluates your tones and clarity (score 0-100)</p>
                </div>
              </div>
              <div className="bg-muted/50 p-3 rounded-lg mt-2">
                <p className="text-xs font-medium">重要 (Important): Chinese has 4 tones + neutral tone. Pay attention to tone accuracy!</p>
              </div>
            </CardContent>
          </Card>

          {/* Grammar Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <GraduationCap className="w-5 h-5 mr-2 text-primary" />
                语法和测试 (Grammar & Tests)
              </CardTitle>
              <CardDescription>Learn grammar patterns and test knowledge - 学习语法规则</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">从列表中选择语法主题</p>
                  <p className="text-xs text-muted-foreground">Select a grammar topic from the list</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">学习语法规则和例句</p>
                  <p className="text-xs text-muted-foreground">Study patterns, examples, and usage notes</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">做练习题测试理解</p>
                  <p className="text-xs text-muted-foreground">Take practice quiz to test your understanding</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">标记完成来跟踪进度</p>
                  <p className="text-xs text-muted-foreground">Mark lessons as complete to track progress</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Chat Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageCircle className="w-5 h-5 mr-2 text-primary" />
                AI对话练习 (Practice with AI)
              </CardTitle>
              <CardDescription>Chat in Chinese with AI - 用中文和AI聊天</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">用中文或英文和AI聊天</p>
                  <p className="text-xs text-muted-foreground">Chat with AI tutor in Chinese or English</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">练习对话和获得即时反馈</p>
                  <p className="text-xs text-muted-foreground">Practice conversations and get instant feedback</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">问关于语法、词汇或中国文化的问题</p>
                  <p className="text-xs text-muted-foreground">Ask questions about grammar, vocabulary, or Chinese culture</p>
                </div>
              </div>
              <div className="bg-muted/50 p-3 rounded-lg mt-2">
                <p className="text-xs font-medium">试试这些话题: 自我介绍、点餐、问路、谈论爱好</p>
              </div>
            </CardContent>
          </Card>

          {/* Translation Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Languages className="w-5 h-5 mr-2 text-primary" />
                汉语翻译 (Translation)
              </CardTitle>
              <CardDescription>Translate between languages - 多语言翻译工具</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">支持简体中文、繁体中文、英文和粤语</p>
                  <p className="text-xs text-muted-foreground">Supports Simplified, Traditional Chinese, English, and Cantonese</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium">输入文字，选择翻译方向，点击翻译</p>
                  <p className="text-xs text-muted-foreground">Enter text, select translation direction, click translate</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tips Card */}
          <Card className="border-primary/50 bg-primary/5">
            <CardHeader>
              <CardTitle>学习建议 (Learning Tips)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                <p className="text-sm font-medium">每天练习写汉字效果最好</p>
                <p className="text-xs text-muted-foreground pl-4">Practice writing daily for best results</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">初学者从HSK 1开始</p>
                <p className="text-xs text-muted-foreground pl-4">Beginners should start with HSK 1</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">声调很重要！多练习发音</p>
                <p className="text-xs text-muted-foreground pl-4">Tones are crucial! Practice pronunciation often</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">用AI聊天来提高对话能力</p>
                <p className="text-xs text-muted-foreground pl-4">Use AI chat to improve conversation skills</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">按顺序完成课程，打好基础</p>
                <p className="text-xs text-muted-foreground pl-4">Complete lessons in order to build strong foundation</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
