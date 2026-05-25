// Post-processes the generated script for formatting and length constraints
export function postProcessScript(finalText, { targetMin, targetMax, lengthRange, modifiers }) {
  if(!finalText) return finalText;
  
  // Parse length constraints
  try{
    // Only derive from lengthRange if explicit targets weren't provided
    if (!targetMin || !targetMax) {
      const parts = String(lengthRange).split('-').map(s=>parseInt(s,10)).filter(n=>!isNaN(n));
      if(parts.length===2){ 
        targetMin = targetMin || parts[0]; 
        targetMax = targetMax || parts[1]; 
      }
    }
  }catch(e){}

  // Clean up formatting
  // Remove unwanted HTML formatting tags like <center> and </center>
  finalText = finalText.replace(/<\/?center>/gi, '');

  // NEW DEFENSIVE CLEANUP: Remove trailing junk, code blocks, and repeating end markers
  // 1. Remove specific reported code block issue pattern (THE ```cpp)
  if (finalText.match(/THE\s*```cpp/i)) {
      const junkStart = finalText.match(/THE\s*```cpp/i).index;
      finalText = finalText.slice(0, junkStart).trim();
      console.warn("Post-processor: Removed specific C++ code block pattern.");
  }
  
  // 2. Remove any general trailing code blocks (```)
  const codeBlockMatch = finalText.match(/```[\s\S]*?$/);
  if (codeBlockMatch) {
      const codeBlockStart = codeBlockMatch.index;
      // Cut off everything from the code block start
      finalText = finalText.slice(0, codeBlockStart).trim();
      console.warn("Post-processor: Removed general trailing markdown code block.");
  }

  // 3. Remove repeated final lines (like THE FADE OUT. THE FADE OUT.)
  let lines = finalText.split('\n');
  const checkLines = lines.filter(Boolean);
  
  for (let i = checkLines.length - 1; i >= 0; i--) {
      const line = checkLines[i].trim().toLowerCase();
      const isEndingMarker = line.includes('fade out') || line.includes('the end') || line.includes('cut to black') || line.includes('credits') || line === 'the';
      
      if (isEndingMarker) {
          // Check if we found duplicate/redundant end markers in the last 5 lines
          let foundEarlier = false;
          for(let j = i - 1; j >= Math.max(0, i - 5); j--){
              if (checkLines[j].trim().toLowerCase() === line) {
                  foundEarlier = true;
                  break;
              }
          }
          
          if (foundEarlier || line === 'the') {
              // Found a duplicate/incomplete end sequence, truncate here and stop
              lines = checkLines.slice(0, i);
              finalText = lines.join('\n');
              console.warn("Post-processor: Removed repeated trailing end marker sequence.");
              break;
          }
      }
  }

  const sceneStartMatch = finalText.match(/(^|\n)\s*(INTRO|OPENING|\[INTRO|INT\.|EXT\.|INT\/EXT\.|SCENE|FADE IN:|FADE TO BLACK:)/i);
  if(sceneStartMatch && sceneStartMatch.index !== undefined){
    const startIdx = sceneStartMatch.index + (sceneStartMatch[1] ? sceneStartMatch[1].length : 0);
    finalText = finalText.slice(startIdx).trim();
  }

  // Remove screenplay prefix if present
  finalText = finalText.replace(/^[\uFEFF\s]*screenplay\s*[:\-–]?\s*/i, '');

  // Ensure proper character dialogue formatting
  const lines2 = finalText.split('\n');
  const formattedLines = [];
  for(let i = 0; i < lines2.length; i++){
    let line = lines2[i];
    if(line.trim().match(/^[A-Z][A-Z0-9\s]{2,30}$/) && !line.includes('(') && !line.includes(':')){
      if(i + 1 < lines2.length && lines2[i + 1].trim() === ''){
        formattedLines.push(line);
        formattedLines.push('(speaks)');
        i++;
        continue;
      }
    }
    formattedLines.push(line);
  }
  finalText = formattedLines.join('\n');

  // Check if Cliffhanger is active
  const isCliffhanger = modifiers && modifiers.includes('cliffhanger');
  
  // CRITICAL: If Cliffhanger is NOT active, ensure the output doesn't contain the cliffhanger marker/instruction
  if (!isCliffhanger) {
      finalText = finalText.replace(/\(CLIFFHANGER:[^)]*\) CUT TO BLACK\./gi, '');
      finalText = finalText.replace(/CUT TO BLACK\./gi, 'FADE OUT.');
  }
  
  // Ensure a graceful ending (avoid mid-sentence cutoff before THE END)
  const tail = finalText.trim().split('\n').filter(Boolean).pop() || '';
  const needsClose = !/[\.!?]$/.test(tail);
  
  let endingMarker = '';

  const isCliffhangerActive = modifiers && modifiers.includes('cliffhanger');
  if (isCliffhangerActive) {
    endingMarker = '\n\n(CLIFFHANGER: unresolved peril) CUT TO BLACK.';
  } else {
    endingMarker = (needsClose ? '\n\nFADE OUT.' : '') + '\n\nTHE END.';
  }
  
  // Ensure ending
  if(finalText && !finalText.match(/(?:the end|fin|fade out|fade to black|cut to black|credits roll|credits|production roles)[\.!?]?$/i)){
    finalText = finalText.trim() + endingMarker;
  }

  // NEW: Hard cap to avoid greatly exceeding the selected maximum length,
  // while allowing a small buffer so endings aren't chopped too aggressively.
  if (targetMax && typeof targetMax === 'number') {
    const hardCap = targetMax + 500; // small buffer above the requested max
    if (finalText.length > hardCap) {
      let truncated = finalText.slice(0, hardCap);

      // Prefer to cut at or just after an ending marker if it exists within the cap
      const lower = truncated.toLowerCase();
      let cutIndex = -1;

      // Look for common ending phrases inside the truncated region
      const endPhrases = ['the end', 'fade out', 'fade to black', 'cut to black', 'credits roll', 'credits'];
      for (const phrase of endPhrases) {
        const idx = lower.lastIndexOf(phrase);
        if (idx !== -1) {
          cutIndex = idx + phrase.length;
          break;
        }
      }

      if (cutIndex !== -1) {
        truncated = truncated.slice(0, cutIndex);
      } else {
        // Otherwise, back up to the last full line break to avoid mid-line cut
        const lastNewline = truncated.lastIndexOf('\n');
        if (lastNewline > 0) truncated = truncated.slice(0, lastNewline);
      }

      finalText = truncated.trim();
    }
  }

  // NOTE: We no longer hard-truncate to targetMax here to avoid scripts
  // being cut short; respecting the max is now handled as a soft guideline
  // via the prompt instead of forcibly trimming the text.

  return finalText;
}