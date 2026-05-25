import { renderCharacterGrids, refreshSelectedList } from './ui.js';
import { getAllCharacters } from './ui/renderer.js';
import { $ } from './utils.js';
import { EPISODE_REFERENCES } from './data/episodes.js';
import { SPINPASTA_TOPICS } from './data/spinpasta_topics.js';
import * as savedModule from './saved.js';
import * as communityModule from './community.js';
import * as customCharsModule from './custom_chars.js';
import * as customModsModule from './custom_mods.js';
import { refreshModifiers } from './ui-shell.js';
import { setupPrimaryControls } from './ui/action-handlers.js';

// Track the last generated plot idea so we can ask for a different one next time
let lastPlotIdea = '';

function canUseWebsimChat() {
  return typeof globalThis !== 'undefined'
    && globalThis.websim
    && globalThis.websim.chat
    && globalThis.websim.chat.completions
    && typeof globalThis.websim.chat.completions.create === 'function';
}

async function generatePlotIdea() {
  const genPlotBtn = $('#generatePlotIdea');
  const plotEl = $('#plot');
  genPlotBtn.disabled = true;
  genPlotBtn.textContent = 'Thinking...';

  const characters = [];
  document.querySelectorAll('.char-card.selected').forEach(card=>{
    const id = card.dataset.id;
    const name = card.querySelector('.char-name').textContent || id;
    const desc = card.querySelector('.char-desc').textContent || '';
    characters.push({ id, name, desc });
  });

  const genre = $('#genre').value;
  const tone = $('#tone').value.trim();
  const title = $('#title').value.trim();
  const references = $('#references').value.trim();

  if (!characters.length) {
    plotEl.value = 'Please select characters first to generate a plot idea.';
    genPlotBtn.disabled = false;
    genPlotBtn.textContent = 'Generate Plot Idea';
    return;
  }

  const charList = characters.map(c => `- ${c.name}: ${c.desc}`).join('\n');

  const systemPrompt = `You are a creative writer who specializes in generating compelling plot ideas for screenplays.
Generate a concise, interesting plot summary (2-4 sentences max) for a short script involving the provided characters, tone, and genre.
**CRITICAL: If a TITLE is provided, you MUST ensure the plot directly explains or leads into that title.**
**CRITICAL: You MUST strictly adhere to the conventions of the chosen genre.** 
- For "Slice of Life", avoid high-stakes conflict or spectacle; focus on mundane, intimate, or everyday character moments.
- For "Biopic", frame the plot as a defining milestone, a specific era, or a "real-life" historical event in a character's life.
- For "Documentary", frame it as an investigative look or a chronicle of a specific event/subject.
- For "Horror", focus on building dread, isolation, or a specific supernatural/psychological threat.
- For "Drama", focus on heavy emotional stakes, moral dilemmas, and interpersonal conflict.
The plot should clearly define the setting and the core objective or situation.
If a previous plot summary is provided, you MUST generate a substantially different idea while still fitting the same characters and genre.
Respond only with the plot summary, formatted as a paragraph, with no labels or extra text.`;

  const variationTag = 'PLOT-VAR-' + Math.random().toString(36).slice(2, 10);

  const userPrompt = `GENRE (STRICT ADHERENCE REQUIRED): ${genre}
TONE: ${tone || 'Standard'}
${title ? `TITLE (REQUIRED CONSTRAINT): ${title}` : ''}
${references ? `REFERENCES/INSPIRATION: ${references}` : ''}
Variation token (ignore semantically, but make this draft distinct): ${variationTag}

Characters involved:
${charList}

Previous plot summary (for reference, avoid repeating this idea):
${lastPlotIdea ? lastPlotIdea : '(none provided – you are free to choose any suitable idea).'}

Generate a NEW plot summary${title ? ` that fits the title "${title}" and` : ''} for the ${genre} genre that is clearly different from the previous one. Ensure the plot structure and conflict match the ${genre} genre perfectly:`;

  plotEl.value = 'Generating plot idea... (This may take up to 10 seconds)';

  try {
    if (!canUseWebsimChat()) {
      throw new Error('AI plot generation is unavailable in this desktop build. The rest of the app still works normally.');
    }
    const completion = await websim.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.8
    });

    const plot = (completion?.content || 'AI failed to generate a plot idea. Try again.').trim();

    // Attempt to clean up any unwanted quotes or markdown wrappers
    let finalPlot = plot.replace(/^['"\s]*|['"\s]*$/g, '');
    if (finalPlot.startsWith('"""') && finalPlot.endsWith('"""')) {
        finalPlot = finalPlot.slice(3, -3).trim();
    } else if (finalPlot.startsWith('```') && finalPlot.endsWith('```')) {
        finalPlot = finalPlot.split('\n').slice(1, -1).join('\n').trim();
    }
    
    // Remove potential leading "Plot: " or similar
    finalPlot = finalPlot.replace(/^(Plot|Summary|Idea)\s*:\s*/i, '').trim();

    plotEl.value = finalPlot;

    // Remember this plot so the next request can explicitly ask for a different idea
    lastPlotIdea = finalPlot;

    // Manually trigger the input event so js/ui-shell.js runs updateUnscriptedState
    plotEl.dispatchEvent(new Event('input', { bubbles: true }));

  } catch(e) {
    console.error('Error generating plot idea:', e);
    plotEl.value = 'Error generating plot idea: ' + (e.message || 'API failed.');
  } finally {
    genPlotBtn.disabled = false;
    genPlotBtn.textContent = 'Generate Plot Idea';
  }
}

