const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error('GEMINI_API_KEY is missing. Add it to repository secrets.');
}

const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash light:generateContent?key=${encodeURIComponent(apiKey)}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [{ text: 'Write a short status update confirming that the AI Auto Hub workflow is running.' }]
      }]
    })
  }
);

if (!response.ok) {
  throw new Error(`Gemini API request failed (${response.status}): ${await response.text()}`);
}

const data = await response.json();
const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

if (!text) {
  throw new Error('Gemini returned no generated text.');
}

console.log(text);
