import { loadJSON, saveJSON, createEl } from './utils.js';

const CUSTOM_CHARS_KEY = 'multifandom_custom_characters';

export function getCustomChars() {
  return loadJSON(CUSTOM_CHARS_KEY, []);
}

function saveCustomChars(chars) {
  saveJSON(CUSTOM_CHARS_KEY, chars);
}

export function saveNewCustomChar({ name, avatar, desc, id: optionalId }) {
  const chars = getCustomChars();
  
  let id = optionalId;
  let uniqueIdFound = false;

  // 1. If an optionalId is provided, try to use it if it's unique.
  if (optionalId && typeof optionalId === 'string' && !chars.some(c => c.id === optionalId)) {
      id = optionalId;
      uniqueIdFound = true;
  }

  // 2. If no unique ID was found (either not provided or conflicted), generate a new one.
  if (!uniqueIdFound) {
      const baseId = name.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '').slice(0, 20);
      let attempt = 0;
      let newIdBase = baseId + '_' + Date.now().toString(36);
      do {
          id = newIdBase + (attempt > 0 ? `_${attempt}` : '');
          attempt++;
      } while (chars.some(c => c.id === id) && attempt < 100);
      
      if (attempt >= 100) {
          throw new Error("Failed to generate unique ID.");
      }
  }

  const newChar = { id, name: name.trim(), avatar: (avatar || '').trim() || name.trim().slice(0, 2).toUpperCase(), desc: desc.trim() };
  chars.push(newChar);
  saveCustomChars(chars);
  return newChar;
}

