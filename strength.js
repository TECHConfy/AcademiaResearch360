/* =============================================
   Academia 360 — Strength Checker Feature
   File: js/strength.js
   ============================================= */

async function analyzeStrength() {
  const topic = document.getElementById('strength-topic').value.trim();

  if (!topic) {
    alert('Please enter a research topic to analyze.');
    return;
  }

  document.getElementById('strength-result').classList.remove('active');
  document.getElementById('strength-meter').classList.remove('active');
  document.getElementById('strength-fill').style.width = '0';
  setLoading('strength-loading', true);

  try {
    const prompt = `You are an expert academic research evaluator. Analyze the strength of this research topic: "${topic}"

Provide:
1. OVERALL SCORE: Give a score out of 100 (write it exactly as "Score: XX/100")
2. RATING: One of (Excellent / Good / Moderate / Weak)
3. Evaluate these 5 dimensions with a score out of 20 each:
   - Clarity & Specificity (XX/20)
   - Research Gap / Novelty (XX/20)
   - Feasibility (XX/20)
   - Academic Relevance (XX/20)
   - Methodology Potential (XX/20)
4. STRENGTHS: 2-3 bullet points
5. AREAS FOR IMPROVEMENT: 2-3 bullet points
6. REFINED TOPIC SUGGESTION: One improved version of the topic

Keep the analysis practical and constructive.`;

    const result = await callClaude(prompt);

    // Extract score from AI response
    const scoreMatch = result.match(/Score:\s*(\d+)\/100/i);
    const score = scoreMatch ? parseInt(scoreMatch[1]) : 65;

    const ratingMatch = result.match(/RATING:\s*(Excellent|Good|Moderate|Weak)/i);
    const rating = ratingMatch ? ratingMatch[1] : 'Good';

    // Show strength meter
    document.getElementById('strength-meter').classList.add('active');
    document.getElementById('strength-score-label').textContent = `${score}/100`;
    setTimeout(() => {
      document.getElementById('strength-fill').style.width = score + '%';
    }, 50);

    // Color the badge based on rating
    const badge = document.getElementById('strength-badge');
    const colors = { Excellent: '#2e7d4f', Good: '#d4a017', Moderate: '#e8640a', Weak: '#c0392b' };
    badge.textContent = rating;
    badge.style.background = colors[rating] || '#888';
    badge.style.color = '#fff';
    badge.style.padding = '4px 14px';
    badge.style.borderRadius = '20px';

    showResult('strength-result', 'strength-result-text', result);
  } catch (e) {
    showResult('strength-result', 'strength-result-text', 'Error: Could not connect to AI. Please check your API key in js/config.js and try again.');
  }

  setLoading('strength-loading', false);
}
