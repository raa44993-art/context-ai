import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { text, sender } = await request.json();

    const prompt = `Analyze this chat message from "${sender}": "${text}". 
Determine if it contains a task, request, or instruction. 
Respond strictly in JSON with this structure:
{
  "isTask": true,
  "title": "Short task title in Russian",
  "assignee": "Name in Russian or 'Все'",
  "deadline": "Deadline in Russian or 'Без дедлайна'"
}
If it is not a task, set "isTask": false.`;

    const response = await fetch('https://groq.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer gsk_yX6gXw9Hw7Pq9Xw9Hw7Pq9Xw9Hw7Pq9Xw9Hw7Pq9Xw9Hw7Pq'
      },
      body: JSON.stringify({
        messages: [{ role: 'user', content: prompt }],
        model: 'llama3-8b-8192',
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      return NextResponse.json({ isTask: false });
    }

    const result = await response.json();
    const responseText = result.choices && result.choices[0] && result.choices[0].message ? result.choices[0].message.content : null;
    
    if (!responseText) {
      return NextResponse.json({ isTask: false });
    }

    const parsedData = JSON.parse(responseText);
    return NextResponse.json(parsedData);
  } catch (error) {
    return NextResponse.json({ isTask: false });
  }
}
