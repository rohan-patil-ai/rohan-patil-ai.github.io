(() => {
  'use strict';
  // .reveal starts hidden only when this file runs (CSS keys off html.js), so a load failure leaves the page readable.
  document.documentElement.classList.add('js');

  const ACCENT = '#ccff00';
  const MUTED = 'rgba(240, 240, 240, 0.35)';
  const GRID = 'rgba(204, 255, 0, 0.12)';
  const REDUCED = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;

  const projectDetails = {
    hpylori: { kicker: 'MASTER\'S PROJECT / H. PYLORI DETECTION', title: 'Teaching AI to find cancer-causing bacteria in microscope slides.', summary: 'Active-learning detection pipeline for whole-slide pathology.', body: 'Active-learning YOLOv8 + Faster R-CNN pipeline (2 teammates, Laboklin expert review, THWS supervision) for 2–5 µm bacteria across 100,000+ patches of 150K×60K px (≈9B-pixel) whole-slide images. QuPath glandular-epithelium hotspot extraction cut the search space by 60%. Three iterations of active learning with hard negatives (ink artifacts, tissue folds, debris) grew the dataset from 1,153 to 6,317 (+448%), surfaced 1,456 missed bacteria and raised Impact Precision (expert-confirmed / total AI predictions) from 29.6% to 79.3%. Threshold-0.75 Faster R-CNN cut review from ~30 min to under 1 min (≈362 flagged regions vs. ≈120k patches). Won the Creativity Award at ICDD 2026, Sibiu, Romania.', stack: 'Stack: YOLOv8 · Faster R-CNN · QuPath · Active Learning · PyTorch', stats: ['29.6% → 79.3% precision', '1,456 missed bacteria', 'ICDD 2026 award'], github: 'https://github.com/hxrshx/pylori-bacteria-repo', image: 'preview/hpylori.svg' },
    'bmw-cairo': { kicker: 'BMW CAIRO HACKATHON / LESSONS LEARNED', title: 'AI that learns from every defect at the plant.', summary: 'Hybrid RAG for quality incidents and root causes.', body: 'Hybrid RAG platform built at the BMW CAIRO Hackathon with 4 teammates: incident reports are structured for semantic search, a context-aware defect-analysis agent drafts lessons learned and preventive actions, and a cross-department dashboard surfaces recurring failure patterns. Retrieval combines SQLite vector search over 1,000+ historical incidents with database and API retrieval and live web search for similar external cases. React 18 frontend with TypeScript and shadcn/ui. Result: 1,000+ incident reports turned into searchable, reusable knowledge — root-cause insight in minutes instead of manual cross-team meetings.', stack: 'Stack: GPT-4o · SQLite Vector Search · FastAPI · React 18 · Docker · Plotly · Power BI', stats: ['1,000+ incidents', 'Hybrid RAG', 'FastAPI + React'], github: 'https://github.com/rohan-patil-ai/BMW-Incidents-to-Lessons-AI', image: 'preview/bmw-cairo.png' },
    viktor: { kicker: 'TUM.AI x VIKTOR.COM / EHL HACKATHON', title: 'One question. Right model. Lower cost.', summary: 'Explainable LLM router for cost-aware inference.', body: 'Explainable, offline LLM router built in 24 hours with a 5-person team in the European Hackathon League, for a challenge set by the Viktor.com co-founder. Semantic TF-IDF features of the query plus execution metadata (token count, entity types, task type) feed a gradient boosted classifier trained on held-out routing decisions: about 40% cost reduction on the held-out evaluation. Extended post-hackathon (on top of RouteLLM / HybridLLM baselines) for 60%+ token cost savings without a quality drop. Feature importances show operators why a query routes to a smaller model.', stack: 'Stack: RouteLLM · HybridLLM · TF-IDF · Gradient Boosted Classifier · Python', stats: ['−40% baseline', '−60%+ extended', '24h build'], github: 'https://lnkd.in/eMUQn4X6', image: 'preview/viktor.svg' },
    tunix: { kicker: 'GOOGLE TUNIX / TOP 3 MEDAL', title: 'Small model. Serious reasoning.', summary: 'Memory-efficient fine-tuning for small reasoning models.', body: 'Competed in the Google Tunix Hackathon ("Reasoning with Small Language Models") against 400+ teams: improve Gemma 2B on GSM8K math reasoning using TranQ constraints on a single TPU. GRPO fine-tuning reached 71.3% GSM8K (54 → 71% across runs, baseline ~38%). A 1:1 Active Review buffer mixes new and historical examples to prevent catastrophic forgetting, and 5-temperature (0.2–1.0) consensus voting adds +8.3% without extra training compute. Top 3 medal out of 400+ teams.', stack: 'Stack: Gemma 2B · GRPO · PEFT · LoRA · PyTorch', stats: ['71.3% GSM8K', 'Top 3 / 400+', '+8.3% consensus'], github: 'https://github.com/rohan-patil-ai/Google-Tunix-Hackathon', image: 'preview/tunix.jpg' },
    caira: { kicker: 'CAIRO.THWS / ON-PREMISE RAG', title: 'AI mentor for incoming students.', summary: 'Privacy-first bilingual chatbot for international students.', body: 'CAIRA: privacy-first on-premise RAG chatbot for THWS international students — documents never leave campus. Bilingual (EN/DE) pipeline over 50+ administrative PDFs: PyMuPDF + Tesseract OCR extraction, multilingual-e5-small embeddings, FAISS vector index, Qwen 2.5-1.5B / Qwen 1.5-7B generation. Initial deployment took 60 s per query; migrating to vLLM behind FastAPI/Nginx with a Gradio UI cut latency to under 5 s (12× speedup).', stack: 'Stack: Qwen 2.5-1.5B / Qwen 1.5-7B · multilingual-e5-small · vLLM · FAISS · FastAPI · Nginx · Docker', stats: ['60s → <5s', '12× faster', 'EN + DE'], github: 'https://lnkd.in/efN-qGUu', image: 'preview/caira.svg' },
    blackjack: { kicker: 'REINFORCEMENT LEARNING', title: 'Teaching an agent to play the odds.', summary: 'Tabular Q-learning and policy exploration in Blackjack.', body: 'Tabular RL agent over 100K to 5M simulated hands with card counting, two rule variations and 0–4% house edge. State space: (player sum, dealer card, usable ace). Three approaches: Monte Carlo (full-episode updates, stable but slow), Q-Learning (online bootstrapping, faster convergence) and Double Q-Learning (decoupled selection/evaluation to remove overestimation bias). The learned policy matches textbook optimal play (hit 12 vs. dealer 3, stand on 17) and lifted the natural Blackjack win rate from 42.29% to 42.75% (+0.46 pp, 1%+ relative).', stack: 'Stack: Python · NumPy · Matplotlib', stats: ['42.29% → 42.75%', '100K–5M hands', 'Double Q'], github: 'https://github.com/rohan-patil-ai/Blackjack21', image: 'preview/blackjack.svg' },
    'edge-cv': { kicker: 'THWS / EXPLAINABLE MEDICAL AI & EDGE', title: 'Accurate at 94% recall, small enough for the edge.', summary: 'Explainable pneumonia detection and Taylor-pruned edge inference.', body: 'Fine-tuned ResNet50 for pneumonia detection with Grad-CAM and LIME explanations (94% recall, 87% accuracy). Then pruned MobileNetV2 with iterative Taylor pruning to 50% sparsity while keeping 95.2% accuracy, shrinking the model from 8.9 MB to 6.1 MB (−31%) and serving it in ~60 ms via TensorRT at 10+ FPS. Built with 2 teammates.', stack: 'Stack: PyTorch · ResNet50 · MobileNetV2 · TensorRT · Grad-CAM · LIME', stats: ['94% recall', '95.2% accuracy', '10+ FPS'], github: 'https://lnkd.in/ehPJ8Jqn', image: '' },
    waterfowl: { kicker: 'THWS / UAV DETECTION', title: 'Finding 7×7 px birds in thermal and RGB imagery.', summary: 'YOLOv8 early fusion for tiny UAV targets.', body: 'YOLOv8 early-fusion detector that aligns 512×640 thermal heatmaps with 3000×4000 RGB frames to find 7×7 px waterfowl: 90.5% thermal mAP50 and 91.8% fused precision. Built with 2 teammates.', stack: 'Stack: YOLOv8 · PyTorch · OpenCV', stats: ['90.5% thermal mAP50', '91.8% fused precision', '7×7 px targets'], github: '', image: '' },
    bmsit: { kicker: 'BMSIT THESIS / ENSEMBLE ML', title: 'Predicting urban safety from imbalanced data.', summary: 'Ensemble suspect prediction for urban safety analytics.', body: 'Ensemble ML framework combining k-NN, Random Forest and Extra Trees for fast criminal-suspect prediction: 96% precision and 97% F1 (+4% over baseline), plus 93.5% accuracy on socio-economic imbalance analysis.', stack: 'Stack: Python · scikit-learn · Pandas', stats: ['96% precision', '97% F1', '+4% vs. baseline'], github: '', image: '' },
    'de-stt': { kicker: 'SIDE PROJECT / PRIVACY-FIRST SPEECH-TO-TEXT', title: 'German speech-to-text that redacts personal data before you read it.', summary: 'Self-hosted Whisper with rule-based PII redaction.', body: 'Self-hosted German speech-to-text: faster-whisper (small, CPU int8, RTF ≈ 0.02 on a 10 s clip) runs locally so audio never leaves the machine, behind FastAPI with HTTP and WebSocket streaming. Redaction rules are tuned for what ASR actually writes — IBAN, email (including spoken "at" and the @-less form Whisper produces), phone, postcode + city and street addresses — with leftmost-longest overlap resolution, and every manual transcript edit is re-redacted. Hardened for self-hosting: bearer-token auth, 60 req/min per-IP rate limit, 50 MB upload cap, non-blocking ASR via asyncio.to_thread, capped WebSocket buffers, Docker with a persistent model cache, GitHub Actions CI and 28 pytest tests. Next: a token-classification model so first names are caught too.', stack: 'Stack: faster-whisper · FastAPI · WebSocket · Python · Docker · GitHub Actions', stats: ['RTF ~0.02 on CPU', '5 PII entity types', '28 tests in CI'], github: 'https://github.com/rohan-patil-ai/Local-German-stt', image: '' }
  };

  function setupCanvas(canvas) {
    const context = canvas.getContext('2d');
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || canvas.width;
    const height = canvas.clientHeight || canvas.height;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { context, width, height };
  }

  function drawGrid(context, width, height) {
    context.strokeStyle = GRID;
    context.lineWidth = 1;
    for (let x = 0; x <= width; x += 36) {
      context.beginPath(); context.moveTo(x, 0); context.lineTo(x, height); context.stroke();
    }
    for (let y = 0; y <= height; y += 36) {
      context.beginPath(); context.moveTo(0, y); context.lineTo(width, y); context.stroke();
    }
  }

  function drawLabel(context, text, x, y, color = MUTED, size = 11) {
    context.fillStyle = color; context.font = `${size}px "DM Mono", monospace`; context.fillText(text, x, y);
  }

  function drawHpylori(canvas) {
    const { context, width, height } = setupCanvas(canvas);
    let progress = REDUCED ? 1 : 0; let raf;
    const padding = 34;
    const targets = [[0.22, 0.34, 12], [0.55, 0.25, 8], [0.71, 0.55, 10], [0.38, 0.72, 7], [0.81, 0.76, 9], [0.16, 0.68, 7], [0.62, 0.78, 8]];
    const render = () => {
      context.clearRect(0, 0, width, height); drawGrid(context, width, height);
      const imageW = width - padding * 2; const imageH = height - padding * 2;
      context.strokeStyle = 'rgba(240,240,240,.22)'; context.strokeRect(padding, padding, imageW, imageH);
      context.save(); context.beginPath(); context.rect(padding, padding, imageW * Math.min(progress * 1.2, 1), imageH); context.clip();
      targets.forEach(([tx, ty, radius], index) => {
        const x = padding + tx * imageW; const y = padding + ty * imageH;
        const active = Math.min(Math.max(progress * targets.length - index, 0), 1);
        context.globalAlpha = active;
        context.strokeStyle = ACCENT; context.lineWidth = 1.5; context.strokeRect(x - 15, y - 15, 30, 30);
        context.fillStyle = 'rgba(204,255,0,.14)'; context.fillRect(x - 15, y - 15, 30, 30);
        context.beginPath(); context.arc(x, y, radius * (0.75 + active * 0.25), 0, Math.PI * 2); context.fillStyle = ACCENT; context.fill();
      });
      context.restore(); context.globalAlpha = 1;
      drawLabel(context, 'PATCH SCAN', padding, height - 14, MUTED);
      drawLabel(context, `${Math.round(30 + progress * 50)}% DETECTION`, width - 128, height - 14, ACCENT);
      if (!REDUCED && progress < 1) { progress = Math.min(progress + 0.012, 1); raf = requestAnimationFrame(render); }
    };
    render(); return () => cancelAnimationFrame(raf);
  }

  function drawBmwCairo(canvas) {
    const { context, width, height } = setupCanvas(canvas);
    let progress = REDUCED ? 1 : 0; let raf;
    const nodes = Array.from({ length: 18 }, (_, i) => ({ x: 0.1 + ((i * 37) % 80) / 100, y: 0.2 + ((i * 53) % 60) / 100, r: i % 4 === 0 ? 6 : 3 }));
    const render = () => {
      context.clearRect(0, 0, width, height); drawGrid(context, width, height);
      const activeNodes = Math.floor(progress * nodes.length);
      context.strokeStyle = 'rgba(204,255,0,.25)'; context.lineWidth = 1;
      nodes.forEach((n, i) => { if (i < activeNodes && i % 2 === 0) { const next = nodes[(i + 3) % nodes.length]; context.beginPath(); context.moveTo(n.x * width, n.y * height); context.lineTo(next.x * width, next.y * height); context.stroke(); } });
      nodes.forEach((n, i) => { context.globalAlpha = i < activeNodes ? 1 : 0; context.fillStyle = i % 4 === 0 ? ACCENT : 'rgba(204,255,0,.45)'; context.beginPath(); context.arc(n.x * width, n.y * height, n.r, 0, Math.PI * 2); context.fill(); context.globalAlpha = 1; });
      drawLabel(context, 'INCIDENT CAPTURE', 24, height - 14, MUTED); drawLabel(context, 'RAG INSIGHTS', width - 100, height - 14, ACCENT);
      if (!REDUCED && progress < 1) { progress = Math.min(progress + 0.01, 1); raf = requestAnimationFrame(render); }
    };
    render(); return () => cancelAnimationFrame(raf);
  }

  function drawViktor(canvas) {
    const { context, width, height } = setupCanvas(canvas); let progress = REDUCED ? 1 : 0; let raf;
    const nodes = [{ x: .12, y: .5, label: 'QUERY' }, { x: .43, y: .25, label: 'FAST' }, { x: .43, y: .75, label: 'DEEP' }, { x: .78, y: .25, label: '7B' }, { x: .78, y: .75, label: '70B' }];
    const edges = [[0, 1], [0, 2], [1, 3], [2, 4]];
    const render = () => {
      context.clearRect(0, 0, width, height); drawGrid(context, width, height);
      edges.forEach(([from, to], index) => { const a = nodes[from]; const b = nodes[to]; const ep = Math.min(Math.max(progress * edges.length - index, 0), 1); context.beginPath(); context.moveTo(a.x * width, a.y * height); context.lineTo(a.x * width + (b.x - a.x) * width * ep, a.y * height + (b.y - a.y) * height * ep); context.strokeStyle = ep ? 'rgba(204,255,0,.7)' : MUTED; context.stroke(); });
      nodes.forEach((node, index) => { const active = Math.min(Math.max(progress * nodes.length - index, 0), 1); const x = node.x * width; const y = node.y * height; context.globalAlpha = active; context.fillStyle = 'rgba(204,255,0,.12)'; context.strokeStyle = ACCENT; context.lineWidth = 1.5; context.beginPath(); context.arc(x, y, index === 0 ? 25 : 22, 0, Math.PI * 2); context.fill(); context.stroke(); context.globalAlpha = 1; drawLabel(context, node.label, x - (node.label.length * 3), y + 4, ACCENT, 10); });
      drawLabel(context, 'ROUTE BY COMPLEXITY', 24, height - 14, MUTED); drawLabel(context, '−60% COST', width - 105, height - 14, ACCENT);
      if (!REDUCED && progress < 1) { progress = Math.min(progress + 0.014, 1); raf = requestAnimationFrame(render); }
    }; render(); return () => cancelAnimationFrame(raf);
  }


  function drawTunix(canvas) {
    const { context, width, height } = setupCanvas(canvas); let progress = REDUCED ? 1 : 0; let raf;
    const values = [38, 52, 64, 71.3]; const labels = ['BASE', 'SFT', 'GRPO', 'REVIEW']; const cb = height - 44; const ct = 42; const ch = cb - ct;
    const render = () => {
      context.clearRect(0, 0, width, height); drawGrid(context, width, height); const bw = Math.min(54, width / 8); const gap = width / 5;
      context.strokeStyle = 'rgba(240,240,240,.2)'; context.beginPath(); context.moveTo(28, cb); context.lineTo(width - 24, cb); context.stroke();
      values.forEach((value, index) => { const active = Math.min(Math.max(progress * values.length - index, 0), 1); const h = ch * (value / 80) * active; const x = gap * (index + 0.7); const y = cb - h; context.fillStyle = index === values.length - 1 ? ACCENT : 'rgba(204,255,0,.35)'; context.fillRect(x, y, bw, h); drawLabel(context, `${value}%`, x + 4, y - 8, index === values.length - 1 ? ACCENT : MUTED); drawLabel(context, labels[index], x + 2, cb + 22, MUTED, 10); });
      drawLabel(context, 'GSM8K / GEMMA 2B', 24, 22, MUTED); if (!REDUCED && progress < 1) { progress = Math.min(progress + 0.012, 1); raf = requestAnimationFrame(render); }
    }; render(); return () => cancelAnimationFrame(raf);
  }

  function drawCaira(canvas) {
    const { context, width, height } = setupCanvas(canvas); let progress = REDUCED ? 1 : 0; let raf;
    const points = [60, 48, 35, 22, 13, 7, 4.8]; const left = 42; const right = width - 30; const top = 46; const bottom = height - 48; const xStep = (right - left) / (points.length - 1);
    const render = () => {
      context.clearRect(0, 0, width, height); drawGrid(context, width, height); context.strokeStyle = 'rgba(240,240,240,.2)'; context.beginPath(); context.moveTo(left, bottom); context.lineTo(right, bottom); context.stroke();
      context.beginPath(); points.forEach((value, index) => { const active = Math.min(Math.max(progress * points.length - index, 0), 1); const x = left + xStep * index; const y = bottom - (bottom - top) * (value / 65) * active; index === 0 ? context.moveTo(x, y) : context.lineTo(x, y); }); context.strokeStyle = ACCENT; context.lineWidth = 2; context.stroke();
      points.forEach((value, index) => { const active = Math.min(Math.max(progress * points.length - index, 0), 1); const x = left + xStep * index; const y = bottom - (bottom - top) * (value / 65) * active; context.globalAlpha = active; context.fillStyle = ACCENT; context.beginPath(); context.arc(x, y, 4, 0, Math.PI * 2); context.fill(); context.globalAlpha = 1; if (index === 0 || index === points.length - 1) drawLabel(context, `${value}s`, x - 10, y - 12, ACCENT); });
      drawLabel(context, 'INFERENCE LATENCY', 24, 22, MUTED); drawLabel(context, '12× FASTER', width - 100, height - 14, ACCENT); if (!REDUCED && progress < 1) { progress = Math.min(progress + 0.012, 1); raf = requestAnimationFrame(render); }
    }; render(); return () => cancelAnimationFrame(raf);
  }

  function drawBlackjack(canvas) {
    const { context, width, height } = setupCanvas(canvas); let progress = REDUCED ? 1 : 0; let raf;
    const left = 34; const right = width - 30; const top = 38; const bottom = height - 48; const samples = 42;
    const render = () => {
      context.clearRect(0, 0, width, height); drawGrid(context, width, height); context.strokeStyle = 'rgba(240,240,240,.2)'; context.beginPath(); context.moveTo(left, bottom); context.lineTo(right, bottom); context.stroke(); context.beginPath();
      for (let i = 0; i < samples; i++) { const x = left + (right - left) * i / (samples - 1); const stable = 0.66 + 0.05 * Math.sin(i * 0.8); const noisy = 0.18 * Math.sin(i * 3.7) * Math.max(0, 1 - i / 22); const value = Math.max(0.1, stable + noisy); const active = Math.min(Math.max(progress * samples - i, 0), 1); const y = bottom - (bottom - top) * value * active; i === 0 ? context.moveTo(x, y) : context.lineTo(x, y); }
      context.strokeStyle = ACCENT; context.lineWidth = 2; context.stroke(); drawLabel(context, 'AVERAGE REWARD', 24, 22, MUTED); drawLabel(context, 'POLICY CONVERGED', width - 138, height - 14, ACCENT);
      if (!REDUCED && progress < 1) { progress = Math.min(progress + 0.009, 1); raf = requestAnimationFrame(render); }
    }; render(); return () => cancelAnimationFrame(raf);
  }

  const drawers = { hpylori: drawHpylori, 'bmw-cairo': drawBmwCairo, viktor: drawViktor, tunix: drawTunix, caira: drawCaira, blackjack: drawBlackjack };
  const started = new Set();

  function startDiagram(key) {
    if (started.has(key)) return;
    const canvas = document.getElementById(`canvas-${key}`);
    if (!canvas || !drawers[key]) return;
    started.add(key); drawers[key](canvas);
  }


  function setupMotion() {
    if (window.gsap && window.ScrollTrigger && !REDUCED) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.to('.hero .reveal', { opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: 'power3.out', delay: 0.2 });
      gsap.utils.toArray('.timeline-item').forEach((item) => {
        gsap.to(item, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 82%', once: true, onEnter: () => startDiagram(item.dataset.project) } });
      });
      gsap.utils.toArray('.work .reveal, .skills .reveal, .about .reveal, .contact .reveal, .job-card, .github-cta').forEach((item) => {
        gsap.to(item, { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out', scrollTrigger: { trigger: item, start: 'top 86%', once: true } });
      });
    } else {
      document.querySelectorAll('.reveal').forEach((item) => { item.style.opacity = '1'; item.style.transform = 'none'; });
      const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { if (entry.target.dataset.project) startDiagram(entry.target.dataset.project); } }), { threshold: 0.2 });
      document.querySelectorAll('.timeline-item, .reveal').forEach((item) => observer.observe(item));
    }
  }

  let openProject = () => {};

  function setupModal() {
    const modal = document.getElementById('project-modal');
    if (!modal) return;
    const kicker = document.getElementById('modal-kicker');
    const title = document.getElementById('modal-title');
    const body = document.getElementById('modal-body');
    const stats = document.getElementById('modal-stats');
    const stack = document.getElementById('modal-stack');
    const links = document.getElementById('modal-links');
    const imageBox = document.getElementById('modal-image');
    const imgEl = document.getElementById('modal-img');
    let lastFocus = null;
    modal.inert = true;
    const close = () => {
      modal.setAttribute('aria-hidden', 'true');
      modal.inert = true;
      document.body.style.overflow = '';
      lastFocus?.focus();
    };
    openProject = (key) => {
      const detail = projectDetails[key];
      if (!detail) return;
      lastFocus = document.activeElement;
      kicker.textContent = detail.kicker;
      title.textContent = detail.title;
      body.textContent = detail.body;
      stack.textContent = detail.stack;
      stats.innerHTML = detail.stats.map((s) => `<span>${s}</span>`).join('');
      links.innerHTML = detail.github ? `<a href="${detail.github}" target="_blank" rel="noreferrer">View on GitHub ↗</a>` : '';
      imgEl.alt = detail.title;
      imgEl.onerror = () => imageBox.classList.remove('visible');
      if (detail.image) { imgEl.src = detail.image; imageBox.classList.add('visible'); } else { imgEl.removeAttribute('src'); imageBox.classList.remove('visible'); }
      modal.setAttribute('aria-hidden', 'false');
      modal.inert = false;
      document.body.style.overflow = 'hidden';
      modal.querySelector('.modal-close').focus();
    };
    document.querySelectorAll('.project').forEach((project) => {
      const button = project.querySelector('.text-button');
      button?.addEventListener('click', (event) => { event.stopPropagation(); openProject(project.dataset.project); });
    });
    modal.querySelectorAll('[data-close-modal]').forEach((element) => element.addEventListener('click', close));
    document.addEventListener('keydown', (event) => {
      if (modal.getAttribute('aria-hidden') !== 'false') return;
      if (event.key === 'Escape') { close(); return; }
      if (event.key !== 'Tab') return;
      const focusable = modal.querySelectorAll('button, a[href]');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
  }


  // CV knowledge graph: sections own their children; 'c' edges are the cross links
  // (tools used, degree behind a project, award won by a build).
  const graphData = {
    root: 'me',
    nodes: [
      { id: 'me', label: 'ROHAN', type: 'root', intro: 'AI Engineer — multi-agent systems, GraphRAG and evaluation. Munich, available from April 2027.' },
      { id: 'projects', label: 'Projects', type: 'section', intro: '10 builds. Click a project node for its case study.' },
      { id: 'experience', label: 'Experience', type: 'section', intro: 'BMW Group thesis and internship, JMU Würzburg, Compsoft.' },
      { id: 'education', label: 'Education', type: 'section', intro: 'MSc AI at THWS, BE CSE at BMSIT Bengaluru.' },
      { id: 'skills', label: 'Skills', type: 'section', intro: '16 core tools; edges show what used them.' },
      { id: 'awards', label: 'Awards', type: 'section', intro: 'ICDD 2026, BMW Data Analytics, Google Tunix, THWS HR.' },
      { id: 'research', label: 'Research', type: 'section', intro: 'The ideas that thread across projects and thesis.' },
      { id: 'hpylori', label: 'H. pylori detection', type: 'project', section: 'projects', intro: 'Active learning + YOLOv8/Faster R-CNN on 150K×60K px slides: precision 29.6% → 79.3%.' },
      { id: 'bmw-cairo', label: 'BMW Lessons AI', type: 'project', section: 'projects', intro: 'Hybrid RAG turning 1,000+ quality incidents into lessons learned.' },
      { id: 'viktor', label: 'Viktor LLM router', type: 'project', section: 'projects', intro: 'TF-IDF + gradient boosting router: 60%+ token cost saved in 24h.' },
      { id: 'tunix', label: 'Tunix / Gemma 2B', type: 'project', section: 'projects', intro: 'GRPO fine-tuning to 71.3% GSM8K; Top 3 of 400+.' },
      { id: 'caira', label: 'CAIRA student RAG', type: 'project', section: 'projects', intro: 'Privacy-first bilingual RAG; vLLM cut latency 60s → under 5s.' },
      { id: 'blackjack', label: 'Blackjack RL', type: 'project', section: 'projects', intro: 'Monte Carlo, Q and Double Q over 100K–5M hands: 42.29% → 42.75%.' },
      { id: 'edge-cv', label: 'Edge CV (pneumonia)', type: 'project', section: 'projects', intro: 'ResNet50 + Grad-CAM/LIME; Taylor-pruned MobileNetV2 at 10+ FPS.' },
      { id: 'waterfowl', label: 'Waterfowl UAV', type: 'project', section: 'projects', intro: 'YOLOv8 early fusion of thermal + RGB for 7×7 px targets.' },
      { id: 'bmsit', label: 'Suspect prediction', type: 'project', section: 'projects', intro: 'k-NN + Random Forest + Extra Trees: 96% precision, 97% F1.' },
      { id: 'de-stt', label: 'German STT + PII', type: 'project', section: 'projects', intro: 'Self-hosted German Whisper STT with PII redaction: RTF ~0.02 on CPU, 28 tests in CI.' },
      { id: 'exp-thesis', label: 'BMW · Thesis', type: 'role', section: 'experience', intro: '10/2026–03/2027: evidence-grounded multi-agent orchestration on a temporal Neo4j graph.' },
      { id: 'exp-bmw', label: 'BMW · AI Engineer', type: 'role', section: 'experience', intro: '03–09/2026: tool-calling multi-agent retrieval over 10M+ Neo4j nodes, answers in under 30s.' },
      { id: 'exp-jmu', label: 'JMU · Web automation', type: 'role', section: 'experience', intro: '01–03/2026: in-house n8n pipeline and CMS→Hugo→Docker→CI/CD→Nginx on every push.' },
      { id: 'exp-compsoft', label: 'Compsoft · ML researcher', type: 'role', section: 'experience', intro: '10–12/2023: OCR pipeline at 5,000+ records/run, 6 engines benchmarked.' },
      { id: 'edu-msc', label: 'MSc AI · THWS', type: 'degree', section: 'education', intro: '03/2025–03/2027 (exp.), grade 2.1; thesis researched at BMW Group.' },
      { id: 'edu-be', label: 'BE CSE · BMSIT', type: 'degree', section: 'education', intro: '12/2020–07/2024, 8.4 CGPA; thesis: ensemble suspect prediction.' },
      { id: 'sk-python', label: 'Python', type: 'skill', section: 'skills', intro: 'Every project in the graph starts here.' },
      { id: 'sk-pytorch', label: 'PyTorch', type: 'skill', section: 'skills', intro: 'Detection, fine-tuning, VAE, pruning.' },
      { id: 'sk-neo4j', label: 'Neo4j', type: 'skill', section: 'skills', intro: '10M+ node knowledge graph and Cypher query functions at BMW.' },
      { id: 'sk-graphrag', label: 'GraphRAG', type: 'skill', section: 'skills', intro: 'Retrieval over a temporal graph instead of flat chunks.' },
      { id: 'sk-rag', label: 'RAG', type: 'skill', section: 'skills', intro: 'Hybrid retrieval, grounding and citation.' },
      { id: 'sk-vllm', label: 'vLLM', type: 'skill', section: 'skills', intro: 'Batched serving: 60s → under 5s per query.' },
      { id: 'sk-faiss', label: 'FAISS', type: 'skill', section: 'skills', intro: 'Vector index behind the CAIRA student mentor.' },
      { id: 'sk-tfidf', label: 'TF-IDF', type: 'skill', section: 'skills', intro: 'Cheap, explainable features for routing and clustering (~96% F1).' },
      { id: 'sk-yolo', label: 'YOLOv8', type: 'skill', section: 'skills', intro: 'First-stage detector for bacteria and UAV waterfowl.' },
      { id: 'sk-opencv', label: 'OpenCV', type: 'skill', section: 'skills', intro: 'Image plumbing: tiling, cleaning, alignment.' },
      { id: 'sk-k8s', label: 'Kubernetes', type: 'skill', section: 'skills', intro: 'Self-hosted AWS/Kubernetes platform, owned end to end.' },
      { id: 'sk-docker', label: 'Docker', type: 'skill', section: 'skills', intro: 'Every deployable artefact in the graph ships as an image.' },
      { id: 'sk-react', label: 'React', type: 'skill', section: 'skills', intro: 'Front-ends for the BMW risk app and hackathon demos.' },
      { id: 'sk-grpo', label: 'GRPO', type: 'skill', section: 'skills', intro: 'Group relative policy optimisation for Gemma 2B.' },
      { id: 'sk-sklearn', label: 'scikit-learn', type: 'skill', section: 'skills', intro: 'Classical ML: ensembles, clustering, baselines.' },
      { id: 'sk-tensorrt', label: 'TensorRT', type: 'skill', section: 'skills', intro: '~60 ms inference, 10+ FPS on the pruned MobileNetV2.' },
      { id: 'award-icdd', label: 'ICDD 2026 award', type: 'award', section: 'awards', intro: 'Creativity Award at ICDD 2026, Sibiu — for the H. pylori pipeline.' },
      { id: 'award-bmw', label: 'BMW hackathon win', type: 'award', section: 'awards', intro: 'Won the BMW Data Analytics Hackathon with an interdisciplinary team.' },
      { id: 'award-tunix', label: 'Tunix Top 3', type: 'award', section: 'awards', intro: 'Top 3 of 400+ teams in the Google Tunix Hackathon.' },
      { id: 'award-thws', label: 'THWS HR hackathon', type: 'award', section: 'awards', intro: 'BMW Quality Management track, THWS HR / CAIRO.thws Hackathon.' },
      { id: 'res-al', label: 'Active learning loop', type: 'idea', section: 'research', intro: '3 rounds of hard negatives: dataset +448%, 1,456 missed bacteria surfaced.' },
      { id: 'res-backtest', label: 'Temporal backtesting', type: 'idea', section: 'research', intro: 'Held-out past launches and expert review to test multi-agent vs single agent.' },
      { id: 'res-pruning', label: 'Taylor pruning', type: 'idea', section: 'research', intro: '50% sparsity, 95.2% accuracy, −31% size, then TensorRT.' },
      { id: 'res-probabilistic', label: 'Probabilistic models', type: 'idea', section: 'research', intro: 'VAE from scratch and particle filters with 200–8,000 particles.' }
    ],
    edges: [
      ['me', 'projects'], ['me', 'experience'], ['me', 'education'], ['me', 'skills'], ['me', 'awards'], ['me', 'research'],
      ['projects', 'hpylori'], ['projects', 'bmw-cairo'], ['projects', 'viktor'], ['projects', 'tunix'], ['projects', 'caira'], ['projects', 'blackjack'], ['projects', 'edge-cv'], ['projects', 'waterfowl'], ['projects', 'bmsit'], ['projects', 'de-stt'],
      ['experience', 'exp-thesis'], ['experience', 'exp-bmw'], ['experience', 'exp-jmu'], ['experience', 'exp-compsoft'],
      ['education', 'edu-msc'], ['education', 'edu-be'],
      ['skills', 'sk-python'], ['skills', 'sk-pytorch'], ['skills', 'sk-neo4j'], ['skills', 'sk-graphrag'], ['skills', 'sk-rag'], ['skills', 'sk-vllm'], ['skills', 'sk-faiss'], ['skills', 'sk-tfidf'], ['skills', 'sk-yolo'], ['skills', 'sk-opencv'], ['skills', 'sk-k8s'], ['skills', 'sk-docker'], ['skills', 'sk-react'], ['skills', 'sk-grpo'], ['skills', 'sk-sklearn'], ['skills', 'sk-tensorrt'],
      ['awards', 'award-icdd'], ['awards', 'award-bmw'], ['awards', 'award-tunix'], ['awards', 'award-thws'],
      ['research', 'res-al'], ['research', 'res-backtest'], ['research', 'res-pruning'], ['research', 'res-probabilistic'],
      ['hpylori', 'sk-pytorch', 'c'], ['hpylori', 'sk-yolo', 'c'], ['hpylori', 'sk-opencv', 'c'], ['hpylori', 'edu-msc', 'c'], ['hpylori', 'res-al', 'c'], ['hpylori', 'award-icdd', 'c'],
      ['bmw-cairo', 'sk-rag', 'c'], ['bmw-cairo', 'sk-react', 'c'], ['bmw-cairo', 'sk-docker', 'c'], ['bmw-cairo', 'exp-bmw', 'c'], ['bmw-cairo', 'award-thws', 'c'],
      ['viktor', 'sk-tfidf', 'c'], ['viktor', 'sk-python', 'c'],
      ['tunix', 'sk-grpo', 'c'], ['tunix', 'sk-pytorch', 'c'], ['tunix', 'award-tunix', 'c'],
      ['caira', 'sk-rag', 'c'], ['caira', 'sk-vllm', 'c'], ['caira', 'sk-faiss', 'c'], ['caira', 'sk-docker', 'c'], ['caira', 'edu-msc', 'c'],
      ['blackjack', 'sk-python', 'c'],
      ['edge-cv', 'sk-pytorch', 'c'], ['edge-cv', 'sk-opencv', 'c'], ['edge-cv', 'sk-tensorrt', 'c'], ['edge-cv', 'edu-msc', 'c'], ['edge-cv', 'res-pruning', 'c'],
      ['waterfowl', 'sk-yolo', 'c'], ['waterfowl', 'sk-opencv', 'c'], ['waterfowl', 'edu-msc', 'c'],
      ['bmsit', 'sk-python', 'c'], ['bmsit', 'sk-sklearn', 'c'], ['bmsit', 'edu-be', 'c'],
      ['de-stt', 'sk-python', 'c'], ['de-stt', 'sk-docker', 'c'],
      ['exp-thesis', 'sk-neo4j', 'c'], ['exp-thesis', 'sk-graphrag', 'c'], ['exp-thesis', 'edu-msc', 'c'], ['exp-thesis', 'res-backtest', 'c'],
      ['exp-bmw', 'sk-neo4j', 'c'], ['exp-bmw', 'sk-graphrag', 'c'], ['exp-bmw', 'sk-k8s', 'c'], ['exp-bmw', 'sk-docker', 'c'], ['exp-bmw', 'award-bmw', 'c'],
      ['exp-jmu', 'sk-docker', 'c'],
      ['exp-compsoft', 'sk-python', 'c'], ['exp-compsoft', 'sk-opencv', 'c'],
      ['edu-msc', 'sk-pytorch', 'c'], ['edu-msc', 'sk-opencv', 'c'], ['edu-msc', 'sk-sklearn', 'c'], ['edu-msc', 'sk-tensorrt', 'c'], ['edu-msc', 'sk-grpo', 'c'], ['edu-msc', 'res-probabilistic', 'c'],
      ['edu-be', 'sk-python', 'c'], ['edu-be', 'sk-sklearn', 'c']
    ]
  };

  // Cluster layout: ROOT sits in the middle, each section is a labelled block of pills laid
  // out in tidy rows — career on the left, toolkit and credentials on the right. Positions are
  // computed, never simulated, so the same graph reads the same way every time and never overlaps.
  const LEFT_COLUMN = ['projects', 'experience', 'education'];
  const RIGHT_COLUMN = ['skills', 'awards', 'research'];
  const GRAPH_ORDER = [...LEFT_COLUMN, ...RIGHT_COLUMN];

  const packRows = (ids, widthOf, maxWidth, gapX) => {
    const rows = [];
    let row = [];
    let used = 0;
    ids.forEach((id) => {
      const w = widthOf(id);
      if (row.length && used + gapX + w > maxWidth) { rows.push({ ids: row, width: used }); row = []; used = 0; }
      if (row.length) used += gapX;
      row.push(id);
      used += w;
    });
    if (row.length) rows.push({ ids: row, width: used });
    return rows;
  };

  // Graph view: DOM buttons for nodes (free focus, keyboard and a11y) + one SVG layer for edges.
  function setupGraph() {
    const view = document.getElementById('graph-view');
    const toggle = document.getElementById('graph-toggle');
    const stage = document.getElementById('graph-stage');
    const svg = document.getElementById('graph-edges');
    const layer = document.getElementById('graph-nodes');
    const tip = document.getElementById('graph-tip');
    if (!view || !toggle || !stage || !svg || !layer || !tip) return;
    const resetBtn = document.getElementById('graph-reset');
    const closeBtn = document.getElementById('graph-close');
    const hint = view.querySelector('.graph-hint');
    const HINT = hint ? hint.textContent : '';
    const nodes = graphData.nodes;
    const byId = new Map(nodes.map((node) => [node.id, node]));
    const elOf = new Map();
    const pos = new Map();
    const incident = new Map(nodes.map((node) => [node.id, []]));
    const edges = graphData.edges.filter(([a, b]) => byId.has(a) && byId.has(b));
    const svgNS = 'http://www.w3.org/2000/svg';
    const rootId = graphData.root;
    const edgeEls = edges.map(([a, b, kind]) => {
      const path = document.createElementNS(svgNS, 'path');
      const cls = kind === 'c' ? 'graph-edge-cross' : (a === rootId || b === rootId ? 'graph-edge-trunk' : 'graph-edge-tree');
      path.setAttribute('class', `graph-edge ${cls}`);
      svg.appendChild(path);
      const link = { a, b, path };
      incident.get(a).push(link);
      incident.get(b).push(link);
      return link;
    });
    nodes.forEach((node, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `graph-node graph-node-${node.type}`;
      button.dataset.node = node.id;
      button.textContent = node.label;
      button.style.animationDelay = `${index * 14}ms`;
      button.setAttribute('aria-label', `${node.label} — ${node.intro}`);
      layer.appendChild(button);
      elOf.set(node.id, button);
    });

    let isolated = null;
    let built = false;
    let lastFocus = null;
    let autoFocus = false;
    let widths = null;
    let dims = { w: 0, h: 0 };
    const hiddenSet = new Set();

    const measure = () => { widths = new Map(nodes.map((node) => [node.id, elOf.get(node.id).offsetWidth || 96])); };

    // Pixels: row pitch and block padding, tighter on short or narrow stages, roomier when isolated.
    const layout = (width, height, only) => {
      const narrow = width < 1000;
      const m = only
        ? { pad: 20, gapX: 18, rowH: 66, head: 58 }
        : { pad: 14, gapX: 12, rowH: narrow || height < 620 ? 40 : 48, head: 46 };
      const widthOf = (id) => widths.get(id) || 96;
      const blockOf = (sectionId, maxWidth) => {
        const ids = nodes.filter((node) => node.section === sectionId).map((node) => node.id);
        const rows = packRows(ids, widthOf, Math.max(140, maxWidth - 2 * m.pad), m.gapX);
        const w = Math.max(widths.get(sectionId) || 110, ...rows.map((row) => row.width)) + 2 * m.pad;
        return { id: sectionId, rows, w, h: m.head + rows.length * m.rowH + m.pad / 2 };
      };
      const placeBlock = (block, left, top) => {
        pos.set(block.id, { x: left + block.w / 2, y: top + m.head * 0.37 });
        block.rows.forEach((row, r) => {
          let x = left + (block.w - row.width) / 2;
          const y = top + m.head + r * m.rowH + m.rowH / 2;
          row.ids.forEach((id) => {
            pos.set(id, { x: x + widthOf(id) / 2, y });
            x += widthOf(id) + m.gapX;
          });
        });
      };
      pos.clear();
      if (only) {                      // isolated: one block, centred, with the whole stage to itself
        const block = blockOf(only, Math.min(width - 40, 900));
        const top = Math.max(96, (height - block.h + 82) / 2);
        pos.set(rootId, { x: width / 2, y: top - 62 });
        placeBlock(block, (width - block.w) / 2, top);
        return height;
      }
      if (narrow) {                    // one column under ROOT; the stage scrolls if it runs long
        pos.set(rootId, { x: width / 2, y: 30 });
        let y = 78;
        GRAPH_ORDER.forEach((id) => {
          const block = blockOf(id, width - 24);
          placeBlock(block, (width - block.w) / 2, y);
          y += block.h + 22;
        });
        return y;
      }
      const colW = (width - Math.max(190, width * 0.18)) / 2 - 24;
      let needed = height;
      [LEFT_COLUMN, RIGHT_COLUMN].forEach((sections, column) => {
        const blocks = sections.map((id) => blockOf(id, colW));
        const stack = blocks.reduce((sum, block) => sum + block.h, 0);
        const gap = Math.min(40, Math.max(14, (height - stack) / (blocks.length + 1)));
        const total = stack + gap * (blocks.length - 1);
        needed = Math.max(needed, total + 48);
        let y = Math.max(20, (height - total) / 2);
        blocks.forEach((block) => {
          const left = column === 0 ? 24 + (colW - block.w) / 2 : width - 24 - colW + (colW - block.w) / 2;
          placeBlock(block, left, y);
          y += block.h + gap;
        });
      });
      pos.set(rootId, { x: width / 2, y: height / 2 });
      return needed;
    };
    const drawEdges = () => {
      edgeEls.forEach(({ a, b, path }) => {
        const hidden = hiddenSet.has(a) || hiddenSet.has(b);
        path.style.display = hidden ? 'none' : '';
        if (hidden) return;
        const pa = pos.get(a);
        const pb = pos.get(b);
        if (pa && pb) path.setAttribute('d', `M${pa.x.toFixed(1)} ${pa.y.toFixed(1)}L${pb.x.toFixed(1)} ${pb.y.toFixed(1)}`);
      });
    };
    const place = () => {
      nodes.forEach((node) => {
        const p = pos.get(node.id);
        const el = elOf.get(node.id);
        if (!p) return;
        el.style.left = `${p.x}px`;
        el.style.top = `${p.y}px`;
      });
      drawEdges();
    };
    const showTip = (node, x, y) => {
      tip.innerHTML = `<b></b><span></span>`;
      tip.firstChild.textContent = node.label;
      tip.lastChild.textContent = node.intro;
      tip.hidden = false;
      tip.style.left = `${Math.min(Math.max(x, 132), Math.max(132, dims.w - 132))}px`;
      tip.style.top = `${Math.min(Math.max(y, 74), Math.max(74, dims.h - 8))}px`;
    };
    const hideTip = () => { tip.hidden = true; };
    const highlight = (id) => {
      const neighbors = new Set();
      if (id) incident.get(id).forEach((link) => neighbors.add(link.a === id ? link.b : link.a));
      layer.classList.toggle('has-active', Boolean(id));
      svg.classList.toggle('has-active', Boolean(id));
      edgeEls.forEach(({ a, b, path }) => path.classList.toggle('hl', Boolean(id) && (a === id || b === id)));
      elOf.forEach((el, key) => el.classList.toggle('hl', Boolean(id) && (key === id || neighbors.has(key))));
    };
    // Isolating a section takes every other node off the stage and re-lays out just that block —
    // the graph equivalent of clicking "Projects" in the classic nav.
    const syncClasses = () => {
      hiddenSet.clear();
      if (isolated) nodes.forEach((node) => {
        if (node.id !== isolated && node.id !== rootId && node.section !== isolated) hiddenSet.add(node.id);
      });
      elOf.forEach((el, id) => {
        el.classList.toggle('gone', hiddenSet.has(id));
        el.classList.toggle('is-isolated', id === isolated);
      });
      layer.classList.toggle('is-isolated', Boolean(isolated));
    };
    const build = () => {
      const width = Math.max(stage.clientWidth, 300);
      const height = Math.max(stage.clientHeight, 300);
      syncClasses();
      measure();                       // after the classes, so pill widths match the current font size
      const content = layout(width, height, isolated);
      dims = { w: width, h: content };
      svg.setAttribute('viewBox', `0 0 ${width} ${content}`);
      svg.style.width = `${width}px`;
      svg.style.height = `${content}px`;
      layer.style.height = `${content}px`;
      stage.classList.toggle('is-scroll', content > height + 4);
      stage.scrollTop = 0;
      if (hint) hint.textContent = isolated
        ? `${byId.get(isolated).label} isolated · click it again, ROOT, or empty space to see everything`
        : HINT;
      place();
    };
    const activate = (node) => {
      if (node.type === 'section') {
        isolated = isolated === node.id ? null : node.id;
        build();
        hideTip();
        return;
      }
      if (node.type === 'project') { openProject(node.id); return; }
      if (node.type === 'root') {
        if (isolated) { isolated = null; build(); hideTip(); return; }
        close();
        document.getElementById('contact')?.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth' });
      }
    };
    const bounds = (el) => {
      const halfX = el.offsetWidth / 2 + 6;
      const halfY = el.offsetHeight / 2 + 6;
      return { minX: halfX, maxX: Math.max(halfX, dims.w - halfX), minY: halfY, maxY: Math.max(halfY, dims.h - halfY) };
    };

    nodes.forEach((node) => {
      const el = elOf.get(node.id);
      let drag = null;
      let moved = false;
      el.addEventListener('pointerdown', (event) => {
        if (event.button !== 0) return;
        const start = pos.get(node.id);
        drag = { px: event.clientX, py: event.clientY, x: start.x, y: start.y, box: bounds(el) };
        moved = false;
        el.setPointerCapture(event.pointerId);
        el.classList.add('dragging');
      });
      el.addEventListener('pointermove', (event) => {
        if (!drag) return;
        const dx = event.clientX - drag.px;
        const dy = event.clientY - drag.py;
        if (Math.abs(dx) + Math.abs(dy) > 5) moved = true;
        if (!moved) return;
        const x = Math.min(Math.max(drag.x + dx, drag.box.minX), drag.box.maxX);
        const y = Math.min(Math.max(drag.y + dy, drag.box.minY), drag.box.maxY);
        pos.set(node.id, { x, y });
        place();
        showTip(node, x, y - 26);
      });
      const endDrag = (event) => {
        if (!drag) return;
        drag = null;
        el.classList.remove('dragging');
        if (event.pointerId !== undefined && el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
      };
      el.addEventListener('pointerup', endDrag);
      el.addEventListener('pointercancel', endDrag);
      el.addEventListener('click', () => {
        if (moved) { moved = false; return; }
        activate(node);
      });
      const enter = () => {
        if (drag) return;
        highlight(node.id);
        const p = pos.get(node.id);
        if (p) showTip(node, p.x, p.y - 26);
      };
      const leave = () => {
        if (drag) return;
        highlight(null);
        hideTip();
      };
      el.addEventListener('pointerenter', enter);
      // focus highlights too, except the autofocus on open: dimming the whole graph on arrival helps nobody
      el.addEventListener('focus', () => { if (!drag && !autoFocus) highlight(node.id); autoFocus = false; });
      el.addEventListener('pointerleave', leave);
      el.addEventListener('blur', leave);
    });

    const open = () => {
      lastFocus = document.activeElement;
      view.classList.add('is-open');
      view.setAttribute('aria-hidden', 'false');
      document.body.classList.add('graph-mode');
      toggle.setAttribute('aria-pressed', 'true');
      toggle.textContent = 'Classic view';
      isolated = null;
      build();
      built = true;
      autoFocus = true;
      elOf.get(graphData.root)?.focus();
    };
    const close = () => {
      view.classList.remove('is-open');
      view.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('graph-mode');
      toggle.setAttribute('aria-pressed', 'false');
      toggle.textContent = 'Graph view';
      highlight(null);
      hideTip();
      (lastFocus && document.contains(lastFocus) && !view.contains(lastFocus) ? lastFocus : toggle).focus();
    };

    toggle.addEventListener('click', () => { document.body.classList.contains('graph-mode') ? close() : open(); });
    // header links must leave graph mode, or the hidden page scrolls behind the overlay
    document.querySelectorAll('.site-header nav a, .site-header .brand').forEach((link) => link.addEventListener('click', () => {
      if (document.body.classList.contains('graph-mode')) close();
    }));
    closeBtn?.addEventListener('click', close);
    resetBtn?.addEventListener('click', () => {
      isolated = null;
      build();
      hideTip();
    });
    stage.addEventListener('click', (event) => {
      if (event.target !== stage || !isolated) return;
      isolated = null;
      build();
      hideTip();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || !document.body.classList.contains('graph-mode')) return;
      const modal = document.getElementById('project-modal');
      if (modal && modal.getAttribute('aria-hidden') === 'false') return;
      close();
    }, true); // capture: runs before the modal's own Escape handler, so one Esc only closes the topmost layer
    let resizeTimer;
    window.addEventListener('resize', () => {
      if (!built || !document.body.classList.contains('graph-mode')) return;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(build, 150);
    });
  }

  setupModal();
  setupMotion();
  setupGraph();
})();

