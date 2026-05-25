import { loadJSON, saveJSON } from './utils.js';

const SCRIPTS_KEY = 'multifandom_saved_scripts';

export function init(opts = {}){
  const $ = opts.getElement;
  const openSavedBtn = opts.openSavedBtn;
  const savedModal = opts.savedModal;
  const closeSavedBtn = opts.closeSavedBtn;
  const savedListEl = opts.savedListEl;
  const outTitleEl = opts.outTitleEl;
  const communityUpload = opts.communityUpload; // function passed from main

  if(openSavedBtn) openSavedBtn.addEventListener('click', ()=> showSaved(true));
  if(closeSavedBtn) closeSavedBtn.addEventListener('click', ()=> showSaved(false));

  function getSavedScripts(){ return loadJSON(SCRIPTS_KEY, []); }
  function saveScripts(arr){ saveJSON(SCRIPTS_KEY, arr); }

  function renderSavedList(){
    const container = document.getElementById('savedList');
    const scripts = getSavedScripts();
    container.innerHTML = '';
    if(!scripts.length){ container.innerHTML = '<div style="color:var(--muted)">No saved scripts.</div>'; return; }
    scripts.slice().reverse().forEach(s=>{
      const el = document.createElement('div');
      el.style.display='flex'; el.style.justifyContent='space-between'; el.style.alignItems='center'; el.style.padding='8px'; el.style.borderBottom='1px solid #eef2f7';
      const left = document.createElement('div'); left.style.flex='1';
      left.innerHTML = `<div style="font-weight:700">${s.title||'(untitled)'}</div><div style="font-size:0.9rem;color:var(--muted)">${new Date(s.ts).toLocaleString()} • ${s.genre||''}</div>`;
      const actions = document.createElement('div'); actions.style.display='flex'; actions.style.gap='6px';
      const pre = document.createElement('button'); pre.textContent='Prequel'; pre.style.padding='6px 8px';
      const seq = document.createElement('button'); seq.textContent='Sequel'; seq.style.padding='6px 8px';
      const loadBtn = document.createElement('button'); loadBtn.textContent='Load'; loadBtn.style.padding='6px 8px';
      const delBtn = document.createElement('button'); delBtn.textContent='Delete'; delBtn.style.padding='6px 8px'; delBtn.style.background='#ef4444';
      
      pre.addEventListener('click', ()=> createFollowup(s,'prequel'));
      seq.addEventListener('click', ()=> createFollowup(s,'sequel'));
      loadBtn.addEventListener('click', ()=>{ document.getElementById('title').value = s.title || ''; document.getElementById('output').textContent = s.content || ''; if(outTitleEl) outTitleEl.textContent = s.title || 'Your Script'; showSaved(false); });
      delBtn.addEventListener('click', ()=>{ if(confirm('Delete this saved script?')){ deleteSaved(s.id); } });

      actions.appendChild(loadBtn); actions.appendChild(pre);
      actions.appendChild(seq);
      actions.appendChild(delBtn);
      el.appendChild(left); el.appendChild(actions);
      container.appendChild(el);
    });
  }

  async function createFollowup(saved, type){
    showSaved(false);
    // create follow-up without blocking prompts: set fields and store previous script in hidden memory
    const defaultGenre = saved.genre || document.getElementById('genre').value;
    const defaultLength = saved.lengthRange || document.getElementById('length').value;
    document.getElementById('title').value = `${type === 'prequel' ? 'Prequel' : 'Sequel'}: ${saved.title || '(untitled)'}`;
    document.getElementById('genre').value = defaultGenre;
    document.getElementById('length').value = defaultLength;
    // keep plot blank so user can add new plot; store previous script for AI context
    document.getElementById('plot').value = '';
    document.getElementById('output').textContent = '';
    const memEl = document.getElementById('memory');
    if(memEl) memEl.value = saved.content || '';
    if(outTitleEl) outTitleEl.textContent = document.getElementById('title').value || 'Your Script';
  }

  function showSaved(open=true){
    if(savedModal){
      savedModal.style.display = open ? 'flex' : 'none';
      savedModal.setAttribute('aria-hidden', open ? 'false' : 'true');
      if(open) renderSavedList();
    }
  }

  function deleteSaved(id){
    const remaining = getSavedScripts().filter(s=>s.id!==id);
    saveScripts(remaining);
    renderSavedList();
  }

  return { showSaved, renderSavedList, saveScripts };
}