// New module: builds the primary UI DOM previously embedded in index.html.
// This keeps HTML small and moves structure to JS for easier refactor/maintenance.

import { tpl } from './ui/shell-template.js';
import { getCustomMods } from './custom_mods.js'; // Import custom mods
import { createEl } from './utils.js';
import { SOURCE_CONFIG } from './data/index.js'; // Import centralized config

const LOADING_MIN_MS = 10000;
const loadingStartedAt = performance.now();

// minimal helper to populate common repeated controls so other modules can still attach
export function refreshModifiers(){
  const modifiersEl = document.getElementById('modifiers');
  if(modifiersEl){
    // built-in modifiers
    const mods = [
      ['cutaway','Cutaway Comedy (Family Guy style interruptions)'],
      ['final_destination','Final Destination (Rube Goldberg-esque deaths by fate)'],
      ['milos_law','Milo\'s Law (Impossible, accidental success)'], // NEW
      ['body_swap','Body Swap (Characters switch bodies)'], // NEW
      ['transformation','Transformation (Major form/identity change)'],
      ['sailor_moon_transformation','Sailor Moon Transformation Treatment'],
      ['found_footage','Found Footage (Security cams / shaky cam)'], // NEW
      ['time_travel_chaos','Time Travel Chaos (Temporal anomalies)'], // NEW
      ['noir','Film Noir (Hard-boiled / Gritty shadows)'], // NEW
      ['western','Western (Cowboys / Outlaws)'], // NEW
      ['cringe_comedy','Cringe Comedy (Painful social awkwardness)'], // NEW
      ['slow_mo','Slow-Mo / Epic Scale (Cinematic slow motion)'], // NEW
      ['cult','Cult (one character is a charismatic leader)'], // NEW
      ['subplot','Subplot (Add a small linked subplot)'],
      ['anime','Anime (Serious, strong, aura farming tropes)'],
      ['inverted_tropes','Inverted Tropes (Flip classic genre tropes)'],
      ['character_merge','Character Merge (Fuse two characters mid-episode)'],
      ['character_merge_2','Character Merge 2 (Fuse 3 or 4 characters)'], // NEW MODIFIER
      ['stop_motion','Stop-Motion Aesthetic (Puppet-style texture)'],
      ['study_lecture','The Study Lecture (Cynical fatherly advice)'],
      ['pious_literalism','Pious Literalism (Obsessive rule-following)'],
      ['dark_future','Dark Future (Post-Apocalyptic/Mature)'],
      ['no_swearing','No Swearing (Strict)'],
      ['swear_level','Swear Level (Select severity)'],
      ['script_translation_chaos','Script Translation Chaos (auto-translate dialogue through multiple languages)'],
      ['audience_voting','Audience Voting Interference (viewers vote mid-episode)'],
      ['slapstick','Slapstick / Physical Comedy'],
      ['genre_purist_saboteur','Genre Purist Saboteur (in-world rule enforcer)'],
      ['violence','Violence / Gore (requires level selection)'], // New violence modifier
      ['pokemon_human_speech','Pokémon speak like humans'],
      ['audience_invasion','Audience Invasion (audience enters story world)'],
      ['emotion_swap','Emotion Swap (random emotional state swaps)'],
      ['overdub_chaos','Overdub Chaos (mismatched voiceovers)'],
      ['unscripted','Unscripted / Improvised (only if no plot)'],
      ['cliffhanger','Cliffhanger Ending (ends abruptly mid-peril)'],
      ['t_pose','T‑Posing / Visual Gag'],
      ['char_break','Character Breaking (out-of-character)'],
      ['parody','Parody / Satire'],
      ['npc_rebellion','NPC Rebellion (extras revolt)'],
      ['mute','Mute / Silent Comedy'],
      ['musical','Musical / Convert to Song'],
      ['wholesome','Wholesome / Kindness Focus'],
      ['low_budget','Low Budget (practical, minimal sets/props)'],
      ['genre_mashup','Genre Mashup (blend two genres)'],
      ['one_location','One-Location (single room)'],
      ['scene_scramble','Scene Scramble (out of order)'],
      ['bittersweet','Bittersweet Ending'],
      ['reverse_perspective','Reverse Perspective'],
      ['narrative_glitch','Narrative Glitching'],
      ['bad_ending','Bad Ending'],
      ['good_ending','Good Ending'],
      ['nonsense','Nonsense / Surreal Gibberish'],
      ['absurdist','Absurdist / Surreal'],
      ['dream_modifier','Dream Modifier (see characters\' dreams)'], // NEW
      ['dark_humor','Dark Humor / Gallows Wit'],
      ['fourth_wall','4th Wall / Meta Commentary'],
      ['memes','Memes / Pop-Culture References'],
      ['genre_sabotage','Genre Sabotage (undermine chosen genre)'],
      ['credits_roll','Credits Roll Mid‑Episode'],
      ['background_oddity','Background Oddity'],
      ['live_studio','Live Studio Energy'],
      ['retro_commercials','Retro Commercial Breaks'],
      ['akumatized','Akumatized (Miraculous corruption)'],
      ['festivity','Festivity'],
      ['cyberpunk','Cyberpunk'],
      ['steampunk','Steampunk'],
      ['pirate_code','Pirate Code'],
      ['gothic_horror','Gothic Horror'],
      ['nanobot_treatment','Nano Bot Treatment (PPG)'],
      ['confessionals','Reality Confessionals'],
      ['rpg_mechanics','RPG Mechanics'],
      ['mandatory_rhyming','Mandatory Rhyming'],
      ['lost_episode','Lost Episode Tropes (Spinpasta)'],
      ['cursed_media','Cursed Media (Static/Glitches)'],
      ['reality_distortion','Reality Distortion (Uncanny)'],
      ['hyper_realism','Hyper-Realistic Detail'],
      ['identity_corruption','Identity Corruption'],
      ['spinpasta_wiki','Wiki Reference Mode (Scarepasta Styles)'],
      ['4kids_dub', '4Kids Entertainment Dub (Censored/Localized)'],
      ['teletoon_dub', 'Teletoon Dub (Canadian Flair/Hosts)'],
      ['wildbrain_dub', 'WildBrain Entertainment Dub (ModernDHX)'],
      ['dic_dub', 'DIC Entertainment Dub (90s Retro/PSA Ending)'],
    ];
    
    // Add custom modifiers
    try {
        const customMods = getCustomMods();
        customMods.forEach(mod => {
            mods.push([mod.id, mod.label + ' (Custom)']);
        });
    } catch (e) {
        console.error("Error loading custom modifiers:", e);
    }
    
    modifiersEl.innerHTML = '';
    mods.forEach(([val,label])=>{
      const lab = document.createElement('label');
      lab.style.display='flex';
      lab.style.alignItems='center';
      lab.style.gap='6px';
      const cb = document.createElement('input');
      cb.type='checkbox';
      cb.value = val;
      lab.appendChild(cb);
      lab.appendChild(document.createTextNode(' ' + label));
      modifiersEl.appendChild(lab);
    });
  }
}

