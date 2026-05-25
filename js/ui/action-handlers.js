import { generateScriptWithAI } from '../generator.js';
import { refreshSelectedList, getAllCharacters } from './renderer.js';
import { loadJSON } from '../utils.js';

let lastGenOpts = null;
let isEditing = false;

function canUseWebsim() {
    return typeof globalThis !== 'undefined' && globalThis.websim && typeof globalThis.websim.upload === 'function';
}

export function getRandomUnique(arr, n) {
    const shuffled = arr.slice();
    let i = arr.length,
        min = i - n,
        temp,
        index;
    
    // Fisher-Yates shuffle adaptation to select N items efficiently
    while (i-- > min) {
        index = Math.floor((i + 1) * Math.random());
        temp = shuffled[index];
        shuffled[index] = shuffled[i];
        shuffled[i] = temp;
    }
    return shuffled.slice(min);
}


export function setupPrimaryControls(opts) {
    const { 
        $, 
        out, outTitle, 
        genBtn, tryAgainBtn, regenBtn, clearBtn, 
        copyBtn, downloadBtn, saveBtn, 
        editScriptBtn, unselectBtn, 
        plotEl, memoryEl,
        refreshSelectedList 
    } = opts;

    const continueBtn = $('#continueScript');
    const contModal = $('#continuationModal');
    const closeContBtn = $('#closeContinuation');
    const cancelContBtn = $('#cancelContinuation');
    const startContBtn = $('#startContinuation');
    const loadingOverlay = $('#loading-overlay');

    if (editScriptBtn && out) {
        editScriptBtn.addEventListener('click', () => {
          isEditing = !isEditing;
          
          if (isEditing) {
            // Start editing
            out.setAttribute('contenteditable', 'true');
            out.focus();
            editScriptBtn.textContent = 'Stop Editing';
            editScriptBtn.style.background = '#dc2626'; // Red color for stop/danger
            out.classList.add('editing-active'); // Add class for styling feedback
            // Disable other generation/state modification actions while editing
            genBtn.disabled = true;
            if(regenBtn && lastGenOpts) regenBtn.disabled = true;
            if(clearBtn) clearBtn.disabled = true;
          } else {
            // Stop editing (automatically saves changes to the DOM element)
            out.setAttribute('contenteditable', 'false');
            editScriptBtn.textContent = 'Edit Script';
            editScriptBtn.style.background = '#f59e0b'; // Orange color
            out.classList.remove('editing-active');
            // Re-enable buttons
            genBtn.disabled = false;
            if(regenBtn && lastGenOpts) regenBtn.disabled = false;
            if(clearBtn) clearBtn.disabled = false;
            
            // Ensure the script content is clean after editing (remove unnecessary newlines/whitespace)
            out.textContent = out.textContent.trim();
          }
        });
    }

    // --- Visual Reference logic ---
    const visualInput = $('#visualReferenceInput');
    const visualPreview = $('#visualReferencePreview');
    const visualStatus = $('#visualReferenceStatus');
    const imagePreview = $('#imagePreview');
    const videoPreview = $('#videoPreview');
    const clearVisualBtn = $('#clearVisualReference');
    
    let currentVisualUrl = null;
    let currentVisualType = null; // 'image' or 'video'

    if (visualInput) {
        visualInput.addEventListener('change', async (e) => {
            const file = e.target.files[0];
            if (!file) return;

            if (visualStatus) {
                visualStatus.style.display = 'block';
                visualStatus.textContent = 'Uploading visual reference...';
            }

            try {
                // Determine file type
                const isVideo = file.type.startsWith('video/');
                currentVisualType = isVideo ? 'video' : 'image';

                // Upload to websim bucket when available; otherwise fall back to a local object URL
                currentVisualUrl = canUseWebsim()
                    ? await globalThis.websim.upload(file)
                    : URL.createObjectURL(file);

                // Setup Previews
                if (visualPreview) visualPreview.style.display = 'block';
                
                if (isVideo) {
                    if (imagePreview) imagePreview.style.display = 'none';
                    if (videoPreview) {
                        videoPreview.style.display = 'block';
                        videoPreview.src = currentVisualUrl;
                    }
                } else {
                    if (videoPreview) videoPreview.style.display = 'none';
                    if (imagePreview) {
                        imagePreview.style.display = 'block';
                        imagePreview.src = currentVisualUrl;
                    }
                }

                if (visualStatus) {
                    visualStatus.style.display = 'block';
                    visualStatus.textContent = canUseWebsim() ? '✓ Uploaded successfully' : '✓ Loaded locally';
                    setTimeout(() => { visualStatus.style.display = 'none'; }, 2000);
                }
            } catch (err) {
                console.error("Upload failed:", err);
                if (visualStatus) {
                    visualStatus.textContent = '✗ Upload failed. Try again.';
                    visualStatus.style.color = '#ef4444';
                }
            }
        });
    }

    if (clearVisualBtn) {
        clearVisualBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            currentVisualUrl = null;
            currentVisualType = null;
            if (visualInput) visualInput.value = '';
            if (visualPreview) visualPreview.style.display = 'none';
            if (imagePreview) imagePreview.src = '';
            if (videoPreview) { videoPreview.src = ''; videoPreview.load(); }
        });
    }

    // --- Helper function to collect generation options ---
    function collectGenerationOptions() {
        const title = $('#title').value.trim();
        const genre = $('#genre').value;
        const format = $('#format').value;
        const lengthRange = $('#length').value;
        const tone = $('#tone').value.trim();
        let references = $('#references').value.trim();
        const plot = $('#plot').value.trim();

        // Include selected episode as a reference
        const epSelect = document.getElementById('episode-select');
        if (epSelect && epSelect.value) {
            const epTitle = epSelect.options[epSelect.selectedIndex].text;
            const epSummary = epSelect.options[epSelect.selectedIndex].dataset.summary;
            const epRef = `Reference Episode: "${epTitle}" (${epSummary})`;
            references = references ? `${references}; ${epRef}` : epRef;
        }
        const memory = $('#memory').value.trim();
        const language = $('#language').value;

        // Collect modifiers
        const modifiers = [];
        document.querySelectorAll('#modifiers input[type="checkbox"]:checked').forEach(cb=>{
          modifiers.push(cb.value);
        });

        // Enforce unscripted: only allow if no plot text provided
        if(modifiers.includes('unscripted') && plot && String(plot).trim().length){
          // remove it silently and inform user
          const idx = modifiers.indexOf('unscripted');
          if(idx !== -1) modifiers.splice(idx,1);
          alert('Unscripted modifier requires an empty Plot field. It has been disabled because a plot was provided.');
        }

        const mashupPick = (document.getElementById('mashupGenre') && document.getElementById('mashupGenre').value) || '';
        let finalGenreValue = genre;
        if(modifiers.includes('genre_mashup') && mashupPick){
          finalGenreValue = `${genre} / ${mashupPick}`;
        }
        const festivityPick = (document.getElementById('festivityPick') && document.getElementById('festivityPick').value) || '';
        const violencePick = (document.getElementById('violenceLevel') && document.getElementById('violenceLevel').value) || 'light';
        const swearPick = (document.getElementById('swearLevel') && document.getElementById('swearLevel').value) || 'mild';

        // Collect selected characters
        const allChars = getAllCharacters(true); // Get all known characters
        const characters = [];
        document.querySelectorAll('.char-card.selected').forEach(card=>{
          const id = card.dataset.id;
          const sourceChar = allChars.find(c => c.id === id); // Find the full data object
          
          if (sourceChar) {
            // Merge display-specific data (version, selected status) with source data
            const charData = { 
                ...sourceChar,
                // Ensure localizedNames is present, even if empty (necessary for generator.js logic)
                localizedNames: sourceChar.localizedNames || {}
            };
            const sel = card.querySelector('select');
            charData.version = card.dataset.version || '';
            charData.displayVersionText = sel ? sel.options[sel.selectedIndex].text : card.dataset.versionName || charData.version;

            // CRITICAL: Override name and description if a version is selected and the selector populated the dataset attributes
            if (card.dataset.versionName) {
                charData.name = card.dataset.versionName;
                charData.desc = card.dataset.versionDesc || charData.desc;
            }

            // Get assigned role from the selected list UI
            const selectedItem = document.querySelector(`.selected-item[data-id="${id}"]`);
            const roleSel = selectedItem?.querySelector('.role-select');
            if (roleSel) charData.assignedRole = roleSel.value;

            characters.push(charData);
          } else {
            // Fallback for custom or missing data (custom chars don't need localized names for now)
            characters.push({ 
              id, 
              name: card.dataset.versionName || card.querySelector('.char-name').textContent || id, // Use version name if available
              desc: card.dataset.versionDesc || card.querySelector('.char-desc').textContent || '', // Use version desc if available
              avatar: card.querySelector('.char-avatar').textContent || '', 
              version: card.dataset.version || '',
              localizedNames: {} // Ensure this is present
            });
          }
        });

        if(!characters.length){
          alert('Please select at least one character.');
          return null;
        }

        return { 
            title, genre: finalGenreValue, lengthRange, format, characters, tone, references, plot, modifiers, 
            previousScript: memory, outputEl: out, outTitleEl: outTitle, 
            festivity: festivityPick, violence: violencePick, swear: swearPick, language,
            imageUrl: currentVisualType === 'image' ? currentVisualUrl : null,
            videoUrl: currentVisualType === 'video' ? currentVisualUrl : null
        };
    }

    // --- Generation Handler ---
    const handleGenerate = async ()=>{
        const opts = collectGenerationOptions();
        if (!opts) return;

        lastGenOpts = opts;
        const tryAgainBtnEl = document.getElementById('tryAgain');
        if (tryAgainBtnEl) tryAgainBtnEl.style.display = 'none';

        genBtn.disabled = true;
        if (tryAgainBtnEl) tryAgainBtnEl.disabled = true;
        if (loadingOverlay) loadingOverlay.style.display = 'flex';
        
        try {
            await generateScriptWithAI(opts);
        } catch (err) {
            console.error('Generation failed:', err);
            // Error messaging is already handled inside generateScriptWithAI (it writes to outputEl)
        } finally {
            genBtn.disabled = false;
            if (tryAgainBtnEl) tryAgainBtnEl.disabled = false;
            if (loadingOverlay) loadingOverlay.style.display = 'none';
        }
        
        // show action buttons after successful generation (if output looks valid and not an error message)
        if (out.textContent && out.textContent.length > 200 && !out.textContent.includes('An error occurred')) {
            regenBtn.style.display = 'inline-block';
            copyBtn.style.display = 'inline-block';
            downloadBtn.style.display = 'inline-block';
            saveBtn.style.display = 'inline-block';
            if(continueBtn) continueBtn.style.display = 'inline-block';
            if(editScriptBtn) editScriptBtn.style.display = 'inline-block';
        }
    };

    genBtn.addEventListener('click', handleGenerate);

    if (tryAgainBtn) {
        tryAgainBtn.addEventListener('click', handleGenerate);
    }

    // --- Regenerate Handler ---
    regenBtn.addEventListener('click', async ()=>{
        if(!lastGenOpts) return;
        
        // Ensure we use the current output content as context
        lastGenOpts.previousScript = out.textContent || lastGenOpts.previousScript || '';
        
        regenBtn.disabled = true;
        regenBtn.textContent = 'Regenerating...';
        if (loadingOverlay) loadingOverlay.style.display = 'flex';
        
        try {
            await generateScriptWithAI(lastGenOpts);
        } catch (err) {
            console.error('Regeneration failed:', err);
        } finally {
            regenBtn.disabled = false;
            regenBtn.textContent = 'Regenerate';
            if (loadingOverlay) loadingOverlay.style.display = 'none';
        }
    });

    // --- Clear Handler ---
    clearBtn.addEventListener('click', ()=>{
        $('#title').value = '';
        $('#genre').value = 'Action';
        $('#length').value = '7000-10000';
        $('#tone').value = '';
        $('#plot').value = '';
        memoryEl.value = '';
        $('#language').value = 'English';
        out.textContent = '';
        outTitle.textContent = 'Your Script';
        document.querySelectorAll('.char-card.selected').forEach(c=>c.classList.remove('selected'));
        document.querySelectorAll('#modifiers input[type="checkbox"]').forEach(cb=>cb.checked=false);
        refreshSelectedList();
        
        // Hide post-generation buttons
        regenBtn.style.display = 'none';
        copyBtn.style.display = 'none';
        downloadBtn.style.display = 'none';
        saveBtn.style.display = 'none';
        if(continueBtn) continueBtn.style.display = 'none';
        if(editScriptBtn) editScriptBtn.style.display = 'none';
        
        lastGenOpts = null;
    });

    // --- Copy Handler ---
    copyBtn.addEventListener('click', ()=>{
        const text = out.textContent;
        if(!text) { alert('No script to copy.'); return; }
        navigator.clipboard.writeText(text).then(()=>{
          const orig = copyBtn.textContent;
          copyBtn.textContent = 'Copied!';
          setTimeout(()=>copyBtn.textContent=orig, 1500);
        }).catch(e=>console.error(e));
    });

    // --- Download Handler ---
    downloadBtn.addEventListener('click', ()=>{
        const text = out.textContent;
        if(!text) { alert('No script to download.'); return; }
        const title = ($('#title').value.trim() || 'script');
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${title}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    });

    // --- Continuation Handlers ---
    if (continueBtn) {
        continueBtn.addEventListener('click', () => {
            contModal.style.display = 'flex';
            contModal.setAttribute('aria-hidden', 'false');
        });
    }

    const closeContinuation = () => {
        contModal.style.display = 'none';
        contModal.setAttribute('aria-hidden', 'true');
        $('#continuationDetails').value = '';
    };

    if (closeContBtn) closeContBtn.addEventListener('click', closeContinuation);
    if (cancelContBtn) cancelContBtn.addEventListener('click', closeContinuation);

    const importContFile = $('#importContinuationFile');
    let importedMemory = '';

    if (importContFile) {
        importContFile.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (event) => {
                importedMemory = event.target.result;
                // Provide visual feedback
                const label = document.querySelector('label[for="importContinuationFile"]');
                if (label) label.textContent = `✓ Loaded: ${file.name}`;
            };
            reader.readAsText(file);
        });
    }

    if (startContBtn) {
        startContBtn.addEventListener('click', async () => {
            const details = $('#continuationDetails').value.trim();
            const type = $('#continuationType').value;
            const currentTitle = $('#title').value.trim() || 'Your Script';
            
            // Use imported content if available, otherwise fallback to current output
            const contentToContinue = importedMemory || out.textContent;

            if (!contentToContinue || !contentToContinue.trim()) {
                alert("Please import a script or generate one first to create a continuation.");
                return;
            }

            // 1. Save content to memory
            memoryEl.value = contentToContinue;

            // 2. Auto-save current if it was generated (not imported)
            if (!importedMemory) {
                saveBtn.click();
            }

            // 3. Update Title
            const prefixes = {
                sequel: 'Sequel: ',
                prequel: 'Prequel: ',
                simultaneous: 'Parallel: ',
                custom: 'Continuation: '
            };
            $('#title').value = (prefixes[type] || '') + currentTitle;
            outTitle.textContent = $('#title').value;

            // 4. Update Plot for the AI
            let newPlot = '';
            if (type === 'sequel') newPlot = `Write a sequel to the previous story. ${details}`;
            else if (type === 'prequel') newPlot = `Write a prequel showing events that happened before the previous story. ${details}`;
            else if (type === 'simultaneous') newPlot = `Write a story happening at the same time as the previous one, but focusing on these different angles or events. ${details}`;
            else newPlot = details;

            plotEl.value = newPlot;
            
            // Reset imported state for next time
            importedMemory = '';
            if (importContFile) importContFile.value = '';
            const label = document.querySelector('label[for="importContinuationFile"]');
            if (label) label.textContent = 'Continue from External File (.txt)';

            closeContinuation();
            
            // 5. Trigger new generation
            await handleGenerate();
        });
    }

    // --- Save Script Handler ---
    saveBtn.addEventListener('click', ()=>{
        const text = out.textContent;
        if(!text) { alert('No script to save.'); return; }
        const title = $('#title').value.trim() || '(untitled)';
        const genre = $('#genre').value;
        const lengthRange = $('#length').value;

        // Load existing saved scripts
        let saved = [];
        try { saved = loadJSON('multifandom_saved_scripts', []); } catch(e){}

        // Add new script
        const id = 's_' + Date.now() + Math.random().toString(36).slice(2,6);
        saved.push({
          id, title, genre, lengthRange,
          content: text,
          ts: Date.now()
        });
        localStorage.setItem('multifandom_saved_scripts', JSON.stringify(saved));

        const btn = saveBtn;
        const orig = btn.textContent;
        btn.textContent = 'Saved!';
        setTimeout(()=>btn.textContent=orig, 1500);
    });
    
    // --- Unselect All characters button ---
    if(unselectBtn){
        unselectBtn.addEventListener('click', ()=>{
            document.querySelectorAll('.char-card.selected').forEach(c=>c.classList.remove('selected'));
            if(refreshSelectedList) refreshSelectedList();
        });
    }

    // --- Select All In Tab button ---
    const selectAllInTabBtn = $('#selectAllInTab');
    if(selectAllInTabBtn && refreshSelectedList){
      selectAllInTabBtn.addEventListener('click', ()=>{
        const activeGrid = document.querySelector('.char-grid.active');
        if(activeGrid){
          activeGrid.querySelectorAll('.char-card').forEach(c => {
            if (c.style.display !== 'none') {
                c.classList.add('selected');
            }
          });
          refreshSelectedList();
        }
      });
    }

    // --- Chibify All Selected button ---
    const chibifyBtn = $('#chibifyAll');
    const chibiKeywords = ['chibi', 'adventure', 'baby', 'young', 'child', 'mini', 'tiny', 'toon', 'animated', 'small'];
    
    if(chibifyBtn){
      chibifyBtn.addEventListener('click', ()=>{
        const selected = document.querySelectorAll('.char-card.selected');
        let changed = 0;
        selected.forEach(card => {
          const sel = card.querySelector('select');
          if(!sel) return;
          const options = Array.from(sel.options);
          // Look for best match for "chibi-style"
          const bestIdx = options.findIndex(opt => 
            chibiKeywords.some(k => opt.text.toLowerCase().includes(k))
          );
          if(bestIdx !== -1 && sel.selectedIndex !== bestIdx){
            sel.selectedIndex = bestIdx;
            sel.dispatchEvent(new Event('change', { bubbles: true }));
            changed++;
          }
        });
        if(changed > 0 && refreshSelectedList) refreshSelectedList();
      });
    }

    // --- Normalize All Selected button ---
    const normalizeBtn = $('#normalizeAll');
    if(normalizeBtn){
      normalizeBtn.addEventListener('click', ()=>{
        const selected = document.querySelectorAll('.char-card.selected');
        let changed = 0;
        selected.forEach(card => {
          const sel = card.querySelector('select');
          if(!sel) return;
          const options = Array.from(sel.options);
          let normIdx = options.findIndex(opt => 
            ['normal', 'original', 'classic', 'default'].some(k => opt.text.toLowerCase().includes(k))
          );
          if(normIdx === -1) normIdx = 0;
          if(sel.selectedIndex !== normIdx){
            sel.selectedIndex = normIdx;
            sel.dispatchEvent(new Event('change', { bubbles: true }));
            changed++;
          }
        });
        if(changed > 0 && refreshSelectedList) refreshSelectedList();
      });
    }

    // --- Select All characters button ---
    const selectAllBtn = $('#selectAllChars');
    if(selectAllBtn && refreshSelectedList){
      selectAllBtn.addEventListener('click', ()=>{
        // Select all character cards
        document.querySelectorAll('.char-card').forEach(c=>c.classList.add('selected'));
        refreshSelectedList();
        
        // Optional: Flash the button
        selectAllBtn.textContent = 'All Selected!';
        setTimeout(() => selectAllBtn.textContent = 'Select ALL Chars', 1000);
      });
    }


    // --- Randomizer logic ---
    const randomizeBtn = $('#randomizeChars');
    if (randomizeBtn) {
        randomizeBtn.addEventListener('click', () => {
          const countEl = $('#randomCharCount');
          const includeCustomEl = $('#includeCustomChars');
          let count = parseInt(countEl.value, 10);
          const includeCustom = includeCustomEl.checked;
    
          if (isNaN(count) || count < 1) {
            alert('Please enter a valid number of characters.');
            return;
          }
          // Clamp count to max 50
          count = Math.min(50, Math.max(1, count));
          countEl.value = count;
          
          const availableChars = getAllCharacters(includeCustom);
          
          if (availableChars.length === 0) {
            alert('No characters available for randomization.');
            return;
          }
          
          const maxCount = Math.min(count, availableChars.length);
          
          // Get N random unique characters
          const selectedRandom = getRandomUnique(availableChars, maxCount);
    
          // 1. Clear existing selections across all tabs
          document.querySelectorAll('.char-card.selected').forEach(c => c.classList.remove('selected'));
    
          // 2. Select the randomized characters
          selectedRandom.forEach(ch => {
            // Need to find the correct card based on ID across all grids
            const card = document.querySelector(`.char-card[data-id="${ch.id}"]`);
            if (card) {
              card.classList.add('selected');

              // --- NEW: Randomize Version if selector exists ---
              const versionSelector = card.querySelector('select');
              if (versionSelector) {
                  const options = Array.from(versionSelector.options);
                  if (options.length > 1) {
                      // Select a random option
                      let randomIndex;
                      // Ensure a different version is picked if possible (prevents always picking the same option if randomization is trivial)
                      let attempts = 0;
                      do {
                          randomIndex = Math.floor(Math.random() * options.length);
                          attempts++;
                      } while (options[randomIndex].value === versionSelector.value && options.length > 2 && attempts < 10);
                      
                      versionSelector.value = options[randomIndex].value;
                      
                      // Trigger change event to update display/data attributes (this triggers logic in js/ui/version-selectors.js)
                      versionSelector.dispatchEvent(new Event('change', { bubbles: true }));
                  }
              }
              // --- END NEW LOGIC ---

            } else {
              console.warn(`Could not find card for character ID: ${ch.id}`);
            }
          });

          // 3. Update the display list
          refreshSelectedList();
          
          // Optional: Flash the button
          randomizeBtn.textContent = `Selected ${maxCount} chars!`;
          setTimeout(() => randomizeBtn.textContent = 'Randomize', 1000);
        });
    }
}

// EOF sentinel to ensure module file terminates cleanly and prevents "Unexpected end of input"
export const __UI_ACTION_HANDLERS_EOF = true;
