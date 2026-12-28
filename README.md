<p align="center">
  <img src="assets/hero.svg" width="100%" alt="Rohan Sanjay Patil — AI Engineer, Munich. Multi-agent systems, GraphRAG, active learning, vLLM serving. MSc Artificial Intelligence at THWS, thesis at BMW Group, available from April 2027.">
</p>

<p align="center">
  <a href="https://rohan-patil-ai.github.io/"><img src="https://img.shields.io/badge/Portfolio-rohan--patil--ai.github.io-ccff00?style=for-the-badge&labelColor=050505&logo=github&logoColor=ccff00" alt="Portfolio"></a>
  <a href="https://www.linkedin.com/in/rohan-patil18"><img src="https://img.shields.io/badge/LinkedIn-rohan--patil18-ccff00?style=for-the-badge&labelColor=050505&logo=linkedin&logoColor=ccff00" alt="LinkedIn"></a>
  <br>
  <a href="mailto:rohanpatilrsp@gmail.com"><img src="https://img.shields.io/badge/Email-rohanpatilrsp@gmail.com-ccff00?style=for-the-badge&labelColor=050505&logo=gmail&logoColor=ccff00" alt="Email"></a>
  <a href="RohanSanjayPatil_CV.pdf"><img src="https://img.shields.io/badge/CV-Download_PDF-ccff00?style=for-the-badge&labelColor=050505" alt="CV (PDF)"></a>
</p>

<p align="center"><sub><b>Portfolio:</b> the same story as an interactive knowledge graph — 47 nodes, 101 edges, case studies on click.</sub></p>

---

## What I do

I build AI systems that have to be **right, not just impressive**: agents that cite evidence and abstain when the evidence is weak, retrieval over industrial knowledge graphs, and vision models that hold up on billion-pixel slides.

<table>
  <tr>
    <td width="33%" valign="top">
      <b>Agents &amp; evaluation</b><br>
      Multi-agent orchestration, GraphRAG, tool calling, LLM-as-judge, path-level factuality, temporal backtesting.
    </td>
    <td width="33%" valign="top">
      <b>Vision &amp; active learning</b><br>
      YOLOv8 and Faster R-CNN on whole-slide images, QuPath hotspot extraction, hard negatives, Grad-CAM and LIME.
    </td>
    <td width="34%" valign="top">
      <b>Serving &amp; MLOps</b><br>
      vLLM behind FastAPI and Nginx, Kubernetes with ArgoCD GitOps, Docker, Grafana, Neo4j and Cypher.
    </td>
  </tr>
</table>

---

## Impact

<p align="center">
  <img src="assets/metrics.svg" width="100%" alt="29.6% to 79.3% expert-confirmed impact precision, 1,456 missed bacteria surfaced, 6,317 annotated patches (+448%), 10M+ Neo4j graph nodes.">
</p>

<p align="center"><sub>H. pylori detection in veterinary biopsy (Laboklin / THWS) across three active-learning rounds · 10M+ node Neo4j incident graph at BMW Group.</sub></p>

---

## Now

<table>
  <tr>
    <td width="33%" valign="top">
      <b>Thesis</b> <code>10/2026 – 03/2027</code><br>
      Evidence-grounded multi-agent orchestration on a temporal Neo4j knowledge graph (projects, parts, suppliers, defects) — BMW Group × CAIRO.thws.
    </td>
    <td width="33%" valign="top">
      <b>Study</b> <code>03/2025 – 03/2027</code><br>
      MSc Artificial Intelligence, THWS Würzburg-Schweinfurt · grade 2.1 · thesis submitted end of March 2027.
    </td>
    <td width="34%" valign="top">
      <b>Next</b> <code>from 04/2027</code><br>
      <b>Available from April 2027</b> for full-time AI / ML roles in Munich and the EU.
    </td>
  </tr>
</table>

---

## Selected work

### H. pylori detection in veterinary biopsy

`Master's project · Laboklin / THWS / CAIRO.thws · 10/2025 – 04/2026 · ICDD 2026 Creativity Award`

