// =============================================
// Academia 360 — api.js
// 🔑 ADD YOUR ANTHROPIC API KEY BELOW
// Get one free at: console.anthropic.com
// =============================================

const API_KEY = 'YOUR_API_KEY_HERE';

async function callClaude(prompt) {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{ role: 'user', content: prompt }]
    })
  });
  const data = await response.json();
  return data.content.map(c => c.text || '').join('');
}

function setLoading(id, on) {
  document.getElementById(id).classList.toggle('active', on);
}
function showResult(areaId, textId, text) {
  document.getElementById(textId).textContent = text;
  document.getElementById(areaId).classList.add('active');
}
function copyResult(id) {
  const text = document.getElementById(id).textContent;
  navigator.clipboard.writeText(text).then(() => alert('Copied!'));
}
