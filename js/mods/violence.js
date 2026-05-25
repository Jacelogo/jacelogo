export function violenceText(level = 'light'){
  let directive = '';
  switch(level.toLowerCase()){
    case 'light':
      directive = 'Violence directive (LIGHT): Include minor physical conflicts, cartoonish injuries, and implied violence. Avoid explicit blood, gore, or lasting trauma. Use parentheticals for impact sounds (CRUNCH, THWACK).';
      break;
    case 'mild':
      directive = 'Violence directive (MILD): Include moderately intense, staged violence. Show visible, non-fatal injuries, moderate blood splatter (BLOOD), high-impact choreography, and focus on physical struggle. Avoid explicit dismemberment or excessive gore.';
      break;
    case 'strong':
      directive = 'Violence directive (STRONG/GORE): Integrate highly intense and detailed violence. Describe gore, dismemberment, and explicit injuries (GORE, MUTILATION). Prioritize shocking, graphic imagery and sustained combat choreography. Emphasize realism in physical consequence and trauma.';
      break;
    default:
      directive = 'Violence directive: Include light physical conflicts and minor injuries.';
  }
  return directive + '\n';
}