<p align="center">
  <img src="preview/hpylori.svg" width="100%" alt="Active-learning pipeline diagram: whole-slide patch scan with bacteria detections and impact precision rising from 29.6% to 79.3%.">
</p>

- Active-learning **YOLOv8 + Faster R-CNN** pipeline for **2–5 µm bacteria** across 100,000+ patches of **150K×60K px** (~9B-pixel) whole-slide images — with Laboklin domain-expert review and THWS supervision.
- QuPath glandular-epithelium hotspot extraction cut the search space by **60%**.
- Three active-learning rounds with hard negatives (ink artifacts, tissue folds, debris) grew the dataset from **1,153 to 6,317 patches (+448%)**, surfaced **1,456 missed bacteria** and raised expert-confirmed **Impact Precision from 29.6% to 79.3%**.
- Threshold-0.75 Faster R-CNN cut expert review from ~30 min to **under 1 min** (~362 flagged regions vs. ~120k patches).
- **Creativity Award, ICDD 2026** (Sibiu, Romania) · [pylori-bacteria-repo](https://github.com/hxrshx/pylori-bacteria-repo)

### Tunix — reasoning with small language models

`Google Tunix Hackathon · 12/2025 – 01/2026 · Top 3 of 400+ participants`

<p align="center">
  <img src="preview/tunix.jpg" width="100%" alt="Evaluation dashboard: baseline 58.0% vs. consensus 69.9% GSM8K accuracy, format compliance over 100 samples, reasoning-length distributions and error-type breakdown.">
</p>

- **GRPO** fine-tuning of **Gemma 2B** on GSM8K under single-TPU memory constraints: **71.3%** accuracy (54 → 71% across runs), replacing RLHF's actor-critic overhead.
- **Active Review** buffer (1:1 new-to-historical examples) against catastrophic forgetting, plus 5-temperature (0.2–1.0) consensus voting for **+8.3%** at zero extra training cost.
- [Google-Tunix-Hackathon](https://github.com/rohan-patil-ai/Google-Tunix-Hackathon) · [writeup](https://lnkd.in/eC5mZhCm) · [video](https://lnkd.in/ebcMZeGE)

### BMW — incidents to lessons learned

`BMW CAIRO Hackathon, Munich · 03/2026 · won the BMW Data Analytics Hackathon`

<p align="center">
  <img src="preview/bmw-cairo.png" width="100%" alt="BMW Incident Reporting System UI: search results with 68% confidence, AI summary, and sources split across internal solutions, knowledge base and external best practices.">
</p>

- Hybrid RAG over **1,000+ historical incident reports**: SQLite vector search plus structured database/API retrieval and live web search for matching external cases.
- A context-aware defect-analysis agent drafts lessons learned and preventive actions; a cross-department dashboard surfaces recurring failure patterns, so root-cause insight lands in minutes instead of across manual cross-team meetings.
- React 18 + TypeScript + shadcn/ui front end, FastAPI + Docker backend · [repo](https://github.com/rohan-patil-ai/BMW-Incidents-to-Lessons-AI)

### Viktor — an explainable LLM router

`European Hackathon League · TUM.ai × Viktor.com · 08/2026 · 24 h build`

<p align="center">
  <img src="preview/viktor.svg" width="100%" alt="Routing diagram: one query routed to a fast 7B model or a deep 70B model by complexity, for 60% lower cost.">
</p>

- Offline router built in 24 hours with a 5-person team for a challenge set by the Viktor.com co-founder: semantic TF-IDF plus execution metadata feed a gradient boosted classifier trained on held-out routing decisions.
- **~40% cost reduction** on the held-out evaluation; extended post-event (RouteLLM / HybridLLM inspired) to **60%+ token cost savings** with no quality drop.
- Feature importances tell the operator *why* a query went to the small model · [repo](https://lnkd.in/eMUQn4X6)

---

## More work

| Project | What it does | Stack |
|:---|:---|:---|
| **Local German STT with PII redaction** `side project` · [repo](https://github.com/rohan-patil-ai/Local-German-stt) | Self-hosted German speech-to-text: faster-whisper runs locally and every transcript is redacted (IBAN, email, phone, postcode + city, street address) before anyone reads it. FastAPI + WebSocket streaming, token auth, rate limit, Docker, 28 tests in CI. | faster-whisper · FastAPI · WebSocket · Docker |
| **CAIRA — on-premise student mentor** `CAIRO.thws` | Privacy-first bilingual (EN/DE) RAG over 50+ administrative PDFs; documents never leave campus. Moving to vLLM behind FastAPI/Nginx cut answers from 60 s to **under 5 s (12×)**. | Qwen 1.5-7B · multilingual-e5-small · FAISS · vLLM · Gradio |
| **Blackjack reinforcement learning** | Monte Carlo, Q-Learning and Double Q-Learning over 100K–5M hands; learned policy matches textbook optimal play, win rate 42.29% → 42.75%. | Python · NumPy · Matplotlib |
| **Explainable medical AI &amp; edge** | ResNet50 pneumonia detection (94% recall, 87% accuracy, Grad-CAM + LIME); Taylor-pruned MobileNetV2 at 50% sparsity: 95.2% accuracy, 8.9 → 6.1 MB, 10+ FPS via TensorRT. | PyTorch · TensorRT · Grad-CAM · LIME |
| **Waterfowl in UAV imagery** | YOLOv8 early fusion aligning 512×640 thermal heatmaps with 3000×4000 RGB frames for **7×7 px** targets: 90.5% thermal mAP50, 91.8% fused precision. | YOLOv8 · OpenCV |
| **Suspect prediction ensemble** `BMSIT thesis` | k-NN, Random Forest and Extra Trees: **96% precision, 97% F1** (+4% vs. baseline), 93.5% accuracy on socio-economic imbalance analysis. | scikit-learn · Pandas |
| **Automated parking OCR** | OCR plus NumPy/SciPy cleaning pipeline: 10× faster entry, 70% fewer errors, 85% fewer inconsistencies, +40% data quality score. | Python · OCR · OpenCV |
| **Insights4You** | NLP pipelines for 10 prompt types with on-demand analytics and visuals in under 3 s. | Python · NLP |
| **Variational Autoencoder** | Probabilistic VAE with reconstruction loss and KL divergence in latent space, trained for face generation. | PyTorch · Probabilistic ML |
| **Particle filter** | Kinematics simulation of N balls tracked with 200–8,000 particles under sensor dropouts up to 0.3 s. | Python · NumPy · State estimation |

---

## Experience

| Role | What I built |
|:---|:---|
| **Master Thesis Researcher**<br>BMW Group AG, Munich<br>`10/2026 – 03/2027` | Evidence-grounded multi-agent orchestration on a temporal Neo4j graph (projects, parts, suppliers, defects): agents cite evidence, cross-verify claims, separate BMW-grounded facts from general model knowledge and abstain under weak evidence. Temporal backtesting on held-out vehicle launches against numerical risk predictors and rule-based agents, joint supervision with THWS / CAIRO.thws. |
| **AI Engineer (Internship)**<br>BMW Group AG, Munich<br>`03/2026 – 09/2026` | Tool-calling multi-agent retrieval (Claude Sonnet, GPT-4.1, BMW GAIA) over a **10M+ node Neo4j graph**, surfacing root causes and proven fixes for plant managers in **under 30 s**, with defined fallbacks for "nothing found" and "stuck". Evaluated with LLM-as-judge, expert review and path-level factuality checks; TF-IDF clustering of supplier complaints and defect reports at **~96% F1**. Owned the self-hosted AWS/Kubernetes platform (Docker, ArgoCD GitOps, Grafana, Hubble UI) so one git push builds and deploys. Won the **BMW Data Analytics Hackathon**. |
| **Web Automation Engineer (HiWi)**<br>JMU Würzburg · EU EFRE DiReKT<br>`01/2026 – 03/2026` | Rebuilt a paid LinkedIn data workflow as an in-house **n8n** pipeline (0 EUR ongoing). Automated the project site: Strapi CMS → Hugo → Docker → GitLab CI/CD → Nginx, deploying on every push. |
| **Machine Learning Researcher**<br>Compsoft Technologies, Bengaluru<br>`10/2023 – 12/2023` | Python OCR-ingestion pipeline at **~5,000+ records/run** with clean CSV export; benchmarked 6 OCR engines across 8 document types. Ran 75 end-to-end tests on an automated parking system, found 12 critical defects and improved reliability by **25%**. |

---

## Toolkit

<p align="center">
  <img src="https://skillicons.dev/icons?i=py,pytorch,tensorflow,opencv,sklearn,fastapi,docker,kubernetes,aws,nginx,grafana,git,gitlab,github,react,ts,linux,cpp,java,sqlite&perline=10" alt="Python, PyTorch, TensorFlow, OpenCV, scikit-learn, FastAPI, Docker, Kubernetes, AWS, Nginx, Grafana, Git, GitLab, GitHub, React, TypeScript, Linux, C++, Java, SQLite">
</p>

<table>
  <tr>
    <td width="50%" valign="top">
      <b>Agents &amp; GenAI</b><br>
      Multi-agent orchestration · GraphRAG · hybrid retrieval · tool calling · LLM-as-judge · factuality evaluation · vLLM · LoRA · GRPO · FAISS
    </td>
    <td width="50%" valign="top">
      <b>Vision &amp; documents</b><br>
      YOLOv8 · Faster R-CNN · ResNet50 · MobileNetV2 · TensorRT · Grad-CAM · LIME · QuPath · PyMuPDF · Tesseract OCR · faster-whisper · OpenCV
    </td>
  </tr>
  <tr>
    <td valign="top">
      <b>Infra &amp; data</b><br>
      ArgoCD (GitOps) · GitLab CI/CD · GitHub Actions · Palantir Foundry · Neo4j (Cypher) · SQL / NoSQL · n8n · Hubble UI · Microsoft Copilot in daily use
    </td>
    <td valign="top">
      <b>Apps &amp; BI</b><br>
      FastAPI · Nginx · React · TypeScript · Oracle APEX · Plotly · Power BI · Tableau
    </td>
  </tr>
</table>

---

## Education & recognition

<table>
  <tr>
    <td width="50%" valign="top">
      <b>Education</b><br>
      <b>MSc Artificial Intelligence</b>, THWS Würzburg-Schweinfurt — <code>03/2025 – 03/2027 (exp.)</code>, grade 2.1 (thesis: multi-agent pre-launch defect prevention)<br><br>
      <b>BE Computer Science &amp; Engineering</b>, BMSIT Bengaluru — <code>12/2020 – 07/2024</code>, 1.8 (8.4 CGPA; thesis: ensemble suspect prediction)
    </td>
    <td width="50%" valign="top">
      <b>Awards</b><br>
      ICDD 2026 Creativity Award · BMW Data Analytics Hackathon winner · Google Tunix Hackathon Top 3 (400+) · THWS HR / CAIRO.thws Hackathon, BMW Quality Management track<br><br>
      <b>Languages</b><br>
      English C1 (IELTS 8.0) · German B1 (B2 in progress) · Hindi fluent
    </td>
  </tr>
</table>

<details>
<summary><b>Certificates</b></summary>

- Complete Data Science Bootcamp (Udemy)
- Computer Network Foundation (Udemy)
- GenAI / UiPath Document Understanding (LinkedIn)
- NoSQL Database (Great Learning)

</details>

---

<p align="center">
  <a href="https://rohan-patil-ai.github.io/"><b>rohan-patil-ai.github.io</b></a> ·
  <a href="https://www.linkedin.com/in/rohan-patil18">LinkedIn</a> ·
  <a href="mailto:rohanpatilrsp@gmail.com">rohanpatilrsp@gmail.com</a> ·
  <a href="RohanSanjayPatil_CV.pdf">CV (PDF)</a>
  <br>
  <sub>Munich, Germany · available from April 2027</sub>
</p>
