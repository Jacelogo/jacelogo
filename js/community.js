import { loadJSON, saveJSON, createEl } from './utils.js';

const COMMUNITY_SCRIPTS_KEY = 'multifandom_community_scripts';

export function init(opts = {}) {
    const $ = opts.getElement;
    const openBtn = opts.openCommunityBtn;
    const modal = opts.communityModal;
    const outTitleEl = opts.outTitleEl;
    const outputEl = opts.outputEl;

    if (openBtn) openBtn.addEventListener('click', () => showCommunity(true));

    function getScripts() { return loadJSON(COMMUNITY_SCRIPTS_KEY, []); }
    function saveScripts(arr) { saveJSON(COMMUNITY_SCRIPTS_KEY, arr); }

    function renderList() {
        const container = document.getElementById('communityList');
        if (!container) return;
        const scripts = getScripts();
        container.innerHTML = '';

        if (!scripts.length) {
            container.innerHTML = '<div style="color:var(--muted); text-align:center; padding: 20px;">No community scripts imported. Import .txt files to get started!</div>';
            return;
        }

        scripts.slice().reverse().forEach(s => {
            const el = createEl('div');
            el.style.display = 'flex';
            el.style.justifyContent = 'space-between';
            el.style.alignItems = 'center';
            el.style.padding = '12px';
            el.style.borderBottom = '1px solid var(--border-soft)';
            el.style.background = 'var(--bg-alt)';
            el.style.borderRadius = '12px';
            el.style.marginBottom = '8px';

            const left = createEl('div');
            left.style.flex = '1';
            left.innerHTML = `<div style="font-weight:700; color:var(--accent-strong)">${s.title || '(untitled)'}</div>
                             <div style="font-size:0.8rem; color:var(--muted)">${new Date(s.ts).toLocaleDateString()} • ${s.charsCount || 0} chars</div>`;

            const actions = createEl('div');
            actions.style.display = 'flex';
            actions.style.gap = '6px';

            const loadBtn = createEl('button');
            loadBtn.textContent = 'Load';
            loadBtn.style.background = 'var(--accent)';
            loadBtn.style.color = '#fff';
            loadBtn.addEventListener('click', () => {
                if (outTitleEl) outTitleEl.textContent = s.title;
                if (outputEl) outputEl.textContent = s.content;
                showCommunity(false);
            });

            const delBtn = createEl('button');
            delBtn.textContent = 'Delete';
            delBtn.style.background = '#ef4444';
            delBtn.style.color = '#fff';
            delBtn.addEventListener('click', () => {
                if (confirm(`Delete community script "${s.title}"?`)) {
                    const remaining = getScripts().filter(x => x.id !== s.id);
                    saveScripts(remaining);
                    renderList();
                }
            });

            actions.appendChild(loadBtn);
            actions.appendChild(delBtn);
            el.appendChild(left);
            el.appendChild(actions);
            container.appendChild(el);
        });
    }

    function handleImport(files) {
        if (!files.length) return;
        
        Array.from(files).forEach(file => {
            if (!file.name.toLowerCase().endsWith('.txt')) {
                alert(`File ${file.name} is not a .txt file.`);
                return;
            }

            const reader = new FileReader();
            reader.onload = (e) => {
                const content = e.target.result;
                const scripts = getScripts();
                const id = 'c_' + Date.now() + Math.random().toString(36).slice(2, 6);
                
                const firstLine = content.split('\n')[0].trim();
                let title = file.name.replace('.txt', '');
                if (firstLine && firstLine.length < 50 && !firstLine.includes('INT.') && !firstLine.includes('EXT.')) {
                    title = firstLine;
                }

                scripts.push({
                    id,
                    ts: Date.now(),
                    title: title,
                    content: content,
                    charsCount: content.length
                });

                saveScripts(scripts);
                renderList();
            };
            reader.readAsText(file);
        });
    }

    function showCommunity(open = true) {
        if (modal) {
            modal.style.display = open ? 'flex' : 'none';
            modal.setAttribute('aria-hidden', open ? 'false' : 'true');
            if (open) {
                modal.innerHTML = `
                    <div class="modal-content">
                        <div class="modal-header">
                            <h3>Community Script Hub</h3>
                            <button id="closeCommunity" class="modal-close">✕</button>
                        </div>
                        <div style="margin-bottom: 16px; padding: 12px; border-radius: 16px; background: var(--accent-soft); border: 1px solid var(--border-soft);">
                            <label for="importCommFile" style="margin-top:0; color:var(--fg); font-weight:700">Import .txt Community Scripts</label>
                            <input type="file" id="importCommFile" accept=".txt" multiple style="margin-top:8px; padding: 8px; border-style: dashed;" />
                            <p style="font-size:0.75rem; color:var(--muted); margin-top:4px;">Upload scripts shared by others to view and edit them locally.</p>
                        </div>
                        <div id="communityList" style="max-height: 350px; overflow-y: auto; padding-right: 4px;"></div>
                    </div>
                `;
                document.getElementById('closeCommunity').onclick = () => showCommunity(false);
                document.getElementById('importCommFile').onchange = (e) => handleImport(e.target.files);
                renderList();
            }
        }
    }

    return { showCommunity };
}