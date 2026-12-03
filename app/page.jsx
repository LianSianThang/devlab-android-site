const features = [
  {
    code: "Py",
    style: "python-icon",
    title: "Python workspace",
    text: "Run Python scripts and explore CSV or SQLite files in an offline workspace.",
    label: "ON DEVICE",
  },
  {
    code: "▦",
    style: "project-icon",
    title: "Project shelf",
    text: "Keep folders, ZIP imports, and cloned public repositories together.",
    label: "YOUR FILES",
  },
  {
    code: "⌁",
    style: "preview-icon",
    title: "Local web testing",
    text: "Preview supported web projects on your phone and follow their server output.",
    label: "LOOPBACK",
  },
  {
    code: "⌘",
    style: "debug-icon",
    title: "Debugger",
    text: "Inspect local requests, errors, project details, and create a diagnostic report.",
    label: "IN APP",
  },
];

function Mark() {
  return <span className="brand-mark"><i /><i /><i /></span>;
}

function PhoneMock() {
  return (
    <div className="hero-art" aria-label="DevLab app preview">
      <div className="orbit orbit-one" /><div className="orbit orbit-two" />
      <div className="phone">
        <div className="phone-top"><span>9:41</span><span className="phone-island" /><span>▮ ▴ ◉</span></div>
        <div className="app-screen">
          <div className="screen-head"><div className="mini-brand"><Mark /> devlab</div><span className="avatar">D</span></div>
          <div className="welcome">Good morning<span>Ready when you are.</span></div>
          <div className="screen-label">YOUR WORKSPACE</div>
          <div className="workspace-card"><div className="code-icon">&#123; &#125;</div><div><b>Python workspace</b><small>Analyze data on your phone</small></div><span className="arrow">↗</span></div>
          <div className="screen-label row-label"><span>QUICK START</span><span>VIEW ALL ↗</span></div>
          <div className="quick-grid"><div className="quick-card"><span className="qicon blue">▤</span><b>Projects</b><small>Open a folder or ZIP</small></div><div className="quick-card"><span className="qicon mint">⌁</span><b>Localhost</b><small>Test a web project</small></div></div>
          <div className="activity-head"><b>Recent activity</b><span>•••</span></div><div className="activity"><span className="activity-file">CSV</span><span><b>sales.csv</b><small>Python workspace · just now</small></span><span className="ok">✓</span></div>
          <div className="tabbar"><span className="active-tab">⌂<small>Home</small></span><span>▦<small>Projects</small></span><span>⌁<small>Localhost</small></span><span>⌘<small>Debugger</small></span></div>
        </div>
      </div>
      <div className="float-tag tag-python"><span className="tag-glyph">Py</span><span><b>Python, ready</b><small>Runs on device</small></span><span className="tag-check">✓</span></div>
      <div className="float-tag tag-local"><span className="local-pulse" /><span><b>Private by default</b><small>Your files stay yours</small></span></div>
      <div className="hero-glow" />
    </div>
  );
}

