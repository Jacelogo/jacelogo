export function swearLevelText(level = 'mild'){
  let directive = '';
  switch(level.toLowerCase()){
    case 'mild':
      directive = 'Swearing directive (MILD): Characters can use soft, PG-level expletives (e.g., "darn", "crap", "heck", "jerk"). Normally family-friendly characters are allowed one mild real word per scene for punchline effect. Mark instances with "(MILD-SWEAR: ...)". Ensure tone remains light and accessible.';
      break;
    case 'medium':
      directive = 'Swearing directive (MEDIUM): Integrate moderate, PG-13 level expletives (e.g., "damn", "hell", "ass", "bastard") into character dialogue. This applies to ALL selected characters regardless of original source material. Use swearing to heighten frustration, comedic payoff, or dramatic tension. Mark instances with "(MED-SWEAR: ...)".';
      break;
    case 'strong':
      directive = 'Swearing directive (STRONG/EXPLICIT): FULL ADULT-LEVEL PROFANITY IS REQUIRED (STRONG). All characters must use raw, aggressive, and explicit R-rated language (e.g., "f**k", "motherf**ker", "c**t", "sh*t") where it fits the emotional peak of the scene. Dialogue should feel gritty, unfiltered, and visceral. Do NOT self-censor; let characters vent intense rage, shock, or dark humor through heavy profanity. Mark these instances with "(STRONG-SWEAR: ...)". Prioritize realism in how characters express extreme stress or aggression.';
      break;
    default:
      directive = 'Swearing directive: Use mild euphemisms where appropriate.';
  }
  return directive + '\n';
}