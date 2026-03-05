/* =============================================
   Academia 360 — Proposal Generator Feature
   File: js/proposal.js
   ============================================= */

async function generateProposal() {
  const topic    = document.getElementById('proposal-topic').value.trim();
  const field    = document.getElementById('proposal-field').value;
  const duration = document.getElementById('proposal-duration').value;

  if (!topic || !field || !duration) {
    alert('Please fill in all fields.');
    return;
  }

  document.getElementById('proposal-result').classList.remove('active');
  setLoading('proposal-loading', true);

  try {
    const prompt = `You are an academic research writing expert. Generate a structured research proposal for the following:

Topic: ${topic}
Field: ${field}
Duration: ${duration}

Structure the proposal with these sections:
1. TITLE PAGE INFO
2. ABSTRACT (150 words)
3. BACKGROUND / INTRODUCTION
4. STATEMENT OF THE PROBLEM
5. RESEARCH OBJECTIVES (list 3-4)
6. RESEARCH QUESTIONS (list 3-4)
7. SIGNIFICANCE OF THE STUDY
8. SCOPE AND LIMITATIONS
9. LITERATURE REVIEW (brief overview)
10. RESEARCH METHODOLOGY
    - Research Design
    - Population and Sample
    - Data Collection Methods
    - Data Analysis
11. EXPECTED OUTCOMES
12. TIMELINE / WORK PLAN (based on ${duration})
13. REFERENCES (list 5 suggested academic references)

Write in formal academic language. Be thorough but concise.`;

    const result = await callClaude(prompt);
    showResult('proposal-result', 'proposal-result-text', result);
  } catch (e) {
    showResult('proposal-result', 'proposal-result-text', 'Error: Could not connect to AI. Please check your API key in js/config.js and try again.');
  }

  setLoading('proposal-loading', false);
}
