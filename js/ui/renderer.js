// new module: focused on rendering character grids and wiring basic selection behavior
// tombstone: removed huge list of character imports
import { SOURCE_CONFIG } from '../data/index.js';
import { $, createEl } from '../utils.js';
import { getCustomChars } from '../custom_chars.js';

// Define the full list of data sources here for reuse
const SOURCE_MAP = SOURCE_CONFIG.reduce((acc, config) => {
    acc[config.id] = config;
    return acc;
}, {});

// Internal cache for base characters to prevent redundant flat-mapping on large datasets
let cachedBaseChars = null;

function compileAllBaseCharacters() {
    if (cachedBaseChars) return cachedBaseChars;
    cachedBaseChars = SOURCE_CONFIG
        .filter(c => c.id !== 'custom')
        .map(c => c.data)
        .flat();
    return cachedBaseChars;
}

/**
 * Gets all characters from all sources, optionally including custom characters.
 * @param {boolean} includeCustom
 * @returns {Array} List of all characters
 */
export function getAllCharacters(includeCustom = true) {
    const base = compileAllBaseCharacters();
    if (includeCustom) {
        // We don't cache custom chars as they change frequently
        return [...base, ...getCustomChars()];
    }
    return base;
}

export function renderGrids(){
  // helper to render a list into a container id
  // tombstone: removed hardcoded lists array definition
  SOURCE_CONFIG.forEach(({ id, data, label })=>{
    // Custom characters list must be dynamically fetched if we are rendering that specific grid
    const charList = id === 'custom' ? getCustomChars() : data;
    
    const container = document.getElementById(id);
    if(!container) return;
    container.innerHTML = '';
    charList.forEach(ch=>{
      const card = createEl('div','char-card'); card.dataset.id = ch.id;
      const avatar = createEl('div','char-avatar'); avatar.textContent = ch.avatar;
      const meta = createEl('div','char-meta'); const name = createEl('div','char-name'); name.textContent = ch.name;
      const desc = createEl('div','char-desc'); desc.textContent = ch.desc;
      meta.appendChild(name); meta.appendChild(desc); card.appendChild(avatar); card.appendChild(meta);
      card.title = ch.name + ' — ' + ch.desc;
      card.addEventListener('click', ()=>{ card.classList.toggle('selected'); refreshSelectedList(); });
      container.appendChild(card);
    });
  });
}

// exported so other modules can reuse the refresh logic
export function refreshSelectedList(){
  const el = document.getElementById('selectedChars');
  const allDataSuperExtended = getAllCharacters(true);
  
  const selectedEls = Array.from(document.querySelectorAll('.char-card.selected'));
  const selectedCount = selectedEls.length;
  if(!selectedCount){ el.classList.add('empty'); el.textContent = 'No characters selected'; return; }
  
  // Store current roles to preserve them during re-render
  const existingRoles = {};
  el.querySelectorAll('.selected-item').forEach(item => {
    const roleSel = item.querySelector('.role-select');
    if (roleSel) existingRoles[item.dataset.id] = roleSel.value;
  });

  el.classList.remove('empty'); 
  el.innerHTML = `<div style="width:100%; font-weight:700; font-size:0.8rem; color:var(--muted); margin-bottom:6px; border-bottom:1px solid var(--border-soft); padding-bottom:2px;">Cast List: ${selectedCount} selected</div>`;
  
  selectedEls.forEach(s=>{
    const id = s.dataset.id;
    const ch = allDataSuperExtended.find(x=>x.id === id) || { name: s.querySelector('.char-name')?.textContent || id, avatar: s.querySelector('.char-avatar')?.textContent || '' };
    const item = createEl('div','selected-item');
    item.dataset.id = id;
    item.title = ch.name;
    const sel = s.querySelector('select');
    const verText = sel ? ` (${sel.options[sel.selectedIndex].text})` : (s.dataset.version ? ` (${s.dataset.version})` : '');
    
    const nameSpan = createEl('span', 'name');
    nameSpan.textContent = `${ch.name}${verText}`;
    
    const roleSelect = createEl('select', 'role-select');
    const roles = ['Supporting', 'Main Character', 'Protagonist', 'Villain', 'Antagonist', 'Love Interest', 'Sidekick', 'Cameo', 'Traitor'];
    roles.forEach(r => {
      const opt = document.createElement('option');
      opt.value = r;
      opt.textContent = r;
      if (existingRoles[id] === r) opt.selected = true;
      roleSelect.appendChild(opt);
    });
    
    // Stop propagation so clicking the dropdown doesn't unselect the character card (if that logic was wired, but here it helps ux)
    roleSelect.addEventListener('click', e => e.stopPropagation());

    item.appendChild(nameSpan);
    item.appendChild(roleSelect);
    el.appendChild(item);
  });
}