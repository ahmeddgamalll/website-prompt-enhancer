const testGroqAPI = async () => {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.GROQ_API_KEY || 'YOUR_GROQ_API_KEY_HERE'}`
        },
        body: JSON.stringify({
            model: 'llama-3.3-70b-versatile',
            messages: [{
                role: 'user',
                content: 'Say hello!'
            }],
            max_tokens: 50
        })
    });

    const data = await response.json();
    console.log('Response:', JSON.stringify(data, null, 2));
};

testGroqAPI();
