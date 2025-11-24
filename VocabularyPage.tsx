import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, BookOpen } from "lucide-react";
import StrokeOrder from "@/components/StrokeOrder";
import { hskVocabulary, hskLevels } from "@/data/hskVocabulary";

export default function VocabularyPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLevel, setSelectedLevel] = useState("All");

  const filteredVocabulary = hskVocabulary.filter(word => {
    const matchesSearch = 
      word.character.includes(searchTerm) ||
      word.pinyin.toLowerCase().includes(searchTerm.toLowerCase()) ||
      word.meaning.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesLevel = selectedLevel === "All" || word.level === selectedLevel;
    
    return matchesSearch && matchesLevel;
  });


  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">HSK Vocabulary</h1>
          <p className="text-muted-foreground">Study and review Chinese vocabulary from HSK levels 1-4</p>
        </div>

        {/* Search and Filter Controls */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <BookOpen className="w-5 h-5 mr-2" />
              Vocabulary Browser
            </CardTitle>
            <CardDescription>Search and filter vocabulary by HSK level</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search characters, pinyin, or meanings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {hskLevels.map((level) => (
                  <Button
                    key={level}
                    variant={selectedLevel === level ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedLevel(level)}
                    className={selectedLevel === level ? "bg-primary hover:bg-primary-hover" : ""}
                  >
                    {level}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Summary */}
        <div className="mb-6">
          <p className="text-sm text-muted-foreground">
            Showing {filteredVocabulary.length} words
            {selectedLevel !== "All" && ` from ${selectedLevel}`}
            {searchTerm && ` matching "${searchTerm}"`}
          </p>
        </div>

        {/* Vocabulary Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredVocabulary.map((word, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="text-4xl font-bold text-accent mb-2">
                    {word.character}
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {word.level}
                  </Badge>
                </div>
                <div className="flex gap-2 flex-wrap mt-2">
                  <Badge variant="outline" className="text-xs">
                    {word.character.length === 1 ? '单字' : word.character.length + '字词'}
                  </Badge>
                  {word.category && (
                    <Badge variant="secondary" className="text-xs">
                      {word.category}
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                {/* Stroke Order Animation */}
                <div className="flex justify-center flex-wrap gap-2 mb-4 pb-4 border-b border-border">
                  {word.character.split('').map((char, charIndex) => (
                    <StrokeOrder key={`${char}-${charIndex}`} character={char} />
                  ))}
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">拼音 Pinyin</div>
                    <div className="text-lg font-semibold text-primary">
                      {word.pinyin}
                    </div>
                  </div>
                  
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">英语 English</div>
                    <div className="text-sm text-foreground">
                      {word.meaning}
                    </div>
                  </div>
                  
                  <div className="bg-muted/50 p-2 rounded-lg">
                    <div className="text-xs font-semibold text-muted-foreground mb-1">例句 Example</div>
                    <div className="text-xs">
                      {word.example}
                    </div>
                  </div>
                  
                  <div className="bg-accent/5 p-2 rounded-lg border border-accent/20">
                    <div className="text-xs font-semibold text-muted-foreground mb-2">汉字信息</div>
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Strokes:</span>
                        <span className="font-medium">{word.character.length * 8}-{word.character.length * 12}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Type:</span>
                        <span className="font-medium">{word.character.length === 1 ? 'Simple' : 'Compound'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Level:</span>
                        <span className="font-medium">{word.level}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredVocabulary.length === 0 && (
          <div className="text-center py-12">
            <div className="text-muted-foreground">
              <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>No vocabulary found matching your search criteria.</p>
              <p className="text-sm mt-2">Try adjusting your search or filter settings.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}