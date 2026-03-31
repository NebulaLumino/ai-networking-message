import OpenAI from "openai";

export async function POST(req: Request) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const { input, options } = await req.json();

  const response = await openai.chat.completions.create({
    model: "deepseek-chat",
    messages: [
      {
        role: "system",
        content: `You are an expert networking strategist and professional communications specialist. You help users craft personalized, authentic-feeling networking messages that create genuine connection and mutual value. Draw from social capital theory, elevator pitch frameworks, and research on relational messaging. Be specific, warm, and action-oriented. Format output with clear markdown headers and labeled message blocks.`,
      },
      {
        role: "user",
        content: `Generate personalized networking messages based on the following situation:

${input}

Please generate a complete networking message package including:

# Networking Message Generator

## 1. Icebreaker Introduction (Short — 2-3 sentences)
A casual, warm first message to open the conversation.

## 2. Value-Focused Message (Medium — paragraph length)
A more substantive message that establishes what you bring to the table.

## 3. Request Message (Specific ask)
A clear, respectful request for what you want (advice, referral, introduction, etc.).

## 4. Follow-Up Message
If they do not respond within a week, a gentle and low-pressure follow-up.

## 5. LinkedIn Connection Note
A different, more brief version optimized for LinkedIn connection requests.

## 6. Email Subject Line Options
5-7 compelling subject lines for the email version of your message.

## 7. Key Principles Used
Brief explanation of why these messages are crafted this way.`,
      },
    ],
    temperature: 0.7,
    max_tokens: 2000,
  });

  return Response.json({ output: response.choices[0].message.content });
}
