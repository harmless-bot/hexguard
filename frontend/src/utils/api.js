export const callClaude = async (system, userMessage, maxTokens = 1024) => {
  const key = localStorage.getItem('ai_api_key');
  const provider = localStorage.getItem('ai_api_provider') || 'anthropic';
  
  if (!key) throw new Error("API key not found");

  if (provider === 'anthropic') {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({
        model: "claude-3-5-sonnet-20241022",
        max_tokens: maxTokens,
        messages: [{ role: "user", content: userMessage }],
        system: system
      })
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData?.error?.message || `Anthropic API request failed with status ${res.status}`);
    }

    const data = await res.json();
    return data.content[0].text;
  } 
  
  else if (provider === 'groq') {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${key}`
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        max_tokens: maxTokens,
        messages: [
          { role: "system", content: system },
          { role: "user", content: userMessage }
        ]
      })
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData?.error?.message || `Groq API request failed with status ${res.status}`);
    }

    const data = await res.json();
    return data.choices[0].message.content;
  }
  
  else if (provider === 'gemini') {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${key}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: system }]
        },
        contents: [
          { role: "user", parts: [{ text: userMessage }] }
        ],
        generationConfig: {
          maxOutputTokens: maxTokens,
        }
      })
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData?.error?.message || `Gemini API request failed with status ${res.status}`);
    }

    const data = await res.json();
    return data.candidates[0].content.parts[0].text;
  }

  else if (provider === 'together') {
    const res = await fetch("https://api.together.xyz/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${key}`
      },
      body: JSON.stringify({
        model: "meta-llama/Llama-3-70b-chat-hf",
        max_tokens: maxTokens,
        messages: [
          { role: "system", content: system },
          { role: "user", content: userMessage }
        ]
      })
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData?.error?.message || `Together AI API request failed with status ${res.status}`);
    }

    const data = await res.json();
    return data.choices[0].message.content;
  }

  throw new Error("Unknown AI Provider selected");
};