async function generateTitleIdea() {
  const genTitleBtn = $('#generateTitle');
  const titleEl = $('#title');
  const plotEl = $('#plot');
  genTitleBtn.disabled = true;
  genTitleBtn.textContent = 'Thinking...';

  const characters = [];
  document.querySelectorAll('.char-card.selected').forEach(card=>{
    const id = card.dataset.id;
    const name = card.querySelector('.char-name').textContent || id;
    const desc = card.querySelector('.char-desc').textContent || '';
    characters.push({ id, name, desc });
  });

  const genre = $('#genre').value;
  const tone = $('#tone').value.trim();
  const plot = plotEl.value.trim();
  const references = $('#references').value.trim();

  if (!characters.length) {
    titleEl.value = 'Select characters and provide a plot first.';
    genTitleBtn.disabled = false;
    genTitleBtn.textContent = 'Generate Title Idea';
    return;
  }
  
  if (!plot) {
    titleEl.value = 'Please provide a plot first to generate a title.';
    genTitleBtn.disabled = false;
    genTitleBtn.textContent = 'Generate Title Idea';
    return;
  }

  const charList = characters.map(c => `- ${c.name}: ${c.desc}`).join('\n');

  const systemPrompt = `You are a professional screenwriter who specializes in generating compelling, concise, and catchy titles for short screenplays. The title should capture the essence of the plot and the genre.
**CRITICAL: The title MUST reflect the chosen genre's typical naming conventions.** 
- Slice of Life: Often gentle, poetic, or observational.
- Horror: Ominous, short, or punchy.
- Biopic: Often focuses on the subject's name, a legacy, or a significant title/role.
Generate a short, production-ready title (2-10 words max) based on the provided inputs.
Respond only with the suggested title, formatted as text, with no labels, quotes, or extra text.`;

  const userPrompt = `Genre: ${genre}
Tone: ${tone || 'Standard'}
${references ? `References/Inspiration: ${references}` : ''}

Characters involved:
${charList}

Plot Summary (CRITICAL):
${plot}

Generate a concise title:`;

  titleEl.value = 'Generating title idea...';

  try {
    if (!canUseWebsimChat()) {
      throw new Error('AI title generation is unavailable in this desktop build. The rest of the app still works normally.');
    }
    const completion = await websim.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.7
    });

    const title = (completion?.content || 'A Generic Title').trim();

    // Attempt to clean up any unwanted quotes or markdown wrappers
    let finalTitle = title.replace(/^['"\s]*|['"\s]*$/g, '');
    if (finalTitle.startsWith('"""') && finalTitle.endsWith('"""')) {
        finalTitle = finalTitle.slice(3, -3).trim();
    } else if (finalTitle.startsWith('```') && finalTitle.endsWith('```')) {
        finalTitle = finalTitle.split('\n').slice(1, -1).join('\n').trim();
    }
    
    // Capitalize each word (heuristic for titles)
    finalTitle = finalTitle.split(' ').map(word => 
        word.length > 0 ? word.charAt(0).toUpperCase() + word.slice(1) : word
    ).join(' ');

    titleEl.value = finalTitle;

  } catch(e) {
    console.error('Error generating title idea:', e);
    titleEl.value = 'Error generating title idea: ' + (e.message || 'API failed.');
  } finally {
    genTitleBtn.disabled = false;
    genTitleBtn.textContent = 'Generate Title Idea';
  }
}

