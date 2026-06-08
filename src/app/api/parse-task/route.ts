import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { text, sender } = await request.json();
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ error: 'Missing API key' }, { status: 500 });
    }

    const prompt = `Analyze this chat message from "${sender}": "${text}". 
Determine if it contains a task or instruction. 
Respond strictly in JSON with this structure:
{
  "isTask": true or false,
  "title": "Short task title in Russian",
  "assignee": "Name in Russian or 'Все'",
  "deadline": "Deadline in Russian or 'Без дедлайна'"
}`;

    const url = `https://googleapis.com{apiKey}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json'
        }
      })
    });

    if (!response.ok) {
      return NextResponse.json({ error: 'Gemini API error' }, { status: 500 });
    }

    const result = await response.json();
    const responseText = result.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!responseText) {
      return NextResponse.json({ isTask: false });
    }

    const parsedData = JSON.parse(responseText);
    return NextResponse.json(parsedData);
  } catch (error) {
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