function populateActions(){
  const actionsEl = document.getElementById('primary-actions');
  if(actionsEl){
    actionsEl.innerHTML = '';
    const ids = [
      ['generate','Generate Script','#111827'],
      ['regenerate','Regenerate','#0b74de'],
      ['clear','Clear','#e5e7eb'],
      ['copy','Copy','#111827'],
      ['download','Download .txt','#111827'],
      ['saveScript','Save Script','#10b981'],
      ['continueScript','Continue Script','#8b5cf6'],
      ['editScript','Edit Script','#f59e0b'], // Add the new button here
      ['tryAgain','Try Again','#ef4444'],
      ['selectAllChars','Select ALL Chars','#0b74de'],
      ['openSaved','Saved Scripts','#6b7280'],
      ['openCommunity', 'Community Hub', '#8b5cf6'],
      ['openCreatorMod','Create Modifier','#4f46e5'], // New button for modifiers
      ['openCreator','Create Custom Character','#4f46e5'], // Existing button for characters
      ['unselectAll','Unselect All','#6b7280']
    ];
    ids.forEach(([id,txt,bg])=>{
      const btn = document.createElement('button');
      btn.id = id;
      btn.textContent = txt;
      btn.style.background = bg;
      btn.style.color = (bg === '#e5e7eb') ? '#111827' : '#fff';
      btn.style.padding = '8px 10px';
      btn.style.borderRadius = '6px';
      // hide certain actions until a script is generated
      if (['copy','download','saveScript', 'regenerate', 'editScript', 'tryAgain'].includes(id)) btn.style.display = 'none';
      
      actionsEl.appendChild(btn);
    });
  }
}