export function init(opts = {}) {
  const $ = opts.getElement;
  const creatorModal = opts.creatorModal;
  const closeCreatorBtn = opts.closeCreatorBtn;
  const openCreatorBtn = opts.openCreatorBtn;
  const creatorForm = opts.creatorForm;
  const refreshGrids = opts.refreshGrids;
  const refreshSelectedList = opts.refreshSelectedList;

  if (openCreatorBtn) openCreatorBtn.addEventListener('click', () => showCreator(true));
  if (closeCreatorBtn) closeCreatorBtn.addEventListener('click', () => showCreator(false));
  if (creatorForm) {
    creatorForm.addEventListener('submit', (e) => {
      e.preventDefault();
      handleFormSubmit(e.target);
    });
  }

  // NEW: Import/Export Hooks
  const exportBtn = document.getElementById('exportCustomChars');
  const importInput = document.getElementById('importCustomCharsFile');

  if(exportBtn) exportBtn.addEventListener('click', exportCustomChars);
  if(importInput) importInput.addEventListener('change', (e) => handleImport(e.target.files));

  // --- Import/Export Functions ---

  function exportCustomChars() {
      const chars = getCustomChars();
      if (chars.length === 0) {
          alert("No custom characters to export.");
          return;
      }
      const dataStr = JSON.stringify(chars, null, 2);
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'multifandom_custom_characters.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
  }

  function handleImport(files) {
      if (files.length === 0) return;

      const file = files[0];
      const isTxt = file.name.toLowerCase().endsWith('.txt');
      const reader = new FileReader();

      reader.onload = (e) => {
          try {
              let charactersToProcess = [];
              const rawContent = e.target.result;

              if (isTxt) {
                  // Process .txt: each line is "Name: Description" or just "Name"
                  const lines = rawContent.split(/\r?\n/).filter(l => l.trim().length > 0);
                  lines.forEach(line => {
                      let name = line.trim();
                      let desc = "A custom character.";
                      
                      // Check for separators like : or -
                      const sepMatch = line.match(/[:\-]/);
                      if (sepMatch) {
                          const idx = line.indexOf(sepMatch[0]);
                          name = line.substring(0, idx).trim();
                          desc = line.substring(idx + 1).trim() || desc;
                      }
                      
                      if (name) charactersToProcess.push({ name, desc });
                  });
              } else {
                  // Assume JSON parsing
                  const importedData = JSON.parse(rawContent);
                  if (Array.isArray(importedData)) {
                      charactersToProcess = importedData;
                  } else {
                      alert("Invalid format. Expected a JSON array or a text list.");
                      return;
                  }
              }

              if (charactersToProcess.length === 0) {
                  alert("No valid characters found in the file.");
                  return;
              }

              let addedCount = 0;
              charactersToProcess.forEach(char => {
                  if (char.name) {
                      saveNewCustomChar({
                          id: char.id,
                          name: char.name,
                          avatar: char.avatar,
                          desc: char.desc || "A custom character."
                      });
                      addedCount++;
                  }
              });

              alert(`Successfully imported ${addedCount} character(s)!`);
              
              if(importInput) importInput.value = '';

              showCreator(true);
              if (refreshGrids) refreshGrids();
              if (refreshSelectedList) refreshSelectedList();
              
              const customTab = document.querySelector('[data-tab="custom"]');
              if (customTab) customTab.click();

          } catch (error) {
              console.error('Error processing imported file:', error);
              alert(`Error importing file: ${error.message}`);
          }
      };

      reader.readAsText(file);
  }

  // render existing custom characters with delete controls
  function renderCustomCharsList() {
    const container = document.getElementById('customCharList');
    if(!container) return;
    const chars = getCustomChars();
    container.innerHTML = '';
    if(!chars.length){ container.innerHTML = '<div style="color:var(--muted)">No custom characters.</div>'; return; }
    chars.slice().reverse().forEach(ch=>{
      const row = createEl('div'); row.style.display='flex'; row.style.justifyContent='space-between'; row.style.alignItems='center'; row.style.padding='8px'; row.style.borderBottom='1px solid #eef2f7';
      const left = createEl('div'); left.style.flex='1'; left.innerHTML = `<div style="font-weight:700">${ch.name} <span style="font-weight:600;color:var(--muted);font-size:0.9rem">(${ch.avatar})</span></div><div style="font-size:0.9rem;color:var(--muted)">${ch.desc}</div>`;
      const actions = createEl('div'); actions.style.display='flex'; actions.style.gap='8px';
      const del = createEl('button'); del.textContent='Delete'; del.style.padding='6px 8px'; del.style.background='#ef4444';
      del.addEventListener('click', ()=> {
        if(confirm(`Delete custom character "${ch.name}"?`)){
          const remaining = getCustomChars().filter(x=>x.id !== ch.id);
          saveJSON(CUSTOM_CHARS_KEY, remaining);
          renderCustomCharsList();
          if(refreshGrids) refreshGrids();
          if(refreshSelectedList) refreshSelectedList();
        }
      });

      // Edit button
      const edit = createEl('button'); edit.textContent = 'Edit'; edit.style.padding='6px 8px'; edit.style.background='#4f46e5'; edit.style.color='#fff';
      edit.addEventListener('click', ()=> {
        // open creator modal and populate form for editing
        showCreator(true);
        populateFormForEdit(ch);
      });

      actions.appendChild(edit);
      actions.appendChild(del);
      row.appendChild(left); row.appendChild(actions);
      container.appendChild(row);
    });
  }

  function handleFormSubmit(form) {
    const name = form.querySelector('#charName').value;
    const desc = form.querySelector('#charDesc').value;
    const avatar = form.querySelector('#charAvatar').value; // Optional
    const editIdInput = form.querySelector('#editingId');

    if (!name.trim() || !desc.trim()) {
      alert('Name and Description are required.');
      return;
    }

    try {
      if (editIdInput && editIdInput.value) {
        // update existing character
        const id = editIdInput.value;
        const chars = getCustomChars();
        const idx = chars.findIndex(c=>c.id === id);
        if (idx !== -1) {
          chars[idx].name = name.trim();
          chars[idx].desc = desc.trim();
          chars[idx].avatar = (avatar || '').trim() || name.trim().slice(0, 2).toUpperCase();
          saveJSON(CUSTOM_CHARS_KEY, chars);
        }
      } else {
        // create new
        saveNewCustomChar({ name, avatar, desc });
      }

      showCreator(false);

      // Re-render grids and update selection lists
      if (refreshGrids) refreshGrids();
      if (refreshSelectedList) refreshSelectedList();

      // refresh the custom-char list in the modal if open
      renderCustomCharsList();

      // Switch to the custom tab automatically
      const customTab = document.querySelector('[data-tab="custom"]');
      if (customTab) customTab.click();

      // Clear form
      form.reset();
      // ensure editing marker cleared
      if (editIdInput) editIdInput.value = '';
      // restore submit button text if changed
      const submitBtn = form.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.textContent = 'Save Character';

    } catch(e) {
      console.error("Failed to save custom character:", e);
      alert("Failed to save character. Check console.");
    }
  }

  // Populate the creator form with an existing character for editing
  function populateFormForEdit(ch) {
    if(!creatorForm) return;
    const nameEl = creatorForm.querySelector('#charName');
    const descEl = creatorForm.querySelector('#charDesc');
    const avatarEl = creatorForm.querySelector('#charAvatar');

    if(nameEl) nameEl.value = ch.name || '';
    if(descEl) descEl.value = ch.desc || '';
    if(avatarEl) avatarEl.value = ch.avatar || '';

    // add or set hidden editing id field
    let editIdInput = creatorForm.querySelector('#editingId');
    if(!editIdInput){
      editIdInput = document.createElement('input');
      editIdInput.type = 'hidden';
      editIdInput.id = 'editingId';
      creatorForm.appendChild(editIdInput);
    }
    editIdInput.value = ch.id;

    // change submit button text to indicate editing
    const submitBtn = creatorForm.querySelector('button[type="submit"]');
    if(submitBtn) submitBtn.textContent = 'Update Character';
  }

  // render existing custom characters with delete controls (expose render function)
  function renderCustomCharsListPublic(){
    renderCustomCharsList();
  }

  // initial render
  renderCustomCharsList();

  function showCreator(open = true) {
    if (creatorModal) {
      creatorModal.style.display = open ? 'flex' : 'none';
      creatorModal.setAttribute('aria-hidden', open ? 'false' : 'true');
      if(open) renderCustomCharsList();
      else {
        // when closing, clear any editing state in the form
        if (creatorForm) {
          const editIdInput = creatorForm.querySelector('#editingId');
          if (editIdInput) editIdInput.value = '';
          creatorForm.reset();
          const submitBtn = creatorForm.querySelector('button[type="submit"]');
          if(submitBtn) submitBtn.textContent = 'Save Character';
        }
      }
    }
  }

  // expose render function for external use (keeps compatibility)
  return { renderCustomCharsList: renderCustomCharsListPublic };
}