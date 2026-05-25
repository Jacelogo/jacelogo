// Builds the prompt prefix with modifiers and tone instructions
export function buildPromptPrefix({ modText, mashupGenreNote, extraInstructions, tone, chosenGenre }) {
  let toneInstructions = '';
  if(tone && tone.length){
    const t = tone.toLowerCase();
    toneInstructions += `Tone/Notes: ${tone.trim()}\n`;
    if(t.includes('darker') || t.includes('grim') || t.includes('bleak')) toneInstructions += 'Tone directive: Make stakes darker, emphasize suspense, terse dialogue, and moral ambiguity; favor atmosphere and slower, weighty beats.\n';
    if(t.includes('silly') || t.includes('goofy') || t.includes('absurd')) toneInstructions += 'Tone directive: Prioritize playful, silly beats, fast-paced jokes, and irreverent physical comedy; keep stakes low and jokey.\n';
    if(t.includes('family') || t.includes('family-friendly') || t.includes('kids')) toneInstructions += 'Tone directive: Keep language and actions family-friendly, emphasize warmth, simple moral lessons, and clear comedic payoffs suitable for younger audiences.\n';
    if(t.includes('dark humor') || t.includes('gallows')) toneInstructions += 'Tone directive: Allow dark humor that punctures sentimentality—use irony and bleak punchlines while avoiding hateful or targeted abuse.\n';
    if(t.includes('romantic') || t.includes('heart') || t.includes('romance')) toneInstructions += 'Tone directive: Emphasize emotional beats, romantic tension, and intimate staging; include quiet reflective moments and sensory imagery.\n';
    if(t.includes('tense') || t.includes('thriller') || t.includes('suspense')) toneInstructions += 'Tone directive: Tighten pacing, use short sentences in dialogue, frequent cuts, and cliffhanger scene endings to heighten tension.\n';
  }

  const strictTonePrefix = toneInstructions ? ('STRICT TONE INSTRUCTIONS (MUST FOLLOW):\n' + toneInstructions + '\n') : '';
  const finalPrefix = strictTonePrefix;

  return finalPrefix + modText + (mashupGenreNote ? (mashupGenreNote) : '') + (extraInstructions ? (extraInstructions) : '');
}