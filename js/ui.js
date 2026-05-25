import { $, createEl, saveJSON, loadJSON } from './utils.js';
import { renderGrids } from './ui/renderer.js';
import { attachVersionSelectors } from './ui/version-selectors.js';
import { refreshSelectedList as _refresh } from './ui/renderer.js';

export function renderCharacterGrids(){ renderGrids(); attachVersionSelectors(); }
export function refreshSelectedList(){ return _refresh(); }

/* Original characters persistence and UI */
const ORIGINAL_KEY = 'multifandom_original_chars';
let ORIGINAL = loadJSON(ORIGINAL_KEY, []);

/* ...original character APIs removed — original/custom characters have been removed from the UI ... */