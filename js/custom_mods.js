import { loadJSON, saveJSON, createEl } from './utils.js';

const CUSTOM_MODS_KEY = 'multifandom_custom_modifiers';

export function getCustomMods() {
  return loadJSON(CUSTOM_MODS_KEY, []);
}

function saveCustomMods(mods) {
  saveJSON(CUSTOM_MODS_KEY, mods);
}

export function saveNewCustomMod({ name, label, directive }) {
  const mods = getCustomMods();

  // Ensure the ID is unique and usable as a checkbox value/modifier key
  const baseId = name.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '').slice(0, 30);
  const id = baseId + '_' + Date.now().toString(36);

  if (!baseId) {
      throw new Error("Invalid internal name. Please use alphanumeric characters and spaces.");
  }

  // Check for conflicts with existing custom names
  if (mods.some(m => m.name.toLowerCase() === name.toLowerCase())) {
      throw new Error(`Modifier name '${name}' already exists.`);
  }

  const newMod = { id, name: name.trim(), label: label.trim(), directive: directive.trim() };
  mods.push(newMod);
  saveCustomMods(mods);
  return newMod;
}

export function deleteCustomMod(id) {
    let mods = getCustomMods();
    mods = mods.filter(m => m.id !== id);
    saveCustomMods(mods);
}

export function init(opts = {}) {
    const $ = opts.getElement;
    const creatorModal = opts.creatorModal;
    const closeCreatorBtn = opts.closeCreatorBtn;
    const openCreatorBtn = opts.openCreatorBtn;
    const creatorForm = opts.creatorForm;
    const customListEl = opts.customListEl;
    const refreshModifiers = opts.refreshModifiers;

    if (openCreatorBtn) openCreatorBtn.addEventListener('click', () => showCreator(true));
    if (closeCreatorBtn) closeCreatorBtn.addEventListener('click', () => showCreator(false));

    if (creatorForm) {
        creatorForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleFormSubmit(e.target);
        });
    }

    function handleFormSubmit(form) {
        const name = form.querySelector('#modName').value;
        const label = form.querySelector('#modLabel').value;
        const directive = form.querySelector('#modDirective').value;

        if (!name.trim() || !label.trim() || !directive.trim()) {
            alert('Name, Label, and Directive are required.');
            return;
        }

        try {
            saveNewCustomMod({ name, label, directive });
            showCreator(false);

            // Re-render modifier list in the main UI
            if (refreshModifiers) refreshModifiers();

            // Clear form
            form.reset();

        } catch(e) {
            console.error("Failed to save custom modifier:", e);
            alert(`Failed to save modifier: ${e.message}`);
        }
    }

    function renderCustomModsList() {
        if (!customListEl) return;
        const mods = getCustomMods();
        customListEl.innerHTML = '';
        if(!mods.length){ customListEl.innerHTML = '<div style="color:var(--muted)">No custom modifiers created yet.</div>'; return; }

        const list = document.createElement('ul');
        list.style.listStyle = 'none';
        list.style.padding = '0';
        list.style.margin = '0';

        mods.forEach(mod => {
            const li = createEl('li');
            li.style.display = 'flex';
            li.style.justifyContent = 'space-between';
            li.style.alignItems = 'flex-start';
            li.style.padding = '8px 0';
            li.style.borderBottom = '1px solid #eef2f7';

            const meta = createEl('div');
            meta.style.flex = '1';
            meta.innerHTML = `<div style="font-weight:700">${mod.label}</div><div style="font-size:0.8rem;color:var(--muted);white-space:pre-wrap;margin-top:2px;">${mod.directive.substring(0, 100)}...</div>`;

            const delBtn = createEl('button');
            delBtn.textContent = 'Delete';
            delBtn.style.padding = '6px 8px';
            delBtn.style.background = '#ef4444';
            delBtn.style.marginLeft = '8px';
            delBtn.addEventListener('click', () => {
                if (confirm(`Are you sure you want to delete custom modifier '${mod.name}'?`)) {
                    deleteCustomMod(mod.id);
                    renderCustomModsList();
                    if (refreshModifiers) refreshModifiers();
                }
            });

            li.appendChild(meta);
            li.appendChild(delBtn);
            list.appendChild(li);
        });
        customListEl.appendChild(list);
    }

    function showCreator(open = true) {
        if (creatorModal) {
            creatorModal.style.display = open ? 'flex' : 'none';
            creatorModal.setAttribute('aria-hidden', open ? 'false' : 'true');
            if(open) renderCustomModsList();
        }
    }
}