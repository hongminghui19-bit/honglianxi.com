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
    const { audioData, targetPinyin, targetChinese } = await req.json();

    if (!audioData || !targetPinyin || !targetChinese) {
      throw new Error('Missing required parameters');
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log("Evaluating pronunciation for:", targetChinese, targetPinyin);

    // Use Lovable AI (Gemini) to directly evaluate pronunciation from audio
    console.log("Calling Lovable AI for direct audio evaluation...");
    const evaluationResponse = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: "system",
            content: `You are a STRICT Chinese pronunciation evaluator. Listen to the audio and evaluate pronunciation accuracy.

EVALUATION PROCESS:
1. Listen carefully to what was said in the audio
2. Compare it to the target: "${targetChinese}" (${targetPinyin})
3. Check if it's the EXACT word/phrase or something else
4. Evaluate tone accuracy (Chinese has 4 tones + neutral)
5. Evaluate clarity and fluency

SCORING RULES (BE STRICT):
0-10: Silence, noise, or gibberish
10-20: English or non-Chinese sounds
20-30: Random Chinese sounds, not target word
30-40: WRONG Chinese word/phrase entirely
40-50: Target word but ALL tones completely wrong
50-60: Target word, 3+ tone errors
60-70: Target word, 2 tone errors or poor clarity
70-78: Target word, 1 tone error
78-85: Good pronunciation, very minor issues
85-92: Very good, nearly native
92-97: Excellent, natural pronunciation
97-100: Perfect, native-level

CRITICAL RULES:
- If they said a DIFFERENT Chinese word/phrase, MAX score is 40
- If audio is unclear/silent, score 0-15
- Each tone error = minus 8-12 points
- Wrong word entirely = automatic low score (20-40)

First transcribe what you heard, then evaluate it.

Return ONLY valid JSON:
{"score": <0-100>, "transcription": "<what they said>", "feedback": "<detailed analysis: what you heard vs target, tone accuracy, specific errors>"}`
          },
          {
            role: "user",
            content: [
              {
                type: "text",
                text: `Listen to this audio and evaluate the Chinese pronunciation.

TARGET: "${targetChinese}" (${targetPinyin})

Analyze:
1. What did they actually say? (transcribe it)
2. Does it match the target word/phrase?
3. Are the tones correct? (specify which tones are wrong)
4. Rate the overall pronunciation quality

Be brutally honest. Most learners should score 40-70. Only truly excellent pronunciation gets 85+.`
              },
              {
                type: "audio_url",
                audio_url: {
                  url: audioData
                }
              }
            ]
          }
        ],
      }),
    });

    if (!evaluationResponse.ok) {
      const errorText = await evaluationResponse.text();
      console.error("Lovable AI error:", evaluationResponse.status, errorText);
      throw new Error(`Lovable AI evaluation failed: ${evaluationResponse.status}`);
    }

    const evaluationData = await evaluationResponse.json();
    console.log("Lovable AI response:", JSON.stringify(evaluationData, null, 2));
    
    const content = evaluationData.choices[0].message.content;
    console.log("Lovable AI content:", content);

    // Parse the JSON response
    let score = 0;
    let transcription = "";
    let feedback = "Failed to evaluate";
    
    try {
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        score = parsed.score ?? 0;
        transcription = parsed.transcription || "";
        feedback = parsed.feedback || "No feedback provided";
        console.log("Successfully parsed:", { score, transcription, feedback });
      } else {
        console.error("No JSON found in response");
        const scoreMatch = content.match(/\b(\d+)(?:%|\/100|\s*out of 100)/i);
        if (scoreMatch) {
          score = parseInt(scoreMatch[1]);
          feedback = content;
        }
      }
    } catch (e) {
      console.error("JSON parse error:", e);
      const scoreMatch = content.match(/\b(\d+)\b/);
      score = scoreMatch ? parseInt(scoreMatch[1]) : 0;
      feedback = content || "Evaluation failed";
    }

    // Add transcription to feedback for transparency
    const finalFeedback = transcription 
      ? `[You said: "${transcription}"]\n\n${feedback}`
      : feedback;
    console.log("Final evaluation result:", { score, transcription, feedback: finalFeedback });

    return new Response(
      JSON.stringify({ 
        score, 
        feedback: finalFeedback,
        transcription 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    );

  } catch (error) {
    console.error("Error in evaluate-pronunciation:", error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : 'Unknown error occurred',
        score: 0,
        feedback: "Failed to evaluate pronunciation. Please try again."
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    );
  }
});
