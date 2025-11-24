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
    const { imageData, character, pinyin } = await req.json();
    
    if (!imageData || !character) {
      return new Response(
        JSON.stringify({ error: "Missing imageData or character" }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    console.log("Evaluating handwriting for:", character, pinyin);

    // Call Lovable AI Gateway with vision capabilities
    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        temperature: 0.3,
        messages: [
          {
            role: "system",
            content: `You are an EXPERT Chinese calligraphy teacher and evaluator. Analyze handwriting images with extreme precision.

YOUR TASK:
1. CAREFULLY examine the image pixel by pixel
2. Identify what character was written
3. Compare it stroke-by-stroke to the correct character: "${character}"
4. Evaluate stroke order, structure, proportions, and balance

SCORING CRITERIA (BE STRICT):
Structure & Accuracy (40%):
- Are all strokes present and in correct positions?
- Is the overall shape correct?
- Are stroke types correct (horizontal, vertical, dot, etc.)?

Proportions (30%):
- Are stroke lengths relative to each other correct?
- Is the character balanced and centered?
- Are component sizes proportional?

Stroke Quality (30%):
- Are strokes smooth and confident?
- Are stroke directions correct?
- Are stroke endings proper (hooks, tails, etc.)?

SCORING SCALE (BE HARSH):
0-15: Blank, scribbles, or completely unrelated shapes
15-30: Random marks that aren't Chinese characters
30-40: Wrong character entirely
40-50: Vaguely resembles target, but structure completely wrong
50-60: Recognizable as target but 3+ major errors (missing/wrong strokes)
60-70: Correct character but 2 major errors or poor proportions
70-78: Correct with 1 major error or several minor issues
78-85: Good execution with minor flaws (slight proportion issues)
85-92: Very good, well-formed with only tiny imperfections
92-97: Excellent, beautiful calligraphy
97-100: Perfect, masterful execution

CRITICAL RULES:
- Different character = automatic score below 40
- Missing strokes = minus 10-15 points each
- Wrong stroke order/type = minus 5-10 points each
- Poor proportions = minus 10-20 points
- Most learners score 45-70, not 80+

Return ONLY valid JSON (no markdown):
{"score": <0-100>, "character_identified": "<what you see>", "feedback": "<detailed stroke-by-stroke analysis>"}`
          },
          {
            role: "user",
            content: [
              {
                type: "text",
                text: `ANALYZE this handwriting image in DETAIL.

TARGET CHARACTER: "${character}" (${pinyin})

EXAMINE CAREFULLY:
1. What character is actually drawn? (is it "${character}" or something else?)
2. Count the strokes - are they all present?
3. Check each stroke type - horizontal (一), vertical (丨), left-falling (丿), right-falling (丶), dot (、), hook (亅), etc.
4. Verify stroke positions - are they in the right places relative to each other?
5. Check proportions - are stroke lengths and spacings correct?
6. Evaluate stroke quality - are they smooth, confident, proper direction?

Compare to the standard form of "${character}" stroke by stroke.

Be brutally honest. Point out SPECIFIC errors. Don't give high scores unless it's genuinely excellent.

Return ONLY this JSON:
{"score": <actual_score>, "character_identified": "<what character you see>", "feedback": "<specific errors: which strokes are wrong, proportion issues, etc.>"}`
              },
              {
                type: "image_url",
                image_url: {
                  url: imageData
                }
              }
            ]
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
    console.log("Raw AI response:", JSON.stringify(data, null, 2));
    
    const evaluation = data.choices[0].message.content;
    console.log("AI evaluation content:", evaluation);

    // Parse JSON from AI response
    let score = 0;
    let feedback = "Failed to evaluate";
    
    try {
      const jsonMatch = evaluation.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        score = parsed.score ?? 0;
        feedback = parsed.feedback || "No feedback provided";
        console.log("Successfully parsed:", { score, feedback });
      } else {
        console.error("No JSON found in response");
        // Fallback: extract score from text
        const scoreMatch = evaluation.match(/\b(\d+)(?:%|\/100|\s*out of 100)/i);
        if (scoreMatch) {
          score = parseInt(scoreMatch[1]);
          feedback = evaluation;
        }
      }
    } catch (e) {
      console.error("JSON parse error:", e);
      const scoreMatch = evaluation.match(/\b(\d+)\b/);
      score = scoreMatch ? parseInt(scoreMatch[1]) : 0;
      feedback = evaluation || "Evaluation failed";
    }

    console.log("Final result:", { score, feedback });

    return new Response(
      JSON.stringify({ score, feedback }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error in evaluate-handwriting function:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
