import { NextResponse } from 'next/server';
import { openai } from '@/lib/openai';
import { SYSTEM_PROMPT } from '@/lib/prompt';

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (typeof text !== 'string' || text.trim().length === 0) {
      return NextResponse.json(
        { error: 'Please enter some text to correct.' },
        { status: 400 }
      );
    }

    if (!openai) {
      return NextResponse.json(
        {
          correctedText:
            text.trim().replace(/\s+/g, ' ') || 'Please configure OPENAI_API_KEY to enable AI corrections.',
        },
        { status: 200 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      temperature: 0.2,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: text },
      ],
    });

    const correctedText = completion.choices[0]?.message?.content?.trim() || text.trim();

    return NextResponse.json({ correctedText });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {
        correctedText:
          'The AI service is temporarily unavailable. Please try again in a moment.',
      },
      { status: 500 }
    );
  }
}
