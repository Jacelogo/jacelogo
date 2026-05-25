// aggregator: collect per-mod files and assemble final buildModifierData
import { lowBudgetText } from './low_budget.js';
import { darkHumorText } from './dark_humor.js';
import { slapstickText } from './slapstick.js';
import { memesText } from './memes.js';
import { fourthWallText } from './fourth_wall.js';
import { absurdistText } from './absurdist.js';
import { musicalText } from './musical.js';
import { muteText } from './mute.js';
import { wholesomeText } from './wholesome.js';
import { parodyText } from './parody.js';
import { charBreakText } from './char_break.js';
import { genreMashupText } from './genre_mashup.js';
import { actionText } from './action.js';
import { horrorText } from './horror.js';
import { comedyText } from './comedy.js';
import { scifiText } from './scifi.js';
import { crimeMysteryText } from './crime_mystery.js';
import { thrillerText } from './thriller.js';
import { fantasyText } from './fantasy.js';
import { adventureText } from './adventure.js';
import { romanceText } from './romance.js';
import { educationalText } from './educational.js';
import { dramaText } from './drama.js';
import { biopicText } from './biopic.js';
import { sportsText } from './sports.js';
import { martialArtsText } from './martial_arts.js';
import { documentaryText } from './documental.js';
import { oneLocationText } from './one_location.js';
import { sceneScrambleText } from './scene_scramble.js';
import { bittersweetText } from './bittersweet.js';
import { reversePerspectiveText } from './reverse_perspective.js';
import { narrativeGlitchText } from './narrative_glitch.js';
import { badEndingText } from './bad_ending.js';
import { goodEndingText } from './good_ending.js';
import { nonsenseText } from './nonsense.js';
import { liveStudioText } from './live_studio.js';
import { retroCommercialsText } from './retro_commercials.js';
import { genreSabotageText } from './genre_sabotage.js';
import { backgroundOddityText } from './background_oddity.js';
import { festivityText } from './festivity.js';
import { tPoseText } from './t_pose.js';
import { npcRebellionText } from './npc_rebellion.js';
import { overdubChaosText } from './overdub_chaos.js';
import { unscriptedText } from './unscripted.js';
import { emotionSwapText } from './emotion_swap.js';
import { audienceInvasionText } from './audience_invasion.js';
import { creditsRollText } from './credits_roll.js';
import { cliffhangerText } from './cliffhanger.js';
import { getCustomMods } from '../custom_mods.js';
import { violenceText } from './violence.js';
import { sliceOfLifeText } from './slice_of_life.js';
import { pokemonHumanSpeechText } from './pokemon_human_speech.js';
import { noSwearingText } from './no_swearing.js';
import { swearLevelText } from './swear_level.js';
import { genrePuristSaboteurText } from './genre_purist_saboteur.js';
import { audienceVotingText } from './audience_voting.js';
import { scriptTranslationChaosText } from './script_translation_chaos.js';
import { invertedTropesText } from './inverted_tropes.js';
import { characterMergeText } from './character_merge.js';
import { characterMerge2Text } from './character_merge_2.js';
import { themeSongTakeoverText } from './theme_song_takeover.js';
import { brokenKaraokeText } from './broken_karaoke.js';
import { chibiTinyTalesText } from './chibi_tiny_tales.js';
import { cutawayText } from './cutaway.js';
import { finalDestinationText } from './final_destination.js';
import { milosLawText } from './milos_law.js';
import { cultText } from './cult.js';
import { subplotText } from './subplot.js';
import { dreamModifierText } from './dream.js';
import { darkFutureText } from './dark_future.js';
import { animeText } from './anime.js';
import { akumatizedText } from './akumatized.js';
import { foundFootageText } from './found_footage.js';
import { bodySwapText } from './body_swap.js';
import { cringeComedyText } from './cringe_comedy.js';
import { noirText } from './noir.js';
import { westernText } from './western.js';
import { slowMoText } from './slow_mo.js';
import { timeTravelChaosText } from './time_travel_chaos.js';
import { transformationText } from './transformation.js';
import { sailorMoonTransformationText } from './sailor_moon_transformation.js';
import { cyberpunkText } from './cyberpunk.js';
import { steampunkText } from './steampunk.js';
import { pirateCodeText } from './pirate_code.js';
import { gothicHorrorText } from './gothic_horror.js';
import { nanobotTreatmentText } from './nanobot_treatment.js';
import { confessionalsText } from './confessionals.js';
import { rpgMechanicsText } from './rpg_mechanics.js';
import { mandatoryRhymingText } from './mandatory_rhyming.js';
import { stopMotionText } from './stop_motion.js';
import { studyLectureText } from './study_lecture.js';
import { piousLiteralismText } from './pious_literalism.js';
import { lostEpisodeText, cursedMediaText, realityDistortionText, hyperRealismText, identityCorruptionText, spinpastaWikiText } from './spinpasta.js';
import { fourKidsDubText, teletoonDubText, wildbrainDubText, dicDubText } from './dubs.js';

