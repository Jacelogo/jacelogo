import { buildModifierData } from './modifiers.js';
import { buildPromptPrefix } from './generator/prompt-builder.js';
import { generateScriptContent } from './generator/script-generator.js';
import { postProcessScript } from './generator/script-processor.js';

export async function generateScriptWithAI(opts) {
  const { 
    title, genre, format, lengthRange, characters, tone, references, plot, modifiers, 
    previousScript, outputEl, outTitleEl, festivity, violence, swear, language, imageUrl, videoUrl 
  } = opts;

  const tryAgainBtn = document.getElementById('tryAgain');

  try {
    // 1. Prepare UI for generation
    if (tryAgainBtn) tryAgainBtn.style.display = 'none';
    outputEl.textContent = 'Generating script... This may take up to 60 seconds for longer scripts.';
    if (outTitleEl) outTitleEl.textContent = title || 'Your Script';

    // 2. Build instructions based on modifiers and genre
    const modData = buildModifierData(modifiers, genre, festivity, violence, swear, format);
    const promptPrefix = buildPromptPrefix({
      modText: modData.modText,
      mashupGenreNote: modData.mashupGenreNote,
      extraInstructions: modData.extraInstructions,
      tone,
      chosenGenre: modData.chosenGenre
    });

    // 3. Assemble character context with pruning if list is too large to prevent context window overflow
    let processedCharacters = characters;
    if (processedCharacters.length > 20) {
        console.warn('Pruning character descriptions due to high count:', processedCharacters.length);
        // If more than 20 characters, we prune descriptions to just the name/ID to save tokens
        // but keep roles if assigned.
        processedCharacters = characters.map((c, idx) => {
            if (idx < 5) return c; // Keep full details for the first 5 (likely protagonists)
            return { ...c, desc: '(Standard character traits)' };
        });
    }

    // Extract episode reference from options if present (handled via references string now, but let's make it explicit if needed)
    
    const charList = processedCharacters.map(c => {
        const localized = (c.localizedNames && c.localizedNames[language.toLowerCase()]) || c.name;
        const rolePart = c.assignedRole ? ` [ROLE: ${c.assignedRole}]` : '';
        return `- ${localized} (${c.id})${rolePart}: ${c.desc}`;
    }).join('\n');

    // 4. Create the final system and user prompts
    const system = `You are a professional screenwriter. Write a creative screenplay in ${language}.
Format the output as a professional script with scene headings (INT./EXT.), character names in CAPS for dialogue, and parentheticals/stage directions.

**MANDATORY SCRIPT STRUCTURE:**
1. **[INTRO SEQUENCE]**: Start the script with a vivid description of the opening title cards, theme music, and show intro visuals.
2. **[MAIN STORY]**: The core narrative following screenplay standards.
3. **[CREDITS ROLL]**: End the script with a comprehensive credits block listing "STARRING" (the selected characters/actors) and "PRODUCTION ROLES".

Use the following characters and respect their established personalities.
Characters:
${charList}`;

    const memoryText = previousScript ? `Previously in this story:\n${previousScript}\n\n` : '';
    const refText = references ? `References/Inspiration: ${references}\n` : '';
    const userPrompt = `Genre: ${genre}\n${refText}Plot: ${plot || 'Develop an original story featuring these characters.'}`;

    // 5. Call the AI generation logic
    const rawContent = await generateScriptContent({
      system,
      promptPrefix,
      memoryText,
      userPrompt,
      lengthRange,
      characters,
      chosenGenre: modData.chosenGenre,
      imageUrl, // Pass the image URL through
      videoUrl  // Pass the video URL through
    });

    // 6. Post-process the text for formatting and ending markers
    const finalScript = postProcessScript(rawContent, {
      lengthRange,
      modifiers
    });

    // 7. Update UI with result
    outputEl.textContent = finalScript;
    return finalScript;

  } catch (err) {
    console.error('generateScriptWithAI error:', err);
    outputEl.textContent = 'An error occurred during generation: ' + err.message;
    if (tryAgainBtn) tryAgainBtn.style.display = 'inline-block';
    throw err;
  }
}