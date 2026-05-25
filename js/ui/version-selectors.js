// new module: attach version selectors for characters that need them
import { createEl } from '../utils.js';
import { SOUTH_PARK_VERSIONS } from '../data/southpark.js'; // Import the new data
import { getAllCharacters } from './renderer.js';

// mapping helpers for various groups
// const fnafAnimatronics = ['freddy','bonnie','chica','foxy','golden_freddy'];

function attachDynamicSelector(card) {
  const id = card.dataset.id;
  if (card.dataset.versionAttached) return;
  
  // NEW: Skip South Park characters as they are handled explicitly below
  if (card.closest('#southpark')) return;

  // Find the full character data object to check for 'versions' field
  const allChars = getAllCharacters(true);
  const charData = allChars.find(c => c.id === id && c.versions);

  if (!charData || !charData.versions) return;
  
  const versions = charData.versions;
  const avatar = card.querySelector('.char-avatar');

  // Skip if already applied
  if (card.querySelector('select')) return;

  const sel = createEl('select');
  Object.entries(versions).forEach(([vId, vData]) => {
      const o = document.createElement('option');
      o.value = vId;
      o.textContent = vData.name;
      // Set the default version to the base ID match if possible
      if (vId === id) {
        o.selected = true;
      }
      sel.appendChild(o);
  });

  const defaultVersionId = Object.keys(versions)[0];
  const initialSelection = versions[sel.value] || versions[defaultVersionId];

  const updateCardDisplay = (vData) => {
      card.dataset.version = vData.id || defaultVersionId;
      avatar.textContent = vData.avatar;
      card.title = `${vData.name} — ${vData.desc}`;
      
      card.querySelector('.char-name').textContent = vData.name;
      card.querySelector('.char-desc').textContent = vData.desc;
      
      card.dataset.versionName = vData.name;
      card.dataset.versionDesc = vData.desc;
  }
  
  // Set initial display based on selection
  updateCardDisplay(initialSelection);

  sel.addEventListener('change', ()=>{ 
      const vId = sel.value; 
      const vData = versions[vId];
      updateCardDisplay(vData);

      if (card.classList.contains('selected') && window.refreshSelectedList) {
          window.refreshSelectedList();
      }
  });
  sel.addEventListener('click',(e)=>e.stopPropagation());
  avatar.style.flex='0 0 auto';
  card.insertBefore(sel, card.querySelector('.char-meta'));
  card.dataset.versionAttached = '1';
}


export function attachVersionSelectors(){
  
  document.querySelectorAll('.char-card').forEach(card=>{
      // Try generic dynamic attachment first
      attachDynamicSelector(card);
  });

  // South Park special selectors
  document.querySelectorAll('#southpark .char-card').forEach(card=>{
    const id = card.dataset.id;
    const avatar = card.querySelector('.char-avatar');
    
    // Function to apply selectors based on shared logic
    function applySelector(versions, key) {
        // Prevent re-initialization
        if (!versions || card.dataset[key]) return;
        
        const sel = createEl('select');
        Object.entries(versions).forEach(([vId, vData]) => {
            const o = document.createElement('option'); 
            o.value = vId; 
            o.textContent = vData.name; 
            sel.appendChild(o); 
        });

        // Set initial state from the 'normal' version
        card.dataset.version = 'normal';
        
        const updateCardDisplay = (vData) => {
            card.dataset.version = vData.id || 'normal'; 
            avatar.textContent = vData.avatar; 
            card.title = `${vData.name} — ${vData.desc}`; 
            
            // Update the display text for selection lists/UI immediately
            card.querySelector('.char-name').textContent = vData.name;
            card.querySelector('.char-desc').textContent = vData.desc;

            // Also update the hidden dataset elements used by action-handlers.js to retrieve details
            if (vData.id) { // Fix: use vData.id if available, otherwise just rely on the name/desc set above
                card.dataset.version = vData.id;
            } else {
                card.dataset.version = 'normal'; // fallback
            }

            card.dataset.versionName = vData.name;
            card.dataset.versionDesc = vData.desc;
        }
        
        updateCardDisplay(versions.normal); // Initialize card text

        sel.addEventListener('change', ()=>{ 
            const vId = sel.value; 
            const vData = versions[vId];
            updateCardDisplay(vData);

            // If the card is selected, force a refresh of the UI display list
            if (card.classList.contains('selected') && window.refreshSelectedList) {
                window.refreshSelectedList();
            }
        });
        sel.addEventListener('click',(e)=>e.stopPropagation());
        avatar.style.flex='0 0 auto';
        card.insertBefore(sel, card.querySelector('.char-meta'));
        card.dataset[key] = '1';
    }

    if(id === 'cartman' && SOUTH_PARK_VERSIONS.cartman){ applySelector(SOUTH_PARK_VERSIONS.cartman, '_cartman'); }
    if(id === 'kyle' && SOUTH_PARK_VERSIONS.kyle){ applySelector(SOUTH_PARK_VERSIONS.kyle, '_kyle'); }
    if(id === 'tolkien' && SOUTH_PARK_VERSIONS.tolkien){ applySelector(SOUTH_PARK_VERSIONS.tolkien, '_tolkien'); }
    if(id === 'kenny' && SOUTH_PARK_VERSIONS.kenny){ applySelector(SOUTH_PARK_VERSIONS.kenny, '_kenny'); }
    if(id === 'butters' && SOUTH_PARK_VERSIONS.butters){ applySelector(SOUTH_PARK_VERSIONS.butters, '_butters'); }
    if(id === 'jimmy_sp' && SOUTH_PARK_VERSIONS.jimmy){ applySelector(SOUTH_PARK_VERSIONS.jimmy, '_jimmy'); }
    if(id === 'stan' && SOUTH_PARK_VERSIONS.stan){ applySelector(SOUTH_PARK_VERSIONS.stan, '_stan'); }
    if(id === 'clyde' && SOUTH_PARK_VERSIONS.clyde){ applySelector(SOUTH_PARK_VERSIONS.clyde, '_clyde'); }
    if(id === 'tweek' && SOUTH_PARK_VERSIONS.tweek){ applySelector(SOUTH_PARK_VERSIONS.tweek, '_tweek'); }
    if(id === 'craig' && SOUTH_PARK_VERSIONS.craig){ applySelector(SOUTH_PARK_VERSIONS.craig, '_craig'); }
  });
}