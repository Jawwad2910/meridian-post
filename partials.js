// ===== SHARED HTML PARTIALS =====

function getNavHTML(activePage) {
  return `
<nav>
  <a class="nav-logo" href="index.html"><span>M</span>eridian Post</a>
  <ul class="nav-links">
    <li><a href="index.html" ${activePage==='home'?'class="active"':''}>Home</a></li>
    <li><a href="geopolitics.html" ${activePage==='geopolitics'?'class="active"':''}>Geopolitics</a></li>
    <li><a href="world-politics.html" ${activePage==='world'?'class="active"':''}>World Politics</a></li>
    <li><a href="markets.html" ${activePage==='markets'?'class="active"':''}>Markets</a></li>
    <li><a href="tech.html" ${activePage==='tech'?'class="active"':''}>Technology</a></li>
    <li><a href="opinion.html" ${activePage==='opinion'?'class="active"':''}>Opinion</a></li>
  </ul>
  <div class="nav-right">
    <button class="theme-toggle" id="themeBtn" onclick="toggleTheme()" title="Toggle theme">☀️</button>
    <button class="btn-writer" onclick="openWriter()">✦ AI Writer</button>
    <div class="hamburger" onclick="toggleMobileNav()">
      <span></span><span></span><span></span>
    </div>
  </div>
</nav>
<div class="mobile-nav" id="mobileNav">
  <a href="index.html">Home</a>
  <a href="geopolitics.html">Geopolitics</a>
  <a href="world-politics.html">World Politics</a>
  <a href="markets.html">Markets</a>
  <a href="tech.html">Technology</a>
  <a href="opinion.html">Opinion</a>
  <a href="#" onclick="openWriter()">✦ AI Article Writer</a>
</div>`;
}

function getTickerHTML() {
  return `
<div class="ticker">
  <div class="ticker-label">Live Markets</div>
  <div style="overflow:hidden;flex:1;">
    <div class="ticker-track" id="tickerTrack"></div>
  </div>
</div>`;
}

function getWriterModalHTML() {
  return `
<div class="modal-overlay" id="writerModal">
  <div class="modal">
    <div class="modal-header">
      <div>
        <div class="modal-title">✦ AI Article Writer</div>
        <div style="font-size:0.72rem;color:var(--muted);margin-top:3px;">Type a headline — get a full professional article instantly</div>
      </div>
      <button class="modal-close" onclick="closeWriter()">×</button>
    </div>
    <div class="modal-body">
      <div class="form-group">
        <label class="form-label">Headline or Topic *</label>
        <input class="form-input" id="headlineInput" placeholder="e.g. Iran Nuclear Talks Collapse as US Imposes Sanctions" />
      </div>
      <div class="form-group">
        <label class="form-label">Category</label>
        <select class="form-select" id="categoryInput">
          <option>Geopolitics</option>
          <option>World Politics</option>
          <option>Markets</option>
          <option>Technology</option>
          <option>Opinion</option>
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Additional Context (optional)</label>
        <textarea class="form-textarea" id="contextInput" placeholder="Add any details, angle, or background info..."></textarea>
      </div>
      <button class="btn-generate" id="generateBtn" onclick="generateArticle()">
        <span id="btnText">Generate Article</span>
        <div class="spinner" id="spinner"></div>
      </button>
      <div class="result-box" id="resultBox">
        <div class="result-article">
          <div class="result-cat" id="resultCat"></div>
          <div class="result-title" id="resultTitle"></div>
          <div class="result-meta" id="resultMeta"></div>
          <div class="result-body" id="resultBody"></div>
        </div>
        <div class="result-actions">
          <button class="btn-copy" onclick="copyArticle()">📋 Copy Article</button>
          <button class="btn-publish" onclick="publishArticle()">🚀 Publish to Site</button>
        </div>
      </div>
    </div>
  </div>
</div>`;
}

function getFooterHTML() {
  return `
<footer>
  <div class="footer-top">
    <div class="footer-brand">
      <div class="logo"><span>M</span>eridian Post</div>
      <p>Sharp global news. Real analysis. Covering world politics, geopolitics, markets, and technology with clarity and honesty.</p>
      <p style="margin-top:10px;font-size:0.73rem;color:var(--muted);">Founded & Edited by J. Asghar</p>
    </div>
    <div class="footer-col">
      <h4>Sections</h4>
      <ul>
        <li><a href="geopolitics.html">Geopolitics</a></li>
        <li><a href="world-politics.html">World Politics</a></li>
        <li><a href="markets.html">Markets</a></li>
        <li><a href="tech.html">Technology</a></li>
        <li><a href="opinion.html">Opinion</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>About</h4>
      <ul>
        <li><a href="#">About the Editor</a></li>
        <li><a href="#">Editorial Standards</a></li>
        <li><a href="#">Contact</a></li>
        <li><a href="#">Privacy Policy</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© 2026 Meridian Post. All rights reserved.</span>
    <span>Founded by J. Asghar · Independent Global News</span>
  </div>
</footer>`;
}
