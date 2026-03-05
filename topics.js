/* =============================================
   Academia 360 — Topic Suggester Feature
   File: js/topics.js
   ============================================= */

async function generateTopics() {
  const field = document.getElementById('topic-field').value;
  const level = document.getElementById('topic-level').value;

  if (!field || !level) {
    alert('Please select both a research field and academic level.');
    return;
  }

  document.getElementById('topic-result').classList.remove('active');
  setLoading('topic-loading', true);

  try {
    const prompt = `You are an academic research advisor. Generate 8 strong, specific, and researchable research topic suggestions for a ${level} student in the field of ${field}.

Format each topic as:
1. [Topic Title]
   • Why it matters: [1-2 sentences]
   • Suggested approach: [brief method hint]

Make topics relevant, feasible, and current. Number them 1-8.`;

    const result = await callClaude(prompt);
    showResult('topic-result', 'topic-result-text', result);
  } catch (e) {
    showResult('topic-result', 'topic-result-text', 'Error: Could not connect to AI. Please check your API key in js/config.js and try again.');
  }

  setLoading('topic-loading', false);
}
