// New module: contains the main UI template previously embedded in js/ui-shell.js
export function tpl(){
  return `
  <main class="container">
    <header>
      <div class="top-nav">
        <div class="brand">
          <span class="brand-mark">MF</span>
          <span class="brand-title">Multifandom Studio Ultimate 4.0</span>
        </div>
        <nav class="nav-links" aria-label="Main navigation">
          <button class="nav-link active" id="nav-standard" title="Standard Episode/Movie Mode" type="button">Standard Mode</button>
          <button class="nav-link" id="nav-spinpasta" title="Horror/Spinpasta Mode" type="button">Spinpasta Mode</button>
          <button class="nav-link" id="nav-community" type="button">Community</button>
          <button class="nav-link" id="nav-saved" type="button">Saved</button>
          <button class="nav-link" id="nav-settings" type="button">Settings</button>
        </nav>
      </div>
      <h1>Multifandom Studio Ultimate 4.0</h1>
      <p class="tagline">Create short-to-feature-length scripts with fictional or real characters.</p>
      <div class="disclaimer-note" style="margin: 10px 0 20px; padding: 12px; border-radius: 12px; background: var(--accent-soft); color: var(--accent-strong); font-size: 0.85rem; border: 1px solid rgba(99, 102, 241, 0.2); display: flex; align-items: center; gap: 8px;">
        <span style="font-size: 1.2rem;">💡</span>
        <span>Due to scope limitations, some sources may be unavailable during high load.</span>
      </div>

      <button id="themeToggle" title="Toggle Dark Mode" style="margin-top:8px; background:#111827; color:#fff; padding:6px 10px; border-radius:6px;">Dark Mode</button>
    </header>

    <section class="controls">
      
      <div id="left-column-panels" style="display: flex; flex-direction: column; gap: 18px;">
        <div class="panel" id="controls-panel">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0;">
            <label for="title" style="margin-top:0; margin-bottom: 0;">Script Title</label>
            <button id="generateTitle" style="padding: 4px 8px; font-size: 0.9em; background: #6b7280; color: #fff;">Generate Title Idea</button>
          </div>
          <input id="title" placeholder="Enter a title (optional)" style="margin-top:6px" />
          <label for="genre">Genre</label>
          <select id="genre" aria-label="Genre">
            <option>Action</option>
            <option>Horror</option>
            <option>Comedy</option>
            <option>Sci Fi</option>
            <option>Crime Mystery</option>
            <option>Thriller</option>
            <option>Fantasy</option>
            <option>Adventure</option>
            <option>Romance</option>
            <option>Educational</option>
            <option>Drama</option>
            <option>Biopic</option>
            <option>Sports</option>
            <option>Martial Arts</option>
            <option>Document</option>
            <option>Reality</option>
            <option>Random</option>
            <option>Slice of Life</option>
          </select>

          <label for="format">Script Format</label>
          <select id="format" aria-label="Format">
            <option value="episode">TV / Web Episode</option>
            <option value="movie">Movie / Feature Film</option>
            <option value="spinpasta_episode">Spinpasta Episode</option>
            <option value="spinpasta_movie">Spinpasta Movie</option>
            <option value="theme_takeover">Theme Song Takeover</option>
            <option value="broken_karaoke">Broken Karaoke</option>
            <option value="chibi_tales">Chibi Tiny Tales</option>
          </select>

          <label for="length" id="length-label">Episode Length</label>
          <select id="length" aria-label="Length">
            <!-- options populated dynamically -->
          </select>

          <label for="tone">Tone / Notes (optional)</label>
          <input id="tone" placeholder="Add notes — e.g. darker, silly, family-friendly" />

          <label for="references">References (optional)</label>
          <input id="references" placeholder="e.g. In the style of Seinfeld, parody of Star Wars" />

          <div style="margin-top:12px; padding:12px; border-radius:12px; background:var(--accent-soft); border:1px dashed var(--accent);">
            <label for="visualReferenceInput" style="margin-top:0; color:var(--fg); font-weight:700">Visual Reference (Video or Screenshot)</label>
            <input type="file" id="visualReferenceInput" accept="image/*,video/*" style="margin-top:8px; padding: 4px; font-size: 0.8rem;" />
            <div id="visualReferenceStatus" style="display:none; font-size: 0.75rem; color: var(--accent); margin-top: 4px; font-weight:600;">Uploading file...</div>
            <div id="visualReferencePreview" style="display:none; margin-top:8px; position:relative;">
              <img id="imagePreview" src="" style="display:none; width:100%; border-radius:8px; border:1px solid var(--border-soft);" />
              <video id="videoPreview" controls style="display:none; width:100%; border-radius:8px; border:1px solid var(--border-soft);"></video>
              <button id="clearVisualReference" style="position:absolute; top:4px; right:4px; background:rgba(0,0,0,0.6); color:#fff; width:24px; height:24px; padding:0; display:flex; align-items:center; justify-content:center; border-radius:50%; z-index:10;">✕</button>
            </div>
            <p style="font-size:0.7rem; color:var(--muted); margin-top:4px;">Upload an image or short video to guide the AI's visual descriptions and set pieces.</p>
          </div>

          <label for="language">Script Language</label>
          <select id="language" aria-label="Script Language">
            <option value="English">English</option>
            <option value="Spanish">Spanish</option>
            <option value="French">French</option>
            <option value="German">German</option>
            <option value="Italian">Italian</option>
            <option value="Portuguese">Portuguese</option>
            <option value="Brazilian Portuguese">Brazilian Portuguese</option>
            <option value="Japanese">Japanese</option>
            <option value="Simplified Chinese">Simplified Chinese</option>
            <option value="Traditional Chinese">Traditional Chinese</option>
            <option value="Russian">Russian</option>
            <option value="Arabic">Arabic</option>
            <option value="Korean">Korean</option>
            <option value="Filipino (Tagalog)">Filipino (Tagalog)</option>
          </select>

          <label for="modifier-search">Modifiers (Search and select)</label>
          <input id="modifier-search" placeholder="Search modifiers..." style="margin-top:6px; margin-bottom:6px;" />
          <div id="modifiers" role="group" aria-label="Script Modifiers"></div>

          <div id="violenceContainer" style="margin-top:12px; display:none; border: 1px solid var(--muted); padding: 8px; border-radius: 6px;">
            <label for="violenceLevel" style="margin-top:0;">Violence Level</label>
            <select id="violenceLevel" aria-label="Violence Level">
              <option value="light">Light Violence (cartoonish injuries)</option>
              <option value="mild">Mild Violence (visible, non-fatal injuries, moderate blood)</option>
              <option value="strong">Strong Violence (explicit gore, dismemberment, trauma)</option>
            </select>
          </div>

          <div id="swearContainer" style="margin-top:12px; display:none; border: 1px solid var(--muted); padding: 8px; border-radius: 6px;">
            <label for="swearLevel" style="margin-top:0;">Swear Level</label>
            <select id="swearLevel" aria-label="Swear Level">
              <option value="mild">Mild (Pg-level, soft euphemisms)</option>
              <option value="medium">Medium (PG-13 level, "damn", "hell")</option>
              <option value="strong">Strong (R-rated, explicit profanity)</option>
            </select>
          </div>
          
          <div id="festivityContainer" style="margin-top:12px; display:none; border: 1px solid var(--muted); padding: 8px; border-radius: 6px;">
            <label for="festivityPick" style="margin-top:0;">Festivity Theme</label>
            <select id="festivityPick" aria-label="Festivity Theme">
              <!-- populated by js/ui-shell.js -->
            </select>
          </div>
          
          <div id="mashupContainer" style="margin-top:12px; display:none; border: 1px solid var(--muted); padding: 8px; border-radius: 6px;">
            <label for="mashupGenre" style="margin-top:0;">Genre Mashup Target</label>
            <select id="mashupGenre" aria-label="Genre Mashup Target">
              <!-- populated by js/ui-shell.js -->
            </select>
          </div>

          <div id="spinpastaTopicContainer" style="margin-top:12px; display:none; border: 1px solid #ef4444; padding: 10px; border-radius: 12px; background: rgba(239, 68, 68, 0.05);">
            <label style="margin-top:0; color:#ef4444; font-weight:700;">Spinpasta Topics (Quick Prompts)</label>
            <div id="spinpastaTopicList" style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">
              <!-- populated by js/main.js -->
            </div>
            <p style="font-size:0.7rem; color:var(--muted); margin-top:8px;">Select a topic to auto-fill the plot based on your chosen characters.</p>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px; border-top: 1px solid var(--border-soft); padding-top: 12px;">
            <label for="plot" style="margin-top:0; margin-bottom: 0;">Plot (optional)</label>
            <button id="generatePlotIdea" style="padding: 4px 8px; font-size: 0.9em; background: #6b7280; color: #fff;">Generate Plot Idea</button>
          </div>
          <textarea id="plot" rows="4" style="width:100%;padding:8px;margin-top:6px;border:1px solid #e6e9ef;border-radius:6px;font-size:0.95rem"></textarea>
          <textarea id="memory" style="display:none" aria-hidden="true"></textarea>

          <div class="actions" id="primary-actions"></div>
        </div>

        <!-- START Character Selection Panel -->
        <div class="panel" id="character-selection-panel">
          <h3 style="margin: 0 0 8px 0;">Character Selection</h3>
          <label for="character-search" style="margin-top: 0;">Search Characters</label>
          <input id="character-search" placeholder="Filter characters by name..." />

          <label for="source-search" style="margin-top: 12px;">Search Sources</label>
          <input id="source-search" placeholder="Filter source tabs by name..." />
          
          <div style="margin-top:12px; display:flex; flex-direction: column; gap: 8px;">
            <div style="display:flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;">
              <label style="margin-top:0; color:var(--muted); font-size:0.85rem;">Source Tabs</label>
              <div style="display:flex; gap: 6px; flex-wrap: wrap;">
                <button id="chibifyAll" title="Chibify All Selected" style="padding: 4px 8px; font-size: 0.75rem; background: #ec4899; color: #fff; border-radius: 4px;">Chibify Selected</button>
                <button id="normalizeAll" title="Normalize All Selected" style="padding: 4px 8px; font-size: 0.75rem; background: #6b7280; color: #fff; border-radius: 4px;">Normalize Selected</button>
                <button id="selectAllInTab" style="padding: 4px 8px; font-size: 0.75rem; background: #3b82f6; color: #fff; border-radius: 4px;">Select All in Tab</button>
              </div>
            </div>
          </div>
          <div id="source-tabs" class="tabs" role="tablist"></div>

          <div id="character-grids-container"></div>

          <div style="margin-top: 12px; border-top: 1px solid var(--muted); padding-top: 10px;">
            <label for="randomCharCount" style="margin-top:0; display: block; color:var(--muted); font-size:0.85rem;">Randomizer</label>
            <div style="display: flex; gap: 8px; align-items: center;">
              <input type="number" id="randomCharCount" value="5" min="1" max="50" style="width: 60px; padding: 6px;" />
              <label style="margin-top:0; display: flex; align-items: center; color:var(--fg); flex-grow: 1;">
                <input type="checkbox" id="includeCustomChars" checked style="width: auto; margin-right: 4px; display:inline-block; margin-top:0;"> 
                Include Custom
              </label>
              <button id="randomizeChars" style="padding: 6px 10px; background: #10b981;">Randomize</button>
            </div>
          </div>

          <div id="episode-reference-container" style="margin-top: 16px; border-top: 1px solid var(--border-soft); padding-top: 12px;">
            <label for="episode-select" style="margin-top:0; color:var(--muted); font-size:0.85rem;">Iconic Episode Reference (All Shows)</label>
            <select id="episode-select" style="margin-top:4px;">
              <option value="">(Search/Select an episode for inspiration)</option>
            </select>
            <div id="episode-summary" style="margin-top:6px; font-size:0.8rem; color:var(--muted); font-style:italic; padding: 0 4px;"></div>
          </div>
        </div>
        <!-- END Character Selection Panel -->
      </div>
      

      <div class="panel preview-panel" id="preview-panel">
        <h2 id="out-title">Your Script</h2>
        <div id="selectedChars" class="selected-list" aria-live="polite" aria-atomic="true" title="Characters selected for the script">No characters selected</div>
        <div id="output" class="output" contenteditable="false" aria-live="polite"></div>
      </div>
    </section>

    <!-- saved and community modals placeholders -->
    <div id="savedModal" class="modal" style="display:none" aria-hidden="true"></div>
    <div id="communityModal" class="modal" style="display:none" aria-hidden="true"></div>
    <div id="creatorModal" class="modal" style="display:none" aria-hidden="true"></div>
    <div id="modCreatorModal" class="modal" style="display:none" aria-hidden="true"></div>

    <div id="continuationModal" class="modal" style="display:none" aria-hidden="true">
      <div class="modal-content">
        <div class="modal-header">
          <h3>Continue Your Story</h3>
          <button id="closeContinuation" class="modal-close">✕</button>
        </div>
        <div class="panel" style="border:none; padding:0; background:transparent; box-shadow:none;">
          <label for="continuationType">Continuation Type</label>
          <select id="continuationType">
            <option value="sequel">Sequel (What happens next?)</option>
            <option value="prequel">Prequel (What happened before?)</option>
            <option value="simultaneous">Same Time (What else is happening?)</option>
            <option value="custom">Custom (Describe your own connection)</option>
          </select>
          
          <label for="continuationDetails">Continuation Details (Optional)</label>
          <textarea id="continuationDetails" rows="4" placeholder="e.g. Years later, character X returns with a secret..."></textarea>

          <div style="margin-top:12px; padding:12px; border-radius:12px; background:var(--accent-soft); border:1px dashed var(--border-soft);">
            <label for="importContinuationFile" style="margin-top:0; font-weight:700;">Continue from External File (.txt)</label>
            <input type="file" id="importContinuationFile" accept=".txt" style="margin-top:6px; padding:4px;" />
            <p style="font-size:0.75rem; color:var(--muted); margin-top:4px;">Upload an existing script to use as the "previous story" context.</p>
          </div>
          
          <div class="actions" style="margin-top:16px;">
            <button id="startContinuation" style="background:var(--accent); color:#fff; padding:10px 20px;">Generate Continuation</button>
            <button id="cancelContinuation" style="background:var(--border-soft); color:var(--fg); padding:10px 20px;">Cancel</button>
          </div>
        </div>
      </div>
    </div>

    <footer>
      <small>Multifandom Studio Ultimate 4.0 — quick drafts only. Characters reflect their well-known appearance and personality for creative use.</small>
    </footer>
    <div id="loading-overlay" class="loading-overlay" style="display:none">
      <div class="loading-spinner"></div>
      <div class="loading-text">Crafting Your Script...</div>
      <div class="loading-subtext">Collaborating with the creative AI spirits</div>
    </div>

  </main>
  `;
}
