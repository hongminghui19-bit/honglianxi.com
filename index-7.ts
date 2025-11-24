import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { text, translationType } = await req.json();

    if (!text || !translationType) {
      throw new Error("Missing required parameters");
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const prompts: Record<string, string> = {
      "zh-to-en": `Translate the following Simplified Chinese text to English. Provide only the translation without any additional explanation:\n\n${text}`,
      "zh-to-tc": `Convert the following Simplified Chinese text to Traditional Chinese characters. Provide only the converted text without any additional explanation:\n\n${text}`,
      "en-to-zh": `Translate the following English text to Simplified Chinese. Provide only the translation without any additional explanation:\n\n${text}`,
      "en-to-tc": `Translate the following English text to Traditional Chinese. Provide only the translation without any additional explanation:\n\n${text}`,
      "tc-to-zh": `Convert the following Traditional Chinese text to Simplified Chinese characters. Provide only the converted text without any additional explanation:\n\n${text}`,
      "tc-to-en": `Translate the following Traditional Chinese text to English. Provide only the translation without any additional explanation:\n\n${text}`,
      "yue-to-zh": `Translate the following Cantonese text to Simplified Chinese (Mandarin). Provide only the translation without any additional explanation:\n\n${text}`,
      "yue-to-en": `Translate the following Cantonese text to English. Provide only the translation without any additional explanation:\n\n${text}`,
      "zh-to-yue": `Translate the following Simplified Chinese (Mandarin) text to Cantonese. Provide only the translation without any additional explanation:\n\n${text}`,
      "en-to-yue": `Translate the following English text to Cantonese. Provide only the translation without any additional explanation:\n\n${text}`
    };

    const prompt = prompts[translationType] || prompts["zh-to-en"];

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Lovable AI API error:", errorText);
      throw new Error(`Lovable AI API error: ${response.status}`);
    }

    const data = await response.json();
    const translation = data.choices[0]?.message?.content;

    if (!translation) {
      throw new Error("No translation received from AI");
    }

    return new Response(
      JSON.stringify({ translation }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  } catch (error) {
    console.error("Translation error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});
