import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { GraduationCap, CheckCircle, X, ArrowRight, Filter, BookOpen, Target, Lightbulb, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { grammarTopics, quizQuestions } from "@/data/hskGrammar";
import { Separator } from "@/components/ui/separator";

export default function GrammarPage() {
  const [selectedTopic, setSelectedTopic] = useState<number | null>(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);
  const [selectedLevel, setSelectedLevel] = useState<string>("All");
  const [lessonProgress, setLessonProgress] = useState<'overview' | 'content' | 'vocabulary' | 'practice'>('overview');

  const levels = ["All", "HSK 1", "HSK 2", "HSK 3", "HSK 4"];
  
  const filteredTopics = selectedLevel === "All" 
    ? grammarTopics 
    : grammarTopics.filter(topic => topic.level === selectedLevel);

  const filteredQuizQuestions = selectedLevel === "All"
    ? quizQuestions
    : quizQuestions.filter(question => question.level === selectedLevel);

  const handleTopicSelect = (topicId: number) => {
    setSelectedTopic(topicId);
    setShowQuiz(false);
    setLessonProgress('overview');
  };


  const startQuiz = () => {
    setShowQuiz(true);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setAnsweredQuestions([]);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const submitAnswer = () => {
    if (selectedAnswer === null) return;

    const question = filteredQuizQuestions[currentQuestion];
    const isCorrect = selectedAnswer === question.correct;
    
    if (isCorrect) {
      setScore(prev => prev + 1);
      toast.success("Correct! " + question.explanation);
    } else {
      toast.error("Incorrect. " + question.explanation);
    }

    setAnsweredQuestions(prev => [...prev, currentQuestion]);

    if (currentQuestion < filteredQuizQuestions.length - 1) {
      setTimeout(() => {
        setCurrentQuestion(prev => prev + 1);
        setSelectedAnswer(null);
      }, 2000);
    } else {
      setTimeout(() => {
        toast.success(`Quiz completed! Score: ${score + (isCorrect ? 1 : 0)}/${filteredQuizQuestions.length}`);
      }, 2000);
    }
  };

  const selectedTopicData = grammarTopics.find(topic => topic.id === selectedTopic);

  // Helper function to extract pinyin from Chinese text
  const getPinyin = (text: string) => {
    // This is a simplified version - in production you'd want a proper pinyin library
    // For now, just return a placeholder or empty string
    return ""; // Will be empty for now since we don't have pinyin in quiz data
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">HSK Grammar Lessons</h1>
          <p className="text-muted-foreground">Structured lessons to master Chinese grammar step by step</p>
          <div className="mt-4 flex items-center justify-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" />
              <span>{grammarTopics.length} Lessons</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Grammar Topics List */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center">
                    <GraduationCap className="w-5 h-5 mr-2" />
                    Lessons
                  </div>
                  <Filter className="w-4 h-4" />
                </CardTitle>
                <CardDescription>Choose a lesson to begin</CardDescription>
                {/* HSK Level Filter */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Filter by Level:</label>
                  <div className="flex gap-2 flex-wrap">
                    {levels.map(level => (
                      <Button
                        key={level}
                        variant={selectedLevel === level ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedLevel(level)}
                      >
                        {level}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {filteredTopics.map((topic) => (
                    <Button
                      key={topic.id}
                      variant={selectedTopic === topic.id ? "default" : "ghost"}
                      className={`w-full justify-start text-left h-auto p-3 ${
                        selectedTopic === topic.id ? "bg-primary hover:bg-primary-hover" : ""
                      }`}
                      onClick={() => handleTopicSelect(topic.id)}
                    >
                      <div className="w-full">
                        <div className="flex items-center justify-between w-full mb-1">
                          <span className="font-semibold">Lesson {topic.id}</span>
                          <Badge variant="secondary" className="text-xs">
                            {topic.level}
                          </Badge>
                        </div>
                        <p className="text-sm font-medium text-left mb-1">
                          {topic.title}
                        </p>
                        <p className="text-xs text-left opacity-70">
                          {topic.description}
                        </p>
                      </div>
                    </Button>
                  ))}
                  {filteredTopics.length === 0 && (
                    <p className="text-center text-muted-foreground py-4">
                      No grammar topics found for {selectedLevel}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-2">
            {!showQuiz && selectedTopicData && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <BookOpen className="w-5 h-5" />
                        Lesson {selectedTopicData.id}: {selectedTopicData.title}
                      </CardTitle>
                      <CardDescription className="mt-1">{selectedTopicData.description}</CardDescription>
                    </div>
                    <Badge variant="secondary">{selectedTopicData.level}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Lesson Navigation Tabs */}
                  <div className="flex gap-2 mb-6 overflow-x-auto">
                    <Button
                      variant={lessonProgress === 'overview' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setLessonProgress('overview')}
                    >
                      Overview
                    </Button>
                    <Button
                      variant={lessonProgress === 'vocabulary' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setLessonProgress('vocabulary')}
                    >
                      生词表
                    </Button>
                    <Button
                      variant={lessonProgress === 'content' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setLessonProgress('content')}
                    >
                      Lesson Content
                    </Button>
                    <Button
                      variant={lessonProgress === 'practice' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setLessonProgress('practice')}
                    >
                      Practice
                    </Button>
                  </div>

                  <div className="space-y-6">
                    {/* Overview Section */}
                    {lessonProgress === 'overview' && (
                      <div className="space-y-4">
                        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                          <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                            <Target className="w-5 h-5" />
                            Learning Objectives
                          </h3>
                          <ul className="space-y-2">
                            <li className="flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                              <span>Understand the grammar pattern: <code className="bg-muted px-2 py-0.5 rounded text-sm">{selectedTopicData.pattern}</code></span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                              <span>Master {selectedTopicData.vocabulary?.length || 0} new vocabulary words</span>
                            </li>
                            <li className="flex items-start gap-2">
                              <CheckCircle className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                              <span>Practice with real examples and exercises</span>
                            </li>
                          </ul>
                        </div>
                        
                        <Button 
                          onClick={() => setLessonProgress('vocabulary')} 
                          className="w-full"
                        >
                          Start with Vocabulary
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    )}

                    {/* Vocabulary Section - Now shown first */}
                    {lessonProgress === 'vocabulary' && (
                      <div className="space-y-4">
                        <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                          <h3 className="font-semibold text-xl mb-2 flex items-center gap-2">
                            <BookOpen className="w-5 h-5" />
                            生词表 Vocabulary List
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Learn these key vocabulary words before studying the grammar pattern
                          </p>
                        </div>

                        {selectedTopicData.vocabulary && selectedTopicData.vocabulary.length > 0 ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {selectedTopicData.vocabulary.map((word, index) => (
                              <div
                                key={index}
                                className="p-4 rounded-lg border-2 border-border bg-card hover:border-primary/50 hover:shadow-md transition-all"
                              >
                                <div className="text-3xl font-bold text-foreground mb-2">
                                  {word.chinese}
                                </div>
                                <div className="text-base text-primary font-medium mb-2">
                                  {word.pinyin}
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  {word.english}
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-8 text-muted-foreground">
                            <p>No specific vocabulary for this lesson.</p>
                            <p className="text-sm mt-2">The examples will introduce relevant words.</p>
                          </div>
                        )}

                        <div className="flex gap-2">
                          <Button 
                            variant="outline"
                            onClick={() => setLessonProgress('overview')} 
                            className="flex-1"
                          >
                            Back
                          </Button>
                          <Button 
                            onClick={() => setLessonProgress('content')} 
                            className="flex-1"
                          >
                            Continue to Lesson
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </div>
                      </div>
                    )}

                    {/* Content Section */}
                    {lessonProgress === 'content' && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-semibold text-lg mb-3">Grammar Pattern</h3>
                          <div className="bg-accent/10 p-4 rounded-lg border-2 border-accent/30">
                            <code className="text-lg font-mono text-accent">{selectedTopicData.pattern}</code>
                          </div>
                        </div>
                        
                        <Separator />
                        
                        <div>
                          <h3 className="font-semibold text-lg mb-3">Example Usage</h3>
                          <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
                            <p className="text-2xl font-bold text-accent mb-2">
                              {selectedTopicData.example.split(' - ')[0]?.split(' (')[0]}
                            </p>
                            {selectedTopicData.example.includes('(') && (
                              <p className="text-sm text-muted-foreground mb-2">
                                Pinyin: {selectedTopicData.example.match(/\((.*?)\)/)?.[1]}
                              </p>
                            )}
                            <p className="text-base text-muted-foreground">
                              Translation: {selectedTopicData.example.split(' - ')[1]}
                            </p>
                          </div>
                        </div>

                        {selectedTopicData.additionalExamples && selectedTopicData.additionalExamples.length > 0 && (
                          <div>
                            <h3 className="font-semibold text-lg mb-3">More Examples</h3>
                            <div className="space-y-3">
                              {selectedTopicData.additionalExamples.map((example, index) => (
                                <div key={index} className="bg-muted/50 p-4 rounded-lg border">
                                  <p className="text-lg font-semibold text-accent mb-1">
                                    {example.split(' - ')[0]}
                                  </p>
                                  {example.split(' - ')[1] && (
                                    <p className="text-sm text-muted-foreground">
                                      {example.split(' - ')[1]}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <Separator />

                        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                          <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                            <Lightbulb className="w-5 h-5 text-yellow-600 dark:text-yellow-500" />
                            Usage Tips
                          </h3>
                          <ul className="space-y-1 text-sm">
                            <li>• Pay attention to word order in Chinese sentences</li>
                            <li>• Practice speaking these patterns out loud</li>
                            <li>• Try creating your own sentences using this pattern</li>
                          </ul>
                        </div>

                        <div className="flex gap-2">
                          <Button 
                            variant="outline"
                            onClick={() => setLessonProgress('overview')} 
                            className="flex-1"
                          >
                            Back
                          </Button>
                          <Button 
                            onClick={() => setLessonProgress('practice')} 
                            className="flex-1"
                          >
                            Continue to Practice
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </div>
                      </div>
                    )}


                    {/* Practice Section */}
                    {lessonProgress === 'practice' && (
                      <div className="space-y-6">
                        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                          <h3 className="font-semibold text-lg mb-2">Ready to Practice?</h3>
                          <p className="text-sm text-muted-foreground mb-4">
                            Test your understanding with our interactive quiz. You'll get immediate feedback on each question.
                          </p>
                          <div className="flex items-center gap-2 text-sm">
                            <AlertCircle className="w-4 h-4" />
                            <span>Tip: Review the lesson content if you need a refresher!</span>
                          </div>
                        </div>

                        <div className="grid gap-3">
                          <Button 
                            onClick={startQuiz} 
                            className="w-full"
                            disabled={filteredQuizQuestions.length === 0}
                            size="lg"
                          >
                            {filteredQuizQuestions.length === 0 ? "No Quiz Available" : "Start Practice Quiz"}
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                          
                          <Button 
                            variant="outline"
                            onClick={() => setLessonProgress('content')}
                            className="w-full"
                          >
                            Review Lesson
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {showQuiz && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5" />
                    Grammar Practice Quiz
                  </CardTitle>
                  <CardDescription>
                    Test your understanding with these questions
                  </CardDescription>
                  <Progress value={(currentQuestion / filteredQuizQuestions.length) * 100} className="mt-2" />
                  <p className="text-sm text-muted-foreground mt-2">
                    Question {currentQuestion + 1} of {filteredQuizQuestions.length}
                  </p>
                </CardHeader>
                <CardContent>
                  {filteredQuizQuestions.length > 0 && currentQuestion < filteredQuizQuestions.length ? (
                    <div className="space-y-6">
                      <div className="bg-accent/10 border-2 border-accent/30 rounded-lg p-6">
                        <div className="flex items-start gap-3 mb-4">
                          <AlertCircle className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                          <div className="flex-1">
                            {filteredQuizQuestions[currentQuestion].questionChinese && (
                              <div className="mb-3">
                                <p className="text-2xl font-bold text-accent mb-1">
                                  {filteredQuizQuestions[currentQuestion].questionChinese}
                                </p>
                                {filteredQuizQuestions[currentQuestion].questionPinyin && (
                                  <p className="text-sm text-primary italic">
                                    {filteredQuizQuestions[currentQuestion].questionPinyin}
                                  </p>
                                )}
                              </div>
                            )}
                            <h3 className="text-lg font-semibold">
                              {filteredQuizQuestions[currentQuestion].question}
                            </h3>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <p className="text-sm font-medium text-muted-foreground mb-2">Choose the correct answer:</p>
                        {filteredQuizQuestions[currentQuestion].options.map((option, index) => {
                          const isSelected = selectedAnswer === index;
                          const isAnswered = answeredQuestions.includes(currentQuestion);
                          const isCorrect = index === filteredQuizQuestions[currentQuestion].correct;
                          
                          return (
                            <Button
                              key={index}
                              variant={isSelected ? "default" : "outline"}
                              className={`w-full justify-start text-left h-auto p-4 transition-all ${
                                isSelected && !isAnswered ? "bg-primary hover:bg-primary/90 border-primary" : ""
                              } ${
                                isAnswered && isCorrect ? "bg-green-500/20 border-green-500 hover:bg-green-500/20" : ""
                              } ${
                                isAnswered && isSelected && !isCorrect ? "bg-red-500/20 border-red-500 hover:bg-red-500/20" : ""
                              }`}
                              onClick={() => handleAnswerSelect(index)}
                              disabled={isAnswered}
                            >
                              <div className="flex items-center gap-3 w-full">
                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                                  isSelected ? "border-primary-foreground bg-primary-foreground/20" : "border-muted-foreground"
                                }`}>
                                  {isAnswered && isCorrect && <CheckCircle className="w-4 h-4 text-green-600" />}
                                  {isAnswered && isSelected && !isCorrect && <X className="w-4 h-4 text-red-600" />}
                                  {!isAnswered && <span className="text-xs font-bold">{String.fromCharCode(65 + index)}</span>}
                                </div>
                                <div className="flex-1">
                                  <span className="text-base block">{option}</span>
                                  {filteredQuizQuestions[currentQuestion].optionsPinyin?.[index] && (
                                    <span className="text-xs text-muted-foreground italic block mt-1">
                                      {filteredQuizQuestions[currentQuestion].optionsPinyin[index]}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </Button>
                          );
                        })}
                      </div>

                      {answeredQuestions.includes(currentQuestion) && (
                        <div className={`p-4 rounded-lg border-2 ${
                          selectedAnswer === filteredQuizQuestions[currentQuestion].correct
                            ? "bg-green-50 dark:bg-green-900/20 border-green-500"
                            : "bg-blue-50 dark:bg-blue-900/20 border-blue-500"
                        }`}>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Lightbulb className="w-4 h-4" />
                            Explanation
                          </h4>
                          <p className="text-sm">{filteredQuizQuestions[currentQuestion].explanation}</p>
                        </div>
                      )}
                      
                      <Button
                        onClick={submitAnswer}
                        disabled={selectedAnswer === null || answeredQuestions.includes(currentQuestion)}
                        className="w-full"
                      >
                        {answeredQuestions.includes(currentQuestion) ? "Answered" : "Submit Answer"}
                      </Button>

                      {currentQuestion === filteredQuizQuestions.length - 1 && 
                       answeredQuestions.includes(currentQuestion) && (
                        <div className="text-center p-6 bg-primary/10 rounded-lg border-2 border-primary/30 mt-6">
                          <h3 className="text-2xl font-bold mb-3">Quiz Complete!</h3>
                          <div className="inline-block bg-primary/20 rounded-full px-8 py-4 mb-4">
                            <p className="text-4xl font-bold text-primary">
                              {score}/{filteredQuizQuestions.length}
                            </p>
                            <p className="text-sm text-muted-foreground mt-1">
                              {Math.round((score / filteredQuizQuestions.length) * 100)}% Correct
                            </p>
                          </div>
                          <div className="space-y-2">
                            <Button onClick={() => setShowQuiz(false)} className="w-full">
                              Return to Lessons
                            </Button>
                            <Button onClick={startQuiz} variant="outline" className="w-full">
                              Retake Quiz
                            </Button>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-muted-foreground mb-4">
                        No quiz questions available for the selected level.
                      </p>
                      <Button onClick={() => setShowQuiz(false)}>
                        Back to Lessons
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {!selectedTopic && !showQuiz && (
              <Card>
                <CardContent className="text-center py-12">
                  <GraduationCap className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">Select a Grammar Topic</h3>
                  <p className="text-muted-foreground">Choose a topic from the list to start learning Chinese grammar.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}