function Steps() {
  return (
    <div className="steps">
      <article className="step"><div className="step-number">01 <span>IMPORT</span></div><div className="step-visual import-visual"><div className="folder-shape">▰</div><div className="file-chip">index.html <b>HTML</b></div><div className="file-chip second">data.csv <b>CSV</b></div></div><h3>Bring in a project</h3><p>Open a project folder or ZIP from your phone. Public GitHub repositories can be cloned from inside the app.</p></article>
      <article className="step"><div className="step-number">02 <span>EXPLORE</span></div><div className="step-visual code-visual"><div className="code-line"><i>1</i><span><b>import</b> csv</span></div><div className="code-line"><i>2</i><span>with open(<em>'sales.csv'</em>) as f:</span></div><div className="code-line"><i>3</i><span>&nbsp;&nbsp;rows = list(csv.reader(f))</span></div><div className="code-result">✓ &nbsp;8 rows loaded</div></div><h3>Work with data</h3><p>Run Python in the built-in workspace. Try a script or inspect a CSV without setting up a remote machine.</p></article>
      <article className="step"><div className="step-number">03 <span>TEST</span></div><div className="step-visual browser-visual"><div className="browser-bar"><i /><i /><i /><span>localhost · preview</span></div><div className="browser-content"><small>YOUR PROJECT</small><b>A real page,<br />on your phone.</b><div className="browser-line" /><div className="browser-line short" /><span className="browser-pill">Open preview ↗</span></div></div><h3>Check a web project</h3><p>Start supported local projects, open a preview, and inspect request and error logs in the debugger.</p></article>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="topbar wrap">
        <a className="brand" href="#top" aria-label="DevLab home"><Mark /><span>devlab<span className="brand-dot">.</span></span></a>
        <nav aria-label="Main navigation"><a href="#workflow">How it works</a><a href="#features">Features</a><a href="#download">Download</a></nav>
        <a className="top-cta" href="#download">Get DevLab <span>↗</span></a>
      </header>
      <main id="top">
        <section className="hero wrap">
          <div className="hero-copy"><div className="eyebrow"><span className="pulse" /> YOUR DEV SPACE, ON ANDROID</div><h1>Make a project<br />feel <em>within reach.</em></h1><p className="hero-lede">Open code. Explore data. Test what works — right from your phone.</p><div className="hero-actions"><a className="button primary" href="#download">Get DevLab for Android <span>↓</span></a><a className="button quiet" href="#workflow">See how it works <span>↘</span></a></div><div className="hero-foot"><span className="platform-icon">◈</span><span>Android 8.0 or newer</span><span className="dot-sep">·</span><span>Built for the small screen</span></div></div>
          <PhoneMock />
        </section>
        <section className="ticker"><div className="wrap ticker-inner"><span>MADE FOR REAL PROJECTS</span><b>01 <i>Explore code</i></b><b>02 <i>Run Python</i></b><b>03 <i>Test locally</i></b><b>04 <i>Understand more</i></b></div></section>
        <section className="section wrap" id="workflow"><div className="section-heading"><div><div className="eyebrow">A SMALLER STEP FROM IDEA TO INSIGHT</div><h2>Bring your project.<br /><span>See what it can do.</span></h2></div><p>DevLab gives your Android phone practical tools to inspect code, try a local web project, and learn from the output.</p></div><Steps /></section>
        <section className="feature-band" id="features"><div className="wrap feature-layout"><div className="feature-intro"><div className="eyebrow">TOOLS THAT TRAVEL WITH YOU</div><h2>Less setup.<br /><em>More seeing.</em></h2><p>Move from an unfamiliar folder to a useful first check with clear, focused tools.</p><a href="#download" className="text-link">Explore DevLab <span>↗</span></a></div><div className="feature-list">{features.map((feature) => <article key={feature.title}><span className={`feature-icon ${feature.style}`}>{feature.code}</span><div><h3>{feature.title}</h3><p>{feature.text}</p></div><span className="feature-state">{feature.label}</span></article>)}</div></div></section>
        <section className="download-section wrap" id="download"><div className="download-card"><div className="download-copy"><div className="eyebrow"><span className="release-dot" /> EARLY ACCESS · ANDROID</div><h2>Take your dev space<br /><em>with you.</em></h2><p>Install DevLab on Android and start exploring projects wherever you are.</p><div className="download-meta"><span>Version <b>0.1.37</b></span><i /><span>Android 8.0+</span><i /><span>ARM64 / x86_64</span></div><a className="button primary download-button" href="https://github.com/LianSianThang/devlab-android-site/releases/download/v0.1.37/DevLab-0.1.37-release.apk">Download APK <span>↓</span></a><small className="download-note">184 MB · Signed release · Android may ask permission to install APKs from your browser.</small></div><div className="download-side"><div className="app-badge"><Mark /></div><b>DevLab for Android</b><span>Explore · Test · Learn</span><div className="side-rule" /><div className="side-row"><span>PACKAGE</span><code>dev.devlab.mobile</code></div><div className="side-row"><span>MINIMUM ANDROID</span><code>8.0 / API 26</code></div><div className="side-row"><span>RELEASE</span><code>0.1.37 · 38</code></div><div className="side-hash">SHA-256 <code>E41367C80D9CD22F0591C5DDF4847FC9FD7E63C284537BF87F5FDDADBD75DC6B</code></div></div></div><p className="install-tip">If Android blocks installation, allow installs from your browser in Android Settings, then reopen the APK.</p></section>
      </main>
      <footer className="footer"><div className="wrap footer-inner"><a className="brand" href="#top"><Mark /><span>devlab<span className="brand-dot">.</span></span></a><span>Make room for a first try.</span><a href="#top">Back to top ↑</a><small>© 2026 DevLab · An independent Android project</small></div></footer>
    </>
  );
}
