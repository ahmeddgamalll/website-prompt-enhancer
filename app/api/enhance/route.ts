import { NextResponse } from 'next/server';

export async function POST(request: Request) {
    try {
        const { idea } = await request.json();

        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${process.env.GROQ_API_KEY}`
            },
            body: JSON.stringify({
                model: 'llama-3.3-70b-versatile',
                messages: [{
                    role: 'user',
                    content: `You are a website building expert. Take this rough website idea and transform it into a clear, detailed, actionable prompt that can be used to build a professional website.

The original idea: "${idea}"

Improve it by:
1. Clarifying the purpose and goal
2. Identifying the target audience
3. Suggesting key features and sections
4. Recommending a design style/vibe
5. Making it specific and actionable

Format your response as a clear, structured prompt that someone could immediately use to build the website. Keep it concise but comprehensive (3-5 sentences max).`
                }],
                max_tokens: 500
            })
        });

        const data = await response.json();

        // Log the response for debugging
        console.log('Groq API Response:', JSON.stringify(data, null, 2));

        // Check if the response has an error
        if (data.error) {
            console.error('Groq API Error:', data.error);
            return NextResponse.json({ error: data.error.message || 'Failed to enhance prompt' }, { status: 500 });
        }

        // Check if choices array exists and has content
        if (!data.choices || !data.choices[0] || !data.choices[0].message) {
            console.error('Unexpected response format:', data);
            return NextResponse.json({ error: 'Unexpected response format from API' }, { status: 500 });
        }

        const enhanced = data.choices[0].message.content;

        return NextResponse.json({ enhanced });
    } catch (error) {
        console.error('Error:', error);
        return NextResponse.json({ error: 'Failed to enhance prompt' }, { status: 500 });
    }
}