export function buildModifierData(modifiers = [], chosenGenre = '', festivityOpt = '', violenceOpt = 'light', swearOpt = 'mild', format = 'episode') {
  const modText = (modifiers && modifiers.length) ? ('Modifiers: ' + modifiers.join(', ') + '\\n') : '';
  let extraInstructions = '';
  let mashupGenreNote = '';

  // 1. Accumulate instruction fragments from built-in modules
  if (modifiers.includes('cutaway')) extraInstructions += cutawayText();
  if (modifiers.includes('final_destination')) extraInstructions += finalDestinationText();
  if (modifiers.includes('milos_law')) extraInstructions += milosLawText();
  if (modifiers.includes('cult')) extraInstructions += cultText();
  if (modifiers.includes('dream_modifier')) extraInstructions += dreamModifierText();
  if (modifiers.includes('anime')) extraInstructions += animeText();
  if (modifiers.includes('dark_future')) extraInstructions += darkFutureText();
  if (modifiers.includes('akumatized')) extraInstructions += akumatizedText();
  if (modifiers.includes('found_footage')) extraInstructions += foundFootageText();
  if (modifiers.includes('body_swap')) extraInstructions += bodySwapText();
  if (modifiers.includes('cringe_comedy')) extraInstructions += cringeComedyText();
  if (modifiers.includes('noir')) extraInstructions += noirText();
  if (modifiers.includes('western')) extraInstructions += westernText();
  if (modifiers.includes('slow_mo')) extraInstructions += slowMoText();
  if (modifiers.includes('time_travel_chaos')) extraInstructions += timeTravelChaosText();
  if (modifiers.includes('transformation')) extraInstructions += transformationText();
  if (modifiers.includes('sailor_moon_transformation')) extraInstructions += sailorMoonTransformationText();
  if (modifiers.includes('cyberpunk')) extraInstructions += cyberpunkText();
  if (modifiers.includes('steampunk')) extraInstructions += steampunkText();
  if (modifiers.includes('pirate_code')) extraInstructions += pirateCodeText();
  if (modifiers.includes('gothic_horror')) extraInstructions += gothicHorrorText();
  if (modifiers.includes('nanobot_treatment')) extraInstructions += nanobotTreatmentText();
  if (modifiers.includes('confessionals')) extraInstructions += confessionalsText();
  if (modifiers.includes('rpg_mechanics')) extraInstructions += rpgMechanicsText();
  if (modifiers.includes('mandatory_rhyming')) extraInstructions += mandatoryRhymingText();
  if (modifiers.includes('character_merge_2')) extraInstructions += characterMerge2Text();
  if (modifiers.includes('character_merge')) extraInstructions += characterMergeText();
  if (modifiers.includes('no_swearing')) extraInstructions += noSwearingText();
  if (modifiers.includes('swear_level')) extraInstructions += swearLevelText(swearOpt);
  if (modifiers.includes('genre_sabotage')) extraInstructions += genreSabotageText();
  if (modifiers.includes('genre_purist_saboteur')) extraInstructions += genrePuristSaboteurText();
  if (modifiers.includes('low_budget')) extraInstructions += lowBudgetText();
  if (modifiers.includes('pokemon_human_speech')) extraInstructions += pokemonHumanSpeechText();
  if (modifiers.includes('live_studio')) extraInstructions += liveStudioText();
  if (modifiers.includes('dark_humor')) extraInstructions += darkHumorText();
  if (modifiers.includes('martial_arts')) extraInstructions += martialArtsText();
  if (modifiers.includes('one_location')) extraInstructions += oneLocationText();
  if (modifiers.includes('scene_scramble')) extraInstructions += sceneScrambleText();
  if (modifiers.includes('bittersweet')) extraInstructions += bittersweetText();
  if (modifiers.includes('reverse_perspective')) extraInstructions += reversePerspectiveText();
  if (modifiers.includes('narrative_glitch')) extraInstructions += narrativeGlitchText();
  if (modifiers.includes('nonsense')) extraInstructions += nonsenseText();
  if (modifiers.includes('background_oddity')) extraInstructions += backgroundOddityText();
  if (modifiers.includes('bad_ending')) extraInstructions += badEndingText();
  if (modifiers.includes('good_ending')) extraInstructions += goodEndingText();
  if (modifiers.includes('retro_commercials')) extraInstructions += retroCommercialsText();
  if (modifiers.includes('slapstick')) extraInstructions += slapstickText();
  if (modifiers.includes('memes')) extraInstructions += memesText();
  if (modifiers.includes('fourth_wall')) extraInstructions += fourthWallText();
  if (modifiers.includes('absurdist')) extraInstructions += absurdistText();
  if (modifiers.includes('musical')) extraInstructions += musicalText();
  if (modifiers.includes('mute')) extraInstructions += muteText();
  if (modifiers.includes('wholesome')) extraInstructions += wholesomeText();
  if (modifiers.includes('parody')) extraInstructions += parodyText();
  if (modifiers.includes('char_break')) extraInstructions += charBreakText();
  if (modifiers.includes('genre_mashup')) { const gm = genreMashupText(chosenGenre); extraInstructions += gm.note; mashupGenreNote = gm.note; chosenGenre = gm.chosenGenre; }
  if (modifiers.includes('festivity')) extraInstructions += festivityText(festivityOpt);
  if (modifiers.includes('t_pose')) extraInstructions += tPoseText();
  if (modifiers.includes('npc_rebellion')) extraInstructions += npcRebellionText();
  if (modifiers.includes('overdub_chaos')) extraInstructions += overdubChaosText();
  if (modifiers.includes('unscripted')) extraInstructions += unscriptedText();
  if (modifiers.includes('credits_roll')) extraInstructions += creditsRollText();
  if (modifiers.includes('audience_invasion')) extraInstructions += audienceInvasionText();
  if (modifiers.includes('audience_voting')) extraInstructions += audienceVotingText();
  if (modifiers.includes('emotion_swap')) extraInstructions += emotionSwapText();
  if (modifiers.includes('cliffhanger')) extraInstructions += cliffhangerText();
  if (modifiers.includes('violence')) extraInstructions += violenceText(violenceOpt);
  if (modifiers.includes('inverted_tropes')) extraInstructions += invertedTropesText();
  if (modifiers.includes('subplot')) extraInstructions += subplotText();
  if (modifiers.includes('stop_motion')) extraInstructions += stopMotionText();
  if (modifiers.includes('study_lecture')) extraInstructions += studyLectureText();
  if (modifiers.includes('pious_literalism')) extraInstructions += piousLiteralismText();
  if (modifiers.includes('lost_episode')) extraInstructions += lostEpisodeText();
  if (modifiers.includes('cursed_media')) extraInstructions += cursedMediaText();
  if (modifiers.includes('reality_distortion')) extraInstructions += realityDistortionText();
  if (modifiers.includes('hyper_realism')) extraInstructions += hyperRealismText();
  if (modifiers.includes('identity_corruption')) extraInstructions += identityCorruptionText();
  if (modifiers.includes('spinpasta_wiki')) extraInstructions += spinpastaWikiText();
  if (modifiers.includes('4kids_dub')) extraInstructions += fourKidsDubText();
  if (modifiers.includes('teletoon_dub')) extraInstructions += teletoonDubText();
  if (modifiers.includes('wildbrain_dub')) extraInstructions += wildbrainDubText();
  if (modifiers.includes('dic_dub')) extraInstructions += dicDubText();

  // 1.5 Handle Special Formats automatically if selected
  if (format === 'theme_takeover') extraInstructions += themeSongTakeoverText();
  if (format === 'broken_karaoke') extraInstructions += brokenKaraokeText();
  if (format === 'chibi_tales') extraInstructions += chibiTinyTalesText();
  
  if (format && format.startsWith('spinpasta')) {
    extraInstructions += 'Spinpasta Format directive: Ensure the story focuses on horror elements, uncanny "off-model" behavior, and internet urban legend aesthetics. The script should feel like it was discovered on a cursed forum or obscure corner of the web.\n';
  }
  
  // 2. Accumulate instructions from custom modifiers
  try {
      const customMods = getCustomMods();
      customMods.forEach(mod => {
          if (modifiers.includes(mod.id)) {
              // Custom modifiers append their raw directive text, ensuring proper newline handling for the AI
              extraInstructions += `${mod.label} directive: ${mod.directive.trim()}\\n`;
          }
      });
  } catch (e) {
      console.error("Failed to apply custom modifiers:", e);
  }


  // 3. Accumulate genre-specific directives (must happen after genre mashup modifies chosenGenre)
  if (String(chosenGenre).toLowerCase().includes('fantasy')) extraInstructions += fantasyText();
  if (String(chosenGenre).toLowerCase().includes('romance')) extraInstructions += romanceText();
  if (String(chosenGenre).toLowerCase().includes('action')) extraInstructions += actionText();
  if (String(chosenGenre).toLowerCase().includes('comedy')) extraInstructions += comedyText();
  if (String(chosenGenre).toLowerCase().includes('horror')) extraInstructions += horrorText();
  if (String(chosenGenre).toLowerCase().includes('thriller')) extraInstructions += thrillerText();
  if (String(chosenGenre).toLowerCase().includes('drama')) extraInstructions += dramaText();
  if (String(chosenGenre).toLowerCase().includes('martial')) extraInstructions += martialArtsText();
  // if the chosen genre mentions sci or sci fi, inject sci‑fi guidance
  if (String(chosenGenre).toLowerCase().includes('sci')) extraInstructions += scifiText();
  // Slice of Life: explicit, strong guidance
  if (String(chosenGenre).toLowerCase().includes('slice') || String(chosenGenre).toLowerCase().includes('slice of life')) extraInstructions += sliceOfLifeText();
  if (String(chosenGenre).toLowerCase().includes('educ') || String(chosenGenre).toLowerCase().includes('educational')) extraInstructions += educationalText();
  if (String(chosenGenre).toLowerCase().includes('document') || String(chosenGenre).toLowerCase().includes('documentary') || String(chosenGenre).toLowerCase().includes('documental')) extraInstructions += documentaryText();
  if (String(chosenGenre).toLowerCase().includes('biopic')) extraInstructions += biopicText();
  if (String(chosenGenre).toLowerCase().includes('sports')) extraInstructions += sportsText();
  if (String(chosenGenre).toLowerCase().includes('crime') || String(chosenGenre).toLowerCase().includes('mystery')) extraInstructions += crimeMysteryText();
  if (String(chosenGenre).toLowerCase().includes('adventure')) extraInstructions += adventureText();
  return { modText, extraInstructions, mashupGenreNote, chosenGenre };
}
