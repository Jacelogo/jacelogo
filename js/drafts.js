import { loadJSON, saveJSON } from './utils.js';

const DRAFTS_KEY = 'multifandom_drafts';

export function init(opts = {}){
  const $ = opts.getElement;
  const saveDraftBtn = opts.saveDraftBtn;
  const openDraftsBtn = opts.showDraftsBtn;
  const loadDraftsBtn = opts.loadDraftsBtn;
  const draftsModal = opts.draftsModal;
  const closeDraftsBtn = opts.closeDraftsBtn;
  const clearAllDraftsBtn = opts.clearAllDraftsBtn;
  const outTitleEl = opts.outTitleEl;
  const refreshSelectedList = opts.refreshSelectedList;

  if(openDraftsBtn) openDraftsBtn.addEventListener('click', ()=> showDrafts(true));
  if(loadDraftsBtn) loadDraftsBtn.addEventListener('click', ()=> showDrafts(true));
  if(closeDraftsBtn) closeDraftsBtn.addEventListener('click', ()=> showDrafts(false));
  if(clearAllDraftsBtn) clearAllDraftsBtn.addEventListener('click', ()=> { if(confirm('Clear all drafts?')){ clearAllDrafts(); } });
  if(saveDraftBtn) saveDraftBtn.addEventListener('click', saveCurrentDraft);

  function getDrafts(){ return loadJSON(DRAFTS_KEY, []); }
  function saveDrafts(arr){ saveJSON(DRAFTS_KEY, arr); }

  function renderDraftsList(){
    const container = document.getElementById('draftsList');
    const drafts = getDrafts();
    container.innerHTML = '';
    if(!drafts.length){ container.innerHTML = '<div style="color:var(--muted)">No drafts saved.</div>'; return; }
    drafts.slice().reverse().forEach(d=>{
      const el = document.createElement('div');
      el.style.display='flex'; el.style.justifyContent='space-between'; el.style.alignItems='center'; el.style.padding='8px'; el.style.borderBottom='1px solid #eef2f7';
      const left = document.createElement('div'); left.style.flex='1';
      left.innerHTML = `<div style="font-weight:700">${d.title||'(untitled)'}</div><div style="font-size:0.9rem;color:var(--muted)">${new Date(d.ts).toLocaleString()}</div>`;
      const actions = document.createElement('div'); actions.style.display='flex'; actions.style.gap='8px';
      const loadBtn = document.createElement('button'); loadBtn.textContent='Load'; loadBtn.style.padding='6px 8px';
      const delBtn = document.createElement('button'); delBtn.textContent='Delete'; delBtn.style.padding='6px 8px'; delBtn.style.background='#ef4444';
      loadBtn.addEventListener('click', ()=>{ loadDraft(d.id); showDrafts(false); });
      delBtn.addEventListener('click', ()=>{ deleteDraft(d.id); renderDraftsList(); });
      actions.appendChild(loadBtn); actions.appendChild(delBtn);
      el.appendChild(left); el.appendChild(actions);
      container.appendChild(el);
    });
  }

  function saveCurrentDraft(){
    const drafts = getDrafts();
    const id = 'd_' + Date.now() + Math.random().toString(36).slice(2,6);
    const data = {
      id,
      ts: Date.now(),
      title: (document.getElementById('title').value.trim()) || '',
      genre: document.getElementById('genre').value,
      lengthRange: document.getElementById('length').value,
      tone: document.getElementById('tone').value.trim(),
      // cuss removed
      plot: document.getElementById('plot').value.trim(),
      // customChars input was removed from the UI; safely read if present
      customChars: (document.getElementById('customChars') ? document.getElementById('customChars').value.trim() : ''),
      output: document.getElementById('output').textContent || '',
      selectedSnapshot: Array.from(document.querySelectorAll('.char-card.selected')).map(c=>{
        return {
          grid: c.closest('.char-grid')?.id || 'original',
          name: c.querySelector('.char-name')?.textContent || c.dataset.id || '',
          avatar: c.querySelector('.char-avatar')?.textContent || ''
        };
      })
    };
    drafts.push(data);
    saveDrafts(drafts);
    const btn = saveDraftBtn; if(btn){ btn.textContent='Saved'; setTimeout(()=>btn.textContent='Save Draft',900); }
  }

  function loadDraft(id){
    const drafts = getDrafts();
    const d = drafts.find(x=>x.id===id);
    if(!d) return;
    document.getElementById('title').value = d.title || '';
    document.getElementById('genre').value = d.genre || 'Action';
    document.getElementById('length').value = d.lengthRange || document.getElementById('length').value;
    document.getElementById('tone').value = d.tone || '';
    // cuss removed
    document.getElementById('plot').value = d.plot || '';
    // customChars input may not exist in the current UI; set only if present
    const customEl = document.getElementById('customChars');
    if(customEl) customEl.value = d.customChars || '';
    document.getElementById('output').textContent = d.output || '';
    // clear selections and attempt to re-select by matching names/avatars
    document.querySelectorAll('.char-card.selected').forEach(c=>c.classList.remove('selected'));
    const snapshot = d.selectedSnapshot || [];
    snapshot.forEach(s=>{
      const grid = document.getElementById(s.grid);
      if(!grid) return;
      const match = Array.from(grid.querySelectorAll('.char-card')).find(c=>{
        const name = c.querySelector('.char-name')?.textContent || '';
        const avatar = c.querySelector('.char-avatar')?.textContent || '';
        return name === s.name || avatar === s.avatar;
      });
      if(match) match.classList.add('selected');
    });
    if(outTitleEl) outTitleEl.textContent = d.title || 'Your Script';
    if(refreshSelectedList) refreshSelectedList();
  }

  function deleteDraft(id){
    const drafts = getDrafts().filter(d=>d.id!==id);
    saveDrafts(drafts);
  }

  function clearAllDrafts(){
    saveDrafts([]);
    renderDraftsList();
  }

  function showDrafts(open=true){
    if(draftsModal){
      draftsModal.style.display = open ? 'flex' : 'none';
      draftsModal.setAttribute('aria-hidden', open ? 'false' : 'true');
      if(open) renderDraftsList();
    }
  }

  // expose for other modules if needed
  return { showDrafts, renderDraftsList, saveCurrentDraft };
}