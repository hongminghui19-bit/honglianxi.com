import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { prompt, userSentence, hskLevel, hskVocabulary, hskGrammar } = await req.json();
    
    if (!userSentence) {
      return new Response(
        JSON.stringify({ error: "Missing user sentence" }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const taskPrompt = prompt || "Form a grammatically correct Chinese sentence";
    
    // Build HSK context
    let hskContext = "";
    if (hskLevel) {
      hskContext += `\nStudent's ${hskLevel} level context:`;
      
      if (hskVocabulary && hskVocabulary.length > 0) {
        hskContext += `\n\nRelevant ${hskLevel} vocabulary:`;
        hskVocabulary.forEach((word: any) => {
          hskContext += `\n- ${word.character} (${word.pinyin}) - ${word.meaning}`;
        });
      }
      
      if (hskGrammar && hskGrammar.length > 0) {
        hskContext += `\n\nRelevant ${hskLevel} grammar patterns:`;
        hskGrammar.forEach((topic: any) => {
          hskContext += `\n- ${topic.title}: ${topic.pattern}`;
          if (topic.example) hskContext += ` (Example: ${topic.example})`;
        });
      }
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: `You are an expert Chinese language teacher specializing in sentence formation and grammar.

Your role is to evaluate Chinese sentences and provide constructive feedback based on the student's HSK level.

IMPORTANT - Style vs Correctness:
- Accept BOTH formal and informal Chinese writing styles
- Informal/casual expressions are ACCEPTABLE if grammatically correct
- Internet slang and colloquialisms are fine when used properly
- Be LENIENT with formality, STRICT with grammatical accuracy
- Evaluate: grammar correctness, word usage, natural expression
- Do NOT penalize for: casual tone, informal particles, modern slang

For each sentence:
1. Determine if it's grammatically correct and natural (formal OR informal is fine)
2. Consider vocabulary and grammar appropriate for their level
3. Note the style (formal/informal) in your feedback
4. If grammar/usage is wrong, provide correction
5. If just stylistic preference, praise the natural expression
6. Explain grammar rules, word order, or usage patterns
7. Include pinyin where helpful for learning
8. Be encouraging and recognize natural informal expression
9. Reference HSK vocabulary and grammar patterns when relevant

Respond in JSON format:
{
  "isCorrect": boolean,
  "feedback": "Brief assessment noting style (formal/informal/casual) and correctness",
  "correction": "Corrected version (only if grammatically wrong, include pinyin)",
  "explanation": "Detailed explanation. Praise informal usage if correct; explain errors if present."
}`
          },
          {
            role: "user",
            content: `Task: ${taskPrompt}\n\nStudent's sentence: ${userSentence}${hskContext}\n\nPlease evaluate this sentence considering the student's HSK level and provide feedback in the JSON format specified.`
          }
        ]
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Credits exhausted. Please add credits to continue." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "AI evaluation failed" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = await response.json();
    const reply = data.choices[0].message.content;

    // Extract JSON from markdown code blocks if present
    let evaluationText = reply;
    const jsonMatch = reply.match(/```json\n([\s\S]*?)\n```/) || reply.match(/```\n([\s\S]*?)\n```/);
    if (jsonMatch) {
      evaluationText = jsonMatch[1];
    }

    const evaluation = JSON.parse(evaluationText);

    return new Response(
      JSON.stringify({ evaluation }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in evaluate-sentence function:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