async function initApp(){
  renderCharacterGrids();
  refreshSelectedList();
  initGlobalEpisodeSelection();
  initFormatSelection();
  initSpinpastaTopics();

  // Expose refreshSelectedList globally for use in dynamic UI elements (like version selectors)
  window.refreshSelectedList = refreshSelectedList; // NEW

  const out = $('#output');
  const outTitle = $('#out-title');
  const genBtn = $('#generate');
  const regenBtn = $('#regenerate');
  const clearBtn = $('#clear');
  const copyBtn = $('#copy');
  const downloadBtn = $('#download');
  const unselectBtn = $('#unselectAll');
  const plotEl = $('#plot');
  const memoryEl = $('#memory');
  const genPlotBtn = $('#generatePlotIdea');
  const genTitleBtn = $('#generateTitle'); // Get the new button
  const editScriptBtn = $('#editScript');

  // Initialize drafts and saved modules
  // Drafts feature removed

  const communityApi = communityModule.init({
    getElement: $,
    openCommunityBtn: $('#openCommunity'),
    communityModal: $('#communityModal'),
    outTitleEl: outTitle,
    outputEl: out
  });
  
  const savedApi = savedModule.init({
    getElement: $,
    openSavedBtn: $('#openSaved'),
    savedModal: $('#savedModal'),
    closeSavedBtn: $('#closeSaved'),
    savedListEl: $('#savedList'),
    outTitleEl: outTitle,
    communityUpload: null 
  });

  // Initialize Custom Characters module
  customCharsModule.init({
    getElement: $,
    openCreatorBtn: $('#openCreator'),
    creatorModal: $('#creatorModal'),
    closeCreatorBtn: $('#closeCreator'),
    creatorForm: $('#creatorForm'),
    refreshGrids: renderCharacterGrids,
    refreshSelectedList: refreshSelectedList
  });
  
  // Initialize Custom Modifiers module
  customModsModule.init({
    getElement: $,
    openCreatorBtn: $('#openCreatorMod'),
    creatorModal: $('#modCreatorModal'),
    closeCreatorBtn: $('#closeCreatorMod'),
    creatorForm: $('#modCreatorForm'),
    customListEl: $('#customModList'),
    refreshModifiers: refreshModifiers
  });

  // Tab switching for character sources
  document.querySelectorAll('.controls .tab').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const tabName = btn.dataset.tab;
      if(!tabName) return; // Skip if no data-tab (e.g., action buttons)
      document.querySelectorAll('.char-grid').forEach(g=>g.classList.remove('active'));
      document.querySelectorAll('.controls .tab').forEach(b=>b.classList.remove('active'));
      const grid = document.getElementById(tabName);
      if(grid) grid.classList.add('active');
      btn.classList.add('active');
    });
  });

  function initGlobalEpisodeSelection() {
    const select = document.getElementById('episode-select');
    const summary = document.getElementById('episode-summary');
    
    if (!select) return;

    select.innerHTML = '<option value="">(No episode selected)</option>';
    
    // Sort keys alphabetically for the dropdown grouping
    const sources = Object.keys(EPISODE_REFERENCES).sort();

    sources.forEach(sourceId => {
      const group = document.createElement('optgroup');
      // Attempt to find a nicer label if possible, else just title-case the ID
      group.label = sourceId.charAt(0).toUpperCase() + sourceId.slice(1);
      
      const episodes = EPISODE_REFERENCES[sourceId];
      episodes.forEach(ep => {
        const opt = document.createElement('option');
        opt.value = ep.id;
        opt.textContent = ep.title;
        opt.dataset.summary = ep.summary;
        group.appendChild(opt);
      });
      select.appendChild(group);
    });
  }

  const epSelect = document.getElementById('episode-select');
  if (epSelect) {
    epSelect.addEventListener('change', (e) => {
      const opt = e.target.options[e.target.selectedIndex];
      const summary = document.getElementById('episode-summary');
      if (summary) {
        summary.textContent = opt.dataset.summary || '';
      }
    });
  }

  // show/hide mashup genre selector when genre_mashup checkbox toggled
  const mashupCheckbox = document.querySelector('#modifiers input[type="checkbox"][value="genre_mashup"]');
  const mashupContainer = document.getElementById('mashupContainer');
  if(mashupCheckbox && mashupContainer){
    mashupCheckbox.addEventListener('change', (e)=>{
      mashupContainer.style.display = e.target.checked ? 'block' : 'none';
    });
  }

  // show/hide festivity selector when festivity checkbox toggled
  const festivityCheckbox = document.querySelector('#modifiers input[type="checkbox"][value="festivity"]');
  const festivityContainer = document.getElementById('festivityContainer');
  if(festivityCheckbox && festivityContainer){
    festivityCheckbox.addEventListener('change', (e)=>{
      festivityContainer.style.display = e.target.checked ? 'block' : 'none';
    });
  }

  // show/hide violence level selector when violence checkbox toggled
  const violenceCheckbox = document.querySelector('#modifiers input[type="checkbox"][value="violence"]');
  const violenceContainer = document.getElementById('violenceContainer');
  if(violenceCheckbox && violenceContainer){
    violenceCheckbox.addEventListener('change', (e)=>{
      violenceContainer.style.display = e.target.checked ? 'block' : 'none';
    });
  }

  // show/hide swear level selector when swear_level checkbox toggled
  const swearCheckbox = document.querySelector('#modifiers input[type="checkbox"][value="swear_level"]');
  const swearContainer = document.getElementById('swearContainer');
  if(swearCheckbox && swearContainer){
    swearCheckbox.addEventListener('change', (e)=>{
      swearContainer.style.display = e.target.checked ? 'block' : 'none';
    });
  }
  
  // NEW: Mutual Exclusion Logic (Milo's Law vs Final Destination)
  const milosLawCheckbox = document.querySelector('#modifiers input[type="checkbox"][value="milos_law"]');
  const finalDestCheckbox = document.querySelector('#modifiers input[type="checkbox"][value="final_destination"]');

  if (milosLawCheckbox && finalDestCheckbox) {
      function updateExclusion(changedCheckbox, otherCheckbox) {
          // If the current checkbox is checked, disable and uncheck the other one.
          if (changedCheckbox.checked) {
              otherCheckbox.checked = false;
              otherCheckbox.disabled = true;
          } else {
              // If the current checkbox is unchecked, re-enable the other one.
              otherCheckbox.disabled = false;
          }
      }

      milosLawCheckbox.addEventListener('change', () => {
          updateExclusion(milosLawCheckbox, finalDestCheckbox);
      });
      finalDestCheckbox.addEventListener('change', () => {
          updateExclusion(finalDestCheckbox, milosLawCheckbox);
      });
      
      // Initial check on load
      // We must check both ways to handle the initial state correctly if one is pre-checked (though none are)
      if (milosLawCheckbox.checked) updateExclusion(milosLawCheckbox, finalDestCheckbox);
      if (finalDestCheckbox.checked) updateExclusion(finalDestCheckbox, milosLawCheckbox);
  }

  // NEW: Mutual Exclusion Logic for Ending Modifiers (Good, Bad, Bittersweet)
  const goodEndingCheckbox = document.querySelector('#modifiers input[type="checkbox"][value="good_ending"]');
  const badEndingCheckbox = document.querySelector('#modifiers input[type="checkbox"][value="bad_ending"]');
  const bittersweetCheckbox = document.querySelector('#modifiers input[type="checkbox"][value="bittersweet"]');

  function updateEndingExclusion(changed) {
      const group = [goodEndingCheckbox, badEndingCheckbox, bittersweetCheckbox];
      group.forEach(cb => {
          if (!cb) return;
          if (cb !== changed) {
              if (changed && changed.checked) {
                  cb.checked = false;
                  cb.disabled = true;
              } else {
                  cb.disabled = false;
              }
          }
      });
  }

  if (goodEndingCheckbox || badEndingCheckbox || bittersweetCheckbox) {
      if (goodEndingCheckbox) {
          goodEndingCheckbox.addEventListener('change', () => updateEndingExclusion(goodEndingCheckbox));
      }
      if (badEndingCheckbox) {
          badEndingCheckbox.addEventListener('change', () => updateEndingExclusion(badEndingCheckbox));
      }
      if (bittersweetCheckbox) {
          bittersweetCheckbox.addEventListener('change', () => updateEndingExclusion(bittersweetCheckbox));
      }
      // Initial sync in case something is pre-checked
      [goodEndingCheckbox, badEndingCheckbox, bittersweetCheckbox].forEach(cb => {
          if (cb && cb.checked) updateEndingExclusion(cb);
      });
  }

  if (genPlotBtn) {
    genPlotBtn.addEventListener('click', generatePlotIdea);
  }
  
  if (genTitleBtn) { // Hook up the new button
    genTitleBtn.addEventListener('click', generateTitleIdea);
  }

  function initFormatSelection() {
    const formatSel = $('#format');
    const lengthSel = $('#length');
    const label = $('#length-label');
    if(!formatSel || !lengthSel) return;

    const options = {
      episode: [
        { v: '2000-7000', t: 'Very Short (2k–7k chars)' },
        { v: '7000-10000', t: 'Short (7k–10k chars)' },
        { v: '10000-25000', t: 'Medium (10k–25k chars)' },
        { v: '25000-50000', t: 'Long (25k–50k chars)' },
        { v: '50000-100000', t: 'Double Episode (50k–100k chars)' }
      ],
      spinpasta_episode: [
        { v: '3000-8000', t: 'Creepy Short (3k–8k chars)' },
        { v: '8000-15000', t: 'Standard Spinpasta (8k–15k chars)' },
        { v: '15000-35000', t: 'Deep Lore Pasta (15k–35k chars)' }
      ],
      movie: [
        { v: '30000-80000', t: 'Short Film (30k–80k chars)' },
        { v: '80000-150000', t: 'TV Movie / Special (80k–150k chars)' },
        { v: '150000-300000', t: 'Feature Film (150k–300k chars)' },
        { v: '300000-600000', t: 'Epic Feature (300k–600k chars)' },
        { v: '600000-1000000', t: 'Extended Cut (600k–1M chars)' },
        { v: '1000000-10000000', t: 'Infinite Length (1M+ chars)' }
      ],
      spinpasta_movie: [
        { v: '35000-90000', t: 'Spinpasta Special (35k–90k chars)' },
        { v: '90000-200000', t: 'The Forbidden Cut (90k–200k chars)' },
        { v: '200000-450000', t: 'Epic Curse (200k–450k chars)' },
        { v: '450000-1000000', t: 'Eternal Nightmare (450k–1M chars)' },
        { v: '1000000-10000000', t: 'Forbidden Infinite (1M+ chars)' }
      ],
      theme_takeover: [
        { v: '1000-4000', t: 'Standard Takeover (1k–4k chars)' }
      ],
      broken_karaoke: [
        { v: '1500-5000', t: 'Standard Song (1.5k–5k chars)' }
      ],
      chibi_tales: [
        { v: '1000-4000', t: 'Standard Tale (1k–4k chars)' }
      ]
    };

    function update() {
      const mode = formatSel.value;
      const labelMap = {
        movie: 'Movie Length',
        episode: 'Episode Length',
        spinpasta_episode: 'Spinpasta Length',
        spinpasta_movie: 'Spinpasta Length',
        theme_takeover: 'Takeover Length',
        broken_karaoke: 'Karaoke Length',
        chibi_tales: 'Tale Length'
      };
      label.textContent = labelMap[mode] || 'Script Length';
      lengthSel.innerHTML = '';
      options[mode].forEach(opt => {
        const o = document.createElement('option');
        o.value = opt.v;
        o.textContent = opt.t;
        lengthSel.appendChild(o);
      });
      // Default selection for the specific mode
      lengthSel.value = options[mode][1].v;
    }

    formatSel.addEventListener('change', update);
    update(); // Initial call
  }

  function initSpinpastaTopics() {
      const container = document.getElementById('spinpastaTopicContainer');
      const list = document.getElementById('spinpastaTopicList');
      const formatSel = document.getElementById('format');
      const plotEl = document.getElementById('plot');
      const titleEl = document.getElementById('title');

      if (!container || !list || !formatSel) return;

      // Update visibility based on format
      const updateVisibility = () => {
          const isSpinpasta = formatSel.value.startsWith('spinpasta');
          container.style.display = isSpinpasta ? 'block' : 'none';
      };

      formatSel.addEventListener('change', updateVisibility);
      updateVisibility();

      // Populate list
      list.innerHTML = '';
      SPINPASTA_TOPICS.forEach(topic => {
          const btn = document.createElement('button');
          btn.textContent = topic.label;
          btn.title = topic.template;
          btn.style.padding = '4px 10px';
          btn.style.fontSize = '0.75rem';
          btn.style.background = 'var(--bg-alt)';
          btn.style.border = '1px solid var(--border-soft)';
          btn.style.color = 'var(--fg)';
          btn.style.borderRadius = '8px';
          
          btn.addEventListener('click', () => {
              const selectedCards = document.querySelectorAll('.char-card.selected');
              const characters = Array.from(selectedCards).map(c => c.querySelector('.char-name').textContent);
              
              if (characters.length === 0) {
                  alert("Please select at least one character first!");
                  return;
              }

              let finalPlot = topic.template;
              const mainChar = characters[0];
              const charList = characters.join(' and ');
              const type = "creature"; // default placeholder

              finalPlot = finalPlot.replace(/\[character\]/g, mainChar);
              finalPlot = finalPlot.replace(/\[characters\]/g, charList);
              finalPlot = finalPlot.replace(/\[type\]/g, type);
              finalPlot = finalPlot.replace(/\[thing\]/g, "the Digital Void");

              plotEl.value = `Topic: ${finalPlot}. Write an unsettling, detailed spinpasta script featuring this scenario.`;
              titleEl.value = finalPlot;
              
              // Visual feedback
              btn.style.background = '#ef4444';
              btn.style.color = '#fff';
              setTimeout(() => {
                  btn.style.background = 'var(--bg-alt)';
                  btn.style.color = 'var(--fg)';
              }, 500);

              // Auto-trigger unscripted check
              plotEl.dispatchEvent(new Event('input', { bubbles: true }));
          });

          list.appendChild(btn);
      });
  }

  // NEW: Setup primary control handlers
  setupPrimaryControls({
    $, out, outTitle, genBtn, tryAgainBtn: $('#tryAgain'), regenBtn, clearBtn, copyBtn, downloadBtn, 
    saveBtn: $('#saveScript'), editScriptBtn, unselectBtn, plotEl, memoryEl,
    refreshSelectedList
  });
}
document.addEventListener('DOMContentLoaded', initApp);

// EOF sentinel to ensure file terminates cleanly (prevents unexpected end-of-input parse errors)
export const __MAIN_FILE_EOF = true;
