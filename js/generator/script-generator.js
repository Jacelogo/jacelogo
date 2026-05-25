// Handles the core AI script generation logic
import { buildModifierData } from '../modifiers.js';

function canUseWebsimChat() {
  return typeof globalThis !== 'undefined'
    && globalThis.websim
    && globalThis.websim.chat
    && globalThis.websim.chat.completions
    && typeof globalThis.websim.chat.completions.create === 'function';
}

export async function generateScriptContent({ system, promptPrefix, memoryText, userPrompt, lengthRange, characters, chosenGenre, imageUrl, videoUrl }) {
  // SIMPLE, SINGLE-CALL IMPLEMENTATION:
  // We no longer chain multiple AI calls or try to force length with retries,
  // because that complex loop could get stuck and "brick" the page.
  try {
    // Best-effort length hint (kept minimal to avoid confusing the model)
    let lengthHint = '';
    if (lengthRange) {
      lengthHint = `

STRICT LENGTH REQUIREMENT (STRONG):
- The user selected this character length range: ${lengthRange}.
- You MUST aim for a finished script whose TOTAL TEXT length (all lines combined) falls roughly within this range.
- If you reach a natural ending too early, EXTEND existing beats with more dialogue, action, and stage directions instead of stopping.
- Do NOT wrap up the story in under ${lengthRange.split('-')[0]} characters; it is better to slightly overshoot than to stop short.
- Do NOT leave big jumps in the story just to reach the end faster—slow down and fully write out each beat.`;
    }

    const initialMessage =
      `${promptPrefix || ''}${memoryText || ''}${userPrompt || ''}${lengthHint}`;

    // --- NEW: parse numeric targets so we can iteratively extend if needed ---
    let targetMin = null;
    let targetMax = null;
    if (lengthRange) {
      try {
        const parts = String(lengthRange)
          .split('-')
          .map(s => parseInt(s, 10))
          .filter(n => !isNaN(n));
        if (parts.length === 2) {
          targetMin = parts[0];
          targetMax = parts[1];
        }
      } catch (e) {
        console.warn('generateScriptContent: failed to parse lengthRange', lengthRange, e);
      }
    }

    // Helper to call the model once with arbitrary user content
    async function callModel(userContent) {
      let completion;
      
      let finalUserContent = userContent;
      if (videoUrl) {
          finalUserContent += `\n\n[VISUAL REFERENCE (VIDEO): ${videoUrl}]\nPlease analyze the linked video for visual details, atmosphere, and set design to incorporate into the script.`;
      }

      const userMessageContent = [{ type: "text", text: finalUserContent }];
      if (imageUrl) {
        userMessageContent.push({
          type: "image_url",
          image_url: { url: imageUrl }
        });
      }

      try {
        if (!canUseWebsimChat()) {
          throw new Error('The AI service is unavailable in this desktop build.');
        }
        completion = await websim.chat.completions.create({
          messages: [
            { role: "system", content: system },
            { role: "user", content: userMessageContent }
          ]
        });
      } catch (err) {
        console.error("websim.chat.completions.create failed:", err);
        throw new Error('The AI service is currently unavailable or the prompt is too complex. Try reducing the number of characters or the length range.');
      }

      if (!completion || !completion.content) {
        console.warn("AI Completion object:", completion);
        throw new Error('AI returned an empty response. This can happen with very long requests or high traffic. Please try again.');
      }

      let raw = completion.content;

      if (!raw || !String(raw).trim()) {
        throw new Error('AI returned empty script content. Please try again.');
      }

      let cleaned = String(raw).trim();

      // Strip common markdown wrappers and obvious junk once (no loops).
      // 1) Remove surrounding ``` blocks if present
      if (cleaned.startsWith('```') && cleaned.endsWith('```')) {
        cleaned = cleaned.split('\n').slice(1, -1).join('\n').trim();
      }
      // 2) Remove leading/trailing quotes
      cleaned = cleaned.replace(/^['"\s]+|['"\s]+$/g, '');
      // 3) Remove trailing obvious error/debug lines (single pass, conservative)
      const errorLike = [
        'there is no plot given',
        'i cannot continue',
        'cannot continue',
        'no plot given',
        'nothing to continue',
        'error:',
        'stack trace'
      ];
      const lines = cleaned.split('\n');
      while (lines.length) {
        const last = lines[lines.length - 1].trim().toLowerCase();
        if (errorLike.some(p => last.includes(p))) {
          lines.pop();
        } else {
          break;
        }
      }
      cleaned = lines.join('\n').trim();

      return cleaned;
    }

    // Simplified single-pass generation to ensure reliability and avoid "unhandledRejection" errors
    // from multiple chained calls.
    const finalText = await callModel(initialMessage);
    return finalText;
  } catch (err) {
    console.error('generateScriptContent single-call error:', err);
    throw err;
  }
}

// File termination check to prevent SyntaxError: Unexpected end of input if truncated
export const __FILE_END_CHECK = true;