function generateSourceTabsAndGrids(root) {
  const tabsContainer = document.getElementById('source-tabs');
  const gridsContainer = document.getElementById('character-grids-container');
  
  if (!tabsContainer || !gridsContainer) return;
  
  let first = true;
  
  SOURCE_CONFIG.forEach(config => {
    // Create Tab Button
    const btn = createEl('button', 'tab');
    btn.dataset.tab = config.id;
    btn.setAttribute('role', 'tab');
    btn.textContent = config.label;
    
    if (config.isSpinpasta) {
        btn.classList.add('spinpasta-exclusive');
        btn.style.display = 'none'; // Hidden by default
    }

    // Create Grid Container
    const grid = createEl('div', 'char-grid');
    grid.id = config.id;
    grid.setAttribute('role', 'tabpanel');
    grid.setAttribute('aria-hidden', 'true');
    
    if (config.isSpinpasta) {
        btn.classList.add('spinpasta-exclusive');
        btn.style.display = 'none'; // Hidden by default
    }

    if (first) {
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      grid.classList.add('active');
      grid.setAttribute('aria-hidden', 'false');
      first = false;
    } else {
      btn.setAttribute('aria-selected', 'false');
    }
    
    tabsContainer.appendChild(btn);
    gridsContainer.appendChild(grid);
  });
}


// mount into #app-root
document.addEventListener('DOMContentLoaded', ()=>{
  const root = document.getElementById('app-root');
  if(!root) return;
  // use imported template function
  root.innerHTML = tpl();

  // THEME: initialize and toggle
  const applyTheme = (mode) => {
    const html = document.documentElement;
    html.setAttribute('data-theme', mode);
    try { localStorage.setItem('mf_theme', mode); } catch(e){}
    const btn = document.getElementById('themeToggle');
    if(btn){
      btn.textContent = mode === 'dark' ? 'Light Mode' : 'Dark Mode';
      btn.title = mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    }
  };
  const stored = (()=>{ try { return localStorage.getItem('mf_theme'); } catch(e){ return null; } })();
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(stored ? stored : (prefersDark ? 'dark' : 'light'));
  const themeBtn = document.getElementById('themeToggle');
  if(themeBtn){
    themeBtn.addEventListener('click', ()=>{
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // deferred population for smaller marks (modifiers, actions, festivity/mashup lists)
  refreshModifiers(); // Use the exported function
  populateActions();
  generateSourceTabsAndGrids(root); // NEW: Generate tabs and grids dynamically

  // populate mashup/festivity selects with sensible defaults (keeps compatibility)
  const mashup = document.getElementById('mashupGenre');
  if(mashup){
    const opts = ['','Random','Action','Horror','Comedy','Sci Fi','Crime Mystery','Thriller','Fantasy','Adventure','Romance','Educational','Drama','Biopic','Sports','Martial Arts','Document','Reality','Slice of Life'];
    opts.forEach(o=>{ const el = document.createElement('option'); el.value = o; el.textContent = o || '(choose a genre)'; mashup.appendChild(el); });
  }
  const fest = document.getElementById('festivityPick');
  if(fest){
    const fs = ['','Halloween','Christmas','Hanukkah','April Fools',"Valentine's Day",'St Patrick\'s Day','Easter','Thanksgiving',"Mother's Day","Father's Day",'Día de los Muertos','New Year\'s','Cinco de Mayo','4th of July','Multifandom Studio Ultimate 4.0 Anniversary'];
    fs.forEach(f=>{ const el = document.createElement('option'); el.value = f; el.textContent = f || '(choose a festivity)'; fest.appendChild(el); });
  }

  // ensure modals placeholders exist (so saved.js and community.js can populate them)
  const savedModal = document.getElementById('savedModal');
  if(savedModal){
    savedModal.className = 'modal';
    savedModal.innerHTML = `<div class="modal-content"><div class="modal-header"><h3 id="savedModalTitle">Saved Scripts</h3><button id="closeSaved" class="modal-close" aria-label="Close saved scripts">✕</button></div><div id="savedList" style="max-height:420px;overflow:auto;padding-top:6px;"></div></div>`;
  }
  
  // NEW: Character Creator Modal placeholder
  const creatorModal = document.getElementById('creatorModal');
  if(creatorModal){
    creatorModal.className = 'modal';
    creatorModal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h3 id="creatorModalTitle">Create Custom Character</h3>
          <button id="closeCreator" class="modal-close" aria-label="Close character creator">✕</button>
        </div>
        <form id="creatorForm">
          <label for="charName">Character Name (Required)</label>
          <input id="charName" required placeholder="e.g. Gary the Goat" />
          <label for="charAvatar">Avatar Code (Optional, max 3 characters. Auto-generated if empty.)</label>
          <input id="charAvatar" maxlength="3" placeholder="e.g. GG" />
          <label for="charDesc">Character Description (Required, personality/role)</label>
          <textarea id="charDesc" rows="3" required placeholder="e.g. A grumpy goat who loves existential philosophy and hates green jelly beans."></textarea>
          <div style="margin-top:16px;">
            <button type="submit" style="background:#4f46e5;">Save Character</button>
          </div>
        </form>
        <h4 style="margin-top:16px; margin-bottom: 8px; border-bottom: 1px solid #eef2f7; padding-bottom: 4px;">Your Custom Characters</h4>
        <div id="customCharList" style="max-height:220px; overflow-y:auto; padding-top:6px;"></div>
        
        <h4 style="margin-top:16px; margin-bottom: 8px; border-bottom: 1px solid #eef2f7; padding-bottom: 4px;">Import / Export</h4>
        <div id="charImportExport" style="display:flex; flex-direction:column; gap: 8px;">
          <button id="exportCustomChars" style="background:#10b981;">Export All Custom Characters (.json)</button>
          <label for="importCustomCharsFile" style="margin-top:0;">Import Characters (.json, .txt)</label>
          <input type="file" id="importCustomCharsFile" accept=".json,.txt" style="padding: 6px;"/>
          <p style="font-size:0.75rem; color:var(--muted); margin-top:4px;">Supports .json (arrays) or .txt (Name: Description per line).</p>
        </div>
      </div>
    `;
  }
  
  // NEW: Modifier Creator Modal placeholder
  const modCreatorModal = document.getElementById('modCreatorModal');
  if(modCreatorModal){
    modCreatorModal.className = 'modal';
    modCreatorModal.innerHTML = `
      <div class="modal-content">
        <div class="modal-header">
          <h3 id="modCreatorModalTitle">Create Custom Modifier</h3>
          <button id="closeCreatorMod" class="modal-close" aria-label="Close modifier creator">✕</button>
        </div>
        <form id="modCreatorForm">
          <label for="modName">Internal Name (e.g., My Modifier) - used for identification, must be unique.</label>
          <input id="modName" required placeholder="Name used for identification" />
          <label for="modLabel">Display Label (e.g., Custom Twist)</label>
          <input id="modLabel" required placeholder="Short label shown in the modifier list" />
          <label for="modDirective">Directive Text (The full instruction sent to the AI, e.g., "All dialogue must be sung...")</label>
          <textarea id="modDirective" rows="5" required placeholder="e.g. Custom directive: All dialogue must be sung in opera style, and characters must only exit scenes backwards."></textarea>
          <div style="margin-top:16px;">
            <button type="submit" style="background:#4f46e5;">Save Modifier</button>
          </div>
        </form>
        <h4 style="margin-top:16px; margin-bottom: 8px; border-bottom: 1px solid #eef2f7; padding-bottom: 4px;">Existing Custom Modifiers</h4>
        <div id="customModList" style="max-height: 200px; overflow-y: auto; padding-top: 6px;"></div>
      </div>
    `;
  }

  // Allow existing main.js to hook into DOM elements as before

  // Enforce unscripted checkbox availability: only enabled when plot is empty
  const plotEl = document.getElementById('plot');
  const unscriptedCheckbox = Array.from(document.querySelectorAll('#modifiers input[type="checkbox"]')).find(cb=>cb.value==='unscripted');
  function updateUnscriptedState(){
    if(!unscriptedCheckbox) return;
    const empty = !plotEl || !String(plotEl.value||'').trim();
    unscriptedCheckbox.disabled = !empty;
    if(!empty){ unscriptedCheckbox.checked = false; }
    unscriptedCheckbox.title = empty ? 'Enable unscripted improvisation (no plot provided)' : 'Disabled — clear the Plot field to enable unscripted mode';
  }
  if(plotEl){
    plotEl.addEventListener('input', updateUnscriptedState);
    updateUnscriptedState();
  }

  // NEW: filter modifiers by search input
  const modSearch = document.getElementById('modifier-search');
  if (modSearch) {
    modSearch.addEventListener('input', (e) => {
      const q = String(e.target.value || '').trim().toLowerCase();
      const modsContainer = document.getElementById('modifiers');
      if (!modsContainer) return;
      
      modsContainer.querySelectorAll('label').forEach(label => {
        const text = label.textContent.toLowerCase();
        label.style.display = (!q || text.includes(q)) ? 'flex' : 'none';
      });
    });
  }

  // NEW: filter source tabs by search input
  const sourceSearch = document.getElementById('source-search');
  if(sourceSearch){
    sourceSearch.addEventListener('input', (e)=>{
      const q = String(e.target.value || '').trim().toLowerCase();
      
      document.querySelectorAll('#source-tabs .tab').forEach(btn=>{ 
        const label = btn.textContent.toLowerCase();
        const match = !q || label.includes(q);
        
        btn.style.display = match ? '' : 'none';
      });
      
      // Check if the currently active tab is visible
      const activeVisible = document.querySelector('#source-tabs .tab.active') && document.querySelector('#source-tabs .tab.active').style.display !== 'none';
      
      if(!activeVisible){
        // If it's hidden, click the first visible tab
        const firstVisible = document.querySelector('#source-tabs .tab:not([style*="display: none"])');
        if(firstVisible){ firstVisible.click(); } 
        else {
          // If no tabs are visible, manually hide all grids
          document.querySelectorAll('.char-grid').forEach(g => {
              g.classList.remove('active');
              g.setAttribute('aria-hidden', 'true');
          });
        }
      }
    });
  }

  const charSearch = document.getElementById('character-search');
  if(charSearch){
    charSearch.addEventListener('input', (e)=>{
      const q = String(e.target.value || '').trim().toLowerCase();
      const grid = document.querySelector('.char-grid.active');
      if(!grid) return;
      grid.querySelectorAll('.char-card').forEach(card=>{
        const name = card.querySelector('.char-name')?.textContent.toLowerCase() || '';
        card.style.display = (!q || name.includes(q)) ? '' : 'none';
      });
    });
  }

  // NEW: simple nav button behaviors (visual only, keep existing flows)
  const navStandard = document.getElementById('nav-standard');
  const navSpinpasta = document.getElementById('nav-spinpasta');
  const navCommunity = document.getElementById('nav-community');
  const navSaved = document.getElementById('nav-saved');
  const navSettings = document.getElementById('nav-settings');

  function setActiveNav(btn) {
    document.querySelectorAll('.nav-link').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
  }

  if (navStandard) {
    navStandard.addEventListener('click', () => {
      setActiveNav(navStandard);
      const formatEl = document.getElementById('format');
      if (formatEl) {
          formatEl.value = 'episode';
          formatEl.dispatchEvent(new Event('change', { bubbles: true }));
      }
      const titleEl = document.getElementById('title');
      if (titleEl) titleEl.focus();

      // Hide spinpasta-exclusive tabs
      document.querySelectorAll('.spinpasta-exclusive').forEach(el => el.style.display = 'none');
      // If we were on a spinpasta tab, switch back to OCs
      if (document.querySelector('.tab.active.spinpasta-exclusive')) {
          const ocTab = document.querySelector('[data-tab="ocs_list"]');
          if (ocTab) ocTab.click();
      }
    });
  }

  if (navSpinpasta) {
    navSpinpasta.addEventListener('click', () => {
      setActiveNav(navSpinpasta);
      const formatEl = document.getElementById('format');
      if (formatEl) {
          formatEl.value = 'spinpasta_episode';
          formatEl.dispatchEvent(new Event('change', { bubbles: true }));
      }
      const titleEl = document.getElementById('title');
      if (titleEl) titleEl.focus();

      // Show spinpasta-exclusive tabs
      document.querySelectorAll('.spinpasta-exclusive').forEach(el => el.style.display = '');
      // Automatically switch to the Spinpasta tab
      const spinTab = document.querySelector('.spinpasta-exclusive');
      if (spinTab) spinTab.click();
    });
  }

  if (navCommunity) {
    navCommunity.addEventListener('click', () => {
      setActiveNav(navCommunity);
      const openCommBtn = document.getElementById('openCommunity');
      if (openCommBtn) openCommBtn.click();
    });
  }

  if (navSaved) {
    navSaved.addEventListener('click', () => {
      setActiveNav(navSaved);
      // open saved modal using existing button if available
      const openSavedBtn = document.getElementById('openSaved');
      if (openSavedBtn) openSavedBtn.click();
    });
  }

  if (navSettings) {
    navSettings.addEventListener('click', () => {
      setActiveNav(navSettings);
      // Scroll to the main controls panel which acts as the settings area
      const settingsArea = document.getElementById('controls-panel');
      if (settingsArea) {
        settingsArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Flash the panel to indicate focus
        settingsArea.style.transition = 'box-shadow 0.5s ease';
        settingsArea.style.boxShadow = '0 0 20px var(--accent)';
        setTimeout(() => { settingsArea.style.boxShadow = ''; }, 1000);
      }
    });
  }
});

window.addEventListener('load', () => {
  const loading = document.getElementById('loading-screen');
  if (loading) {
    const elapsed = performance.now() - loadingStartedAt;
    const remaining = Math.max(0, LOADING_MIN_MS - elapsed);
    window.setTimeout(() => {
      loading.classList.add('is-hidden');
      window.setTimeout(() => loading.remove(), 500);
    }, remaining);
  }
});
