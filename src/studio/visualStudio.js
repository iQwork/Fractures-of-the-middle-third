import { VISUAL_STUDIO_PART_1 } from "../data/visualStudioDataPart1.js";
import { VISUAL_STUDIO_PART_2 } from "../data/visualStudioDataPart2.js";

const ALL_STUDIOS = {
  ...VISUAL_STUDIO_PART_1,
  ...VISUAL_STUDIO_PART_2
};

// Palette preserved strictly as requested (#111315 -> #1B2025, #F2F2F0, #A8C5D8)
const COLOR_TEXT = "#F2F2F0";
const COLOR_ACCENT = "#A8C5D8";
const COLOR_OK = "#7FB5A4";
const COLOR_WARN = "#D8896C";
const COLOR_INFO = "#A8C5D8";

const activeCleanups = new Map();
const focusClearTimers = new WeakMap();

export function cleanupAllStudios() {
  activeCleanups.forEach((fn) => {
    try { fn(); } catch { /* noop */ }
  });
  activeCleanups.clear();
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function safeR(r) {
  const n = Number(r);
  return Number.isFinite(n) && n > 0.5 ? n : 0.5;
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

function statusColor(kind) {
  if (kind === "ok") return COLOR_OK;
  if (kind === "warn") return COLOR_WARN;
  return COLOR_INFO;
}

// Compute non-overlapping pin positions in normalized (0..1) space
export function resolvePinCollisions(pins) {
  const out = pins.map((p) => ({ ...p, dx: clamp(p.x, 0.06, 0.94), dy: clamp(p.y, 0.09, 0.91) }));
  const minDist = 0.072;
  for (let iter = 0; iter < 12; iter++) {
    for (let i = 0; i < out.length; i++) {
      for (let j = i + 1; j < out.length; j++) {
        const a = out[i];
        const b = out[j];
        let vx = b.dx - a.dx;
        let vy = b.dy - a.dy;
        let dist = Math.hypot(vx, vy);
        if (dist < 0.0001) { vx = 0.01; vy = 0; dist = 0.01; }
        if (dist < minDist) {
          const push = (minDist - dist) * 0.52;
          const nx = vx / dist;
          const ny = vy / dist;
          a.dx = clamp(a.dx - nx * push, 0.06, 0.94);
          a.dy = clamp(a.dy - ny * push, 0.09, 0.91);
          b.dx = clamp(b.dx + nx * push, 0.06, 0.94);
          b.dy = clamp(b.dy + ny * push, 0.09, 0.91);
        }
      }
    }
  }
  return out;
}

// Evaluate status object for a scenario at a slider value (0..100)
export function evalScenarioStatus(sc, sliderVal) {
  if (typeof sc.getStatus === "function") return sc.getStatus(sliderVal);
  const v = clamp(Number(sliderVal ?? sc.defaultVar ?? 50), 0, 100);
  if (v >= 72 && sc.statusHigh) return sc.statusHigh;
  if (v <= 32 && sc.statusLow) return sc.statusLow;
  return sc.statusMid || { level: "info", label: sc.pill || "Active Focus" };
}

// Pure canvas drawing engine — strict separation: normalized (0..1) -> toPx(x, y)
// Safe to run in headless Node dry-run verification with a mock 2D context!
export function drawStudioFrame(ctx, w, h, state) {
  const { scenario, sliderVal, timeSec, camCx, camCy, camZoom, activePin, showDim = true } = state;
  if (!ctx || !scenario || !(w > 0) || !(h > 0)) return;

  // Map image-normalized (nx, ny) through active camera transform to viewport px
  const z = Math.max(1, Number(camZoom) || 1);
  const cx = Number.isFinite(camCx) ? camCx : 0.5;
  const cy = Number.isFinite(camCy) ? camCy : 0.5;
  const toPx = (nx, ny) => ({
    x: (nx - cx) * z * w + w * 0.5,
    y: (ny - cy) * z * h + h * 0.5
  });
  const unit = Math.min(w, h);
  const varT = clamp((Number(sliderVal ?? 50)) / 100, 0, 1);

  ctx.clearRect(0, 0, w, h);

  // Layer 2: Uniform 24% charcoal scrim lifted smoothly over the spotlight focus (no hard rings!)
  if (showDim) {
    const focus = scenario.focus || { x: cx, y: cy, r: 0.28 };
    const fp = toPx(focus.x, focus.y);
    const baseR = safeR((focus.r || 0.28) * unit * (0.9 + varT * 0.22) * Math.min(z, 1.45));

    ctx.save();
    ctx.fillStyle = "rgba(17, 19, 21, 0.26)";
    ctx.fillRect(0, 0, w, h);

    // Punch out volumetric soft spotlight hole so target shines with cinematic clarity
    ctx.globalCompositeOperation = "destination-out";
    const hole = ctx.createRadialGradient(fp.x, fp.y, safeR(baseR * 0.14), fp.x, fp.y, safeR(baseR * 1.45));
    hole.addColorStop(0, "rgba(0,0,0,1)");
    hole.addColorStop(0.55, "rgba(0,0,0,0.86)");
    hole.addColorStop(0.84, "rgba(0,0,0,0.28)");
    hole.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = hole;
    ctx.beginPath();
    ctx.arc(fp.x, fp.y, safeR(baseR * 1.45), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Soft additive volumetric warmth over focus
    ctx.save();
    const glow = ctx.createRadialGradient(fp.x, fp.y, 0, fp.x, fp.y, safeR(baseR * 1.15));
    glow.addColorStop(0, "rgba(168, 197, 216, 0.085)");
    glow.addColorStop(0.58, "rgba(242, 242, 240, 0.028)");
    glow.addColorStop(1, "rgba(17, 19, 21, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(fp.x, fp.y, safeR(baseR * 1.15), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Layer 3: Primitives (FlowTrack, ShockRings, FixedGuide, FixedAngleArc, CanvasPill)
  const draws = Array.isArray(scenario.draws) ? scenario.draws : [];
  for (const d of draws) {
    if (!d) continue;
    if (d.type === "FlowTrack" && Array.isArray(d.pts) && d.pts.length >= 2) {
      const col = d.color || COLOR_ACCENT;
      ctx.save();
      ctx.beginPath();
      const p0 = toPx(d.pts[0][0], d.pts[0][1]);
      ctx.moveTo(p0.x, p0.y);
      for (let i = 1; i < d.pts.length; i++) {
        const pi = toPx(d.pts[i][0], d.pts[i][1]);
        ctx.lineTo(pi.x, pi.y);
      }
      ctx.strokeStyle = col;
      ctx.globalAlpha = 0.28 + varT * 0.22;
      ctx.lineWidth = Math.max(1.5, (d.width || 2.2) * (unit / 420));
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();

      // Animated travelling pulse dash
      ctx.setLineDash([12, 16]);
      ctx.lineDashOffset = -(timeSec * (26 + varT * 38));
      ctx.globalAlpha = 0.9;
      ctx.stroke();
      ctx.setLineDash([]);

      // Directional arrowhead at end
      const a = toPx(d.pts[d.pts.length - 2][0], d.pts[d.pts.length - 2][1]);
      const b = toPx(d.pts[d.pts.length - 1][0], d.pts[d.pts.length - 1][1]);
      const ang = Math.atan2(b.y - a.y, b.x - a.x);
      const ah = safeR(8 * (unit / 420));
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(b.x - ah * Math.cos(ang - 0.5), b.y - ah * Math.sin(ang - 0.5));
      ctx.lineTo(b.x - ah * Math.cos(ang + 0.5), b.y - ah * Math.sin(ang + 0.5));
      ctx.closePath();
      ctx.fillStyle = col;
      ctx.fill();
      ctx.restore();
    }

    if (d.type === "ShockRings") {
      const c = toPx(d.x, d.y);
      const col = d.color || COLOR_WARN;
      const base = safeR((d.r || 0.06) * unit * (0.75 + varT * 0.45));
      for (let k = 0; k < 2; k++) {
        const phase = (timeSec * 0.55 + k * 0.5) % 1;
        const rr = safeR(base * (0.45 + phase * 1.15));
        const alpha = (1 - phase) * (0.34 + varT * 0.22);
        ctx.save();
        ctx.beginPath();
        ctx.arc(c.x, c.y, rr, 0, Math.PI * 2);
        ctx.strokeStyle = col;
        ctx.globalAlpha = clamp(alpha, 0, 0.7);
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }
    }

    if (d.type === "FixedGuide") {
      const p1 = toPx(d.x1, d.y1);
      const p2 = toPx(d.x2, d.y2);
      const col = d.color || COLOR_TEXT;
      ctx.save();
      ctx.strokeStyle = col;
      ctx.globalAlpha = 0.72;
      ctx.lineWidth = 1.4;
      if (d.dashed) ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
      ctx.setLineDash([]);

      // Perpendicular end ticks
      const ang = Math.atan2(p2.y - p1.y, p2.x - p1.x) + Math.PI / 2;
      const tk = 5;
      for (const pt of [p1, p2]) {
        ctx.beginPath();
        ctx.moveTo(pt.x - Math.cos(ang) * tk, pt.y - Math.sin(ang) * tk);
        ctx.lineTo(pt.x + Math.cos(ang) * tk, pt.y + Math.sin(ang) * tk);
        ctx.stroke();
      }
      ctx.restore();
    }

    if (d.type === "FixedAngleArc") {
      const c = toPx(d.x, d.y);
      const rr = safeR((d.r || 0.08) * unit);
      const a0 = Number(d.startDeg || 0) * (Math.PI / 180);
      const a1 = (Number(d.endDeg || 60) + (varT - 0.5) * Number(d.varSweep || 0)) * (Math.PI / 180);
      ctx.save();
      ctx.beginPath();
      ctx.arc(c.x, c.y, rr, Math.min(a0, a1), Math.max(a0, a1));
      ctx.strokeStyle = d.color || COLOR_ACCENT;
      ctx.globalAlpha = 0.85;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }
  }

  // Live CanvasPill above the active focus (updates immediately with scenario & slider!)
  const st = evalScenarioStatus(scenario, sliderVal);
  const pillCol = statusColor(st.level);
  const pillText = scenario.pillText
    ? typeof scenario.pillText === "function"
      ? scenario.pillText(sliderVal)
      : scenario.pillText
    : `${scenario.pill || ""} · ${Math.round(sliderVal)}%`;
  const pillPos = toPx(
    scenario.pillPos?.x ?? activePin?.x ?? cx,
    clamp((scenario.pillPos?.y ?? (activePin ? activePin.y - 0.11 : cy - 0.14)), 0.12, 0.88)
  );
  drawCanvasPill(ctx, pillPos.x, pillPos.y, pillText, pillCol, w);
}

function drawCanvasPill(ctx, x, y, text, accent, maxW) {
  if (!text) return;
  ctx.save();
  ctx.font = '600 12px "Plus Jakarta Sans", system-ui, sans-serif';
  const metrics = ctx.measureText(text);
  const pw = Math.min(maxW - 24, Math.max(88, (metrics?.width || 90) + 26));
  const ph = 26;
  const rx = clamp(x - pw / 2, 12, maxW - pw - 12);
  const ry = clamp(y - ph / 2, 14, (ctx.canvas?.clientHeight || 400) - ph - 14);
  const r = 13;

  ctx.fillStyle = "rgba(17, 19, 21, 0.86)";
  ctx.strokeStyle = accent;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(rx + r, ry);
  ctx.arcTo(rx + pw, ry, rx + pw, ry + ph, r);
  ctx.arcTo(rx + pw, ry + ph, rx, ry + ph, r);
  ctx.arcTo(rx, ry + ph, rx, ry, r);
  ctx.arcTo(rx, ry, rx + pw, ry, r);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = COLOR_TEXT;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, rx + pw / 2, ry + ph / 2 + 0.5);
  ctx.restore();
}

// Compute peripheral SVG leader arrow path from active pin to callout card (never crossing center!)
function computeLeaderPath(pinPx, cardSide, vpW, vpH) {
  const startX = pinPx.x;
  const startY = pinPx.y;
  const endX = cardSide === "left" ? 210 : vpW - 210;
  const endY = cardSide === "left" ? vpH - 64 : vpH - 64;
  // Route along outer edge away from center (vpW / 2, vpH / 2)
  const ctrlX = cardSide === "left" ? Math.min(startX, 140) : Math.max(startX, vpW - 140);
  const ctrlY = Math.max(startY, vpH * 0.62);
  return `M ${startX.toFixed(1)} ${startY.toFixed(1)} Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
}

// Jump cleanly to the EXACT verbatim English sentence matching pin.syncKeywords
function jumpToSyncedSentence(topicId, keywords) {
  const topicEl = document.getElementById("topic-" + topicId);
  if (!topicEl) return;

  const prevTimer = focusClearTimers.get(topicEl);
  if (prevTimer) window.clearTimeout(prevTimer);
  topicEl.querySelectorAll(".is-lecture-focus").forEach((el) => el.classList.remove("is-lecture-focus"));

  const segs = Array.from(topicEl.querySelectorAll(".segment-pair"));
  let targetSeg = null;
  let targetMarks = [];

  for (const kw of keywords || []) {
    const low = String(kw).toLowerCase();
    for (const seg of segs) {
      const enText = (seg.querySelector(".en-block")?.textContent || "").toLowerCase();
      if (enText.includes(low)) {
        targetSeg = seg;
        // Highlight matching mark[data-pair] if present inside this segment
        seg.querySelectorAll(".en-block mark[data-pair]").forEach((mk) => {
          if ((mk.textContent || "").toLowerCase().includes(low)) {
            const pid = mk.getAttribute("data-pair");
            seg.querySelectorAll('mark[data-pair="' + pid + '"]').forEach((m2) => targetMarks.push(m2));
          }
        });
        break;
      }
    }
    if (targetSeg) break;
  }

  if (!targetSeg) targetSeg = segs[0];
  if (!targetSeg) return;

  targetSeg.classList.add("is-lecture-focus");
  targetMarks.forEach((m) => m.classList.add("is-lecture-focus"));

  const scrollEl = targetMarks[0] || targetSeg;
  scrollEl.scrollIntoView({
    behavior: prefersReducedMotion() ? "auto" : "smooth",
    block: "center"
  });

  const tid = window.setTimeout(() => {
    topicEl.querySelectorAll(".is-lecture-focus").forEach((el) => el.classList.remove("is-lecture-focus"));
  }, 3200);
  focusClearTimers.set(topicEl, tid);
}

export function mountMediaStudio(stage, topic) {
  if (!stage || !topic) return;
  const spec = ALL_STUDIOS[topic.id];
  if (!spec || !spec.scenarios?.length) {
    stage.innerHTML = "";
    return;
  }

  if (activeCleanups.has(topic.id)) {
    activeCleanups.get(topic.id)();
    activeCleanups.delete(topic.id);
  }

  stage.removeAttribute("data-sim-placeholder");
  stage.classList.add("studio-mounted");

  const pins = resolvePinCollisions(spec.pins || []);
  const pinMap = new Map(pins.map((p) => [p.id, p]));
  const scenarios = spec.scenarios;
  const hasExtra = Boolean(spec.extraImages?.length);
  const extraImg = hasExtra ? spec.extraImages[0] : null;

  let scenIdx = 0;
  let activePinId = scenarios[0].activePinId || pins[0]?.id;
  let sliderVal = scenarios[0].defaultVar ?? 50;
  let playing = false;
  let speed = 1;
  let elapsed = 0;
  let hideLabels = false;
  let loupeOn = false;
  let rulerOn = false;
  let rulerPts = [];
  let useExtra = false;
  let userZoomOffset = 0;
  let draggingHandle = false;
  let rafId = null;
  let lastTs = 0;

  // Smooth spring camera state (Apple-like damped lerp)
  let camCx = scenarios[0].cam?.cx ?? 0.5;
  let camCy = scenarios[0].cam?.cy ?? 0.5;
  let camZoom = scenarios[0].cam?.zoom ?? 1;

  // Preload primary and optional extra image
  [spec.image, extraImg?.src].filter(Boolean).forEach((src) => {
    const im = new Image();
    im.src = src;
  });

  const scenarioBtnsHtml = scenarios
    .map(
      (sc, i) =>
        `<button type="button" class="st-scen-btn${i === 0 ? " is-active" : ""}" data-st-scen="${i}">` +
        `<span class="st-scen-idx">${i + 1}</span><span>${esc(sc.labelAr)}</span></button>`
    )
    .join("");

  const pinChipsHtml = pins
    .map(
      (p, i) =>
        `<button type="button" class="st-insp-chip${p.id === activePinId ? " is-active" : ""}" data-st-pin-chip="${esc(p.id)}" title="${esc(p.nameEn)}">` +
        `<span class="st-insp-num">${i + 1}</span>` +
        `<span class="st-insp-chip-label">${esc(p.nameAr)}</span>` +
        `</button>`
    )
    .join("");

  const pinsDomHtml = pins
    .map(
      (p, i) =>
        `<button type="button" class="st-pin-dot${p.id === activePinId ? " is-active" : ""}" data-st-pin="${esc(p.id)}" ` +
        `aria-label="${esc(p.nameEn)} — ${esc(p.nameAr)}" title="${esc(p.nameEn)}">${i + 1}</button>`
    )
    .join("");

  stage.innerHTML = `
    <div class="st-shell" role="region" aria-label="${esc(spec.titleAr || topic.titleAr)}">
      <div class="st-topbar">
        <div class="st-topbar-title">
          <span class="st-topic-ar">${esc(spec.titleAr || topic.titleAr)}</span>
          <span class="st-topic-en ltr">${esc(spec.titleEn || topic.titleEn)}</span>
        </div>
        <div class="st-topbar-tools" role="group" aria-label="أدوات العرض">
          ${hasExtra ? `<button type="button" class="st-tool-btn" data-st-extra aria-pressed="false">${esc(spec.supportsXray ? "مقطع إشعاعي" : (extraImg.toggleLabel || "عرض مقارن"))}</button>` : ""}
          <button type="button" class="st-tool-btn" data-st-loupe aria-pressed="false">عدسة 2.5x</button>
          <button type="button" class="st-tool-btn" data-st-ruler aria-pressed="false">مسطرة mm</button>
          <button type="button" class="st-tool-btn" data-st-hide aria-pressed="false">إخفاء التسميات</button>
        </div>
      </div>

      <div class="st-stage-frame">
        <div class="st-viewport" data-st-vp>
          <div class="st-camera-layer" data-st-cam>
            <img class="st-img" data-st-img src="${spec.image}" alt="${esc(spec.imageAlt || topic.titleAr)}" referrerPolicy="no-referrer" decoding="async" draggable="false"/>
          </div>

          <canvas class="st-canvas" data-st-canvas aria-hidden="true"></canvas>

          <svg class="st-leader-svg" data-st-leader aria-hidden="true">
            <path class="st-leader-path" data-st-leader-path d="" fill="none" stroke="${COLOR_ACCENT}" stroke-width="1.3" stroke-dasharray="4 4"/>
          </svg>

          <div class="st-overlay-ui" data-st-overlay-ui>
            <div class="st-hud-right">
              <span class="st-step-label" data-st-step>مشهد 1 من ${scenarios.length}</span>
              <span class="st-stage-badge ltr" data-st-badge></span>
            </div>

            <span class="st-status-pill" data-st-hud-status hidden></span>

            <div class="st-pins-layer" data-st-pins>${pinsDomHtml}</div>

            <div class="st-handle-track" aria-hidden="true"></div>
            <button type="button" class="st-drag-handle" data-st-handle title="اسحب يميناً أو يساراً لتعديل المتغير الطبي مباشرة" aria-label="مقبض سحب المتغير الطبي"></button>

            <div class="st-callout-card" data-st-callout>
              <div class="st-callout-en ltr" data-st-co-en></div>
              <div class="st-callout-ar" data-st-co-ar></div>
              <div class="st-callout-desc" data-st-co-desc hidden></div>
            </div>

            <div class="st-ruler-readout ltr" data-st-ruler-out hidden></div>
          </div>

          <div class="st-loupe" data-st-loupe-lens hidden aria-hidden="true"></div>
        </div>

        <div class="st-timeline-bar">
          <div class="st-seg-group">
            <button type="button" class="st-ctrl-btn is-primary" data-st-play aria-pressed="false">تشغيل</button>
            <button type="button" class="st-ctrl-btn" data-st-restart>إعادة</button>
            <button type="button" class="st-ctrl-btn" data-st-plus1>+1 ث</button>
          </div>
          <div class="st-progress-wrap">
            <input type="range" class="st-scrub-range" data-st-scrub min="0" max="100" step="1" value="0" aria-label="شريط تقديم المشهد"/>
            <span class="st-time-label ltr tabular-nums" data-st-time>0.0 / 6.0s</span>
          </div>
          <div class="st-seg-group st-speed-group" role="group" aria-label="سرعة التشغيل">
            <button type="button" class="st-ctrl-btn" data-st-speed="0.5" aria-pressed="false">0.5x</button>
            <button type="button" class="st-ctrl-btn" data-st-speed="1" aria-pressed="true">1x</button>
            <button type="button" class="st-ctrl-btn" data-st-speed="1.5" aria-pressed="false">1.5x</button>
          </div>
          <div class="st-seg-group" role="group" aria-label="تكبير وتوسيط">
            <button type="button" class="st-ctrl-btn" data-st-zoom-in aria-label="تكبير">+</button>
            <button type="button" class="st-ctrl-btn" data-st-zoom-out aria-label="تصغير">−</button>
            <button type="button" class="st-ctrl-btn" data-st-zoom-reset aria-label="توسيط الكاميرا">توسيط</button>
          </div>
        </div>
      </div>

      <div class="st-mobile-callout-slot" data-st-mobile-callout></div>

      <div class="st-controls-deck">
        <div class="st-scenario-strip" role="tablist" aria-label="السيناريوهات">${scenarioBtnsHtml}</div>
        <div class="st-var-row">
          <label class="st-var-label" for="st-var-${esc(topic.id)}" data-st-var-label>${esc(spec.varLabel || "المتغير السريري")}</label>
          <input type="range" class="st-var-slider" id="st-var-${esc(topic.id)}" data-st-slider min="0" max="100" step="1" value="${sliderVal}"/>
          <span class="st-var-val ltr tabular-nums" data-st-var-val>${sliderVal}%</span>
          <span class="st-status-pill" data-st-status></span>
        </div>
      </div>

      <div class="st-cards-grid">
        <div class="st-card">
          <div class="st-card-label">الوصف البصري المباشر</div>
          <p class="st-card-body" data-st-card-see></p>
        </div>
        <div class="st-card">
          <div class="st-card-label">التفسير السريري</div>
          <p class="st-card-body" data-st-card-why></p>
        </div>
        <div class="st-card st-card-exam">
          <div class="st-card-label">زبدة الامتحان</div>
          <p class="st-card-body" data-st-card-exam-ar></p>
          <p class="st-card-quote ltr" data-st-card-exam-en></p>
        </div>
      </div>

      <div class="st-inspector">
        <div class="st-insp-chips-row" aria-label="دليل النقاط التشريحية">${pinChipsHtml}</div>
        <div class="st-inspector-body">
          <div class="st-inspector-head">
            <div class="st-insp-titles">
              <div class="st-insp-ar" data-st-insp-ar></div>
              <div class="st-insp-en ltr" data-st-insp-en></div>
            </div>
            <button type="button" class="st-jump-btn" data-st-jump>
              <span>↑</span>
              <span>الرجوع إلى النص العلمي</span>
            </button>
          </div>
          <p class="st-insp-desc" data-st-insp-desc></p>
        </div>
      </div>
    </div>
  `;

  const vp = stage.querySelector("[data-st-vp]");
  const camEl = stage.querySelector("[data-st-cam]");
  const imgEl = stage.querySelector("[data-st-img]");
  const canvas = stage.querySelector("[data-st-canvas]");
  const ctx = canvas?.getContext("2d");
  const leaderSvg = stage.querySelector("[data-st-leader]");
  const leaderPath = stage.querySelector("[data-st-leader-path]");
  const overlayUi = stage.querySelector("[data-st-overlay-ui]");
  const stepEl = stage.querySelector("[data-st-step]");
  const badgeEl = stage.querySelector("[data-st-badge]");
  const hudStatusEl = stage.querySelector("[data-st-hud-status]");
  const handleEl = stage.querySelector("[data-st-handle]");
  const calloutEl = stage.querySelector("[data-st-callout]");
  const mobileCalloutSlot = stage.querySelector("[data-st-mobile-callout]");
  const coEn = stage.querySelector("[data-st-co-en]");
  const coAr = stage.querySelector("[data-st-co-ar]");
  const coDesc = stage.querySelector("[data-st-co-desc]");
  const rulerOut = stage.querySelector("[data-st-ruler-out]");
  const loupeEl = stage.querySelector("[data-st-loupe-lens]");

  const scrubEl = stage.querySelector("[data-st-scrub]");
  const timeEl = stage.querySelector("[data-st-time]");
  const playBtn = stage.querySelector("[data-st-play]");
  const restartBtn = stage.querySelector("[data-st-restart]");
  const plus1Btn = stage.querySelector("[data-st-plus1]");
  const speedBtns = Array.from(stage.querySelectorAll("[data-st-speed]"));
  const zoomInBtn = stage.querySelector("[data-st-zoom-in]");
  const zoomOutBtn = stage.querySelector("[data-st-zoom-out]");
  const zoomResetBtn = stage.querySelector("[data-st-zoom-reset]");
  const extraBtn = stage.querySelector("[data-st-extra]");
  const loupeBtn = stage.querySelector("[data-st-loupe]");
  const rulerBtn = stage.querySelector("[data-st-ruler]");
  const hideBtn = stage.querySelector("[data-st-hide]");

  const sliderEl = stage.querySelector("[data-st-slider]");
  const varValEl = stage.querySelector("[data-st-var-val]");
  const varLabelEl = stage.querySelector("[data-st-var-label]");
  const statusEl = stage.querySelector("[data-st-status]");

  const inspEn = stage.querySelector("[data-st-insp-en]");
  const inspAr = stage.querySelector("[data-st-insp-ar]");
  const inspDesc = stage.querySelector("[data-st-insp-desc]");
  const jumpBtn = stage.querySelector("[data-st-jump]");

  const cardSee = stage.querySelector("[data-st-card-see]");
  const cardWhy = stage.querySelector("[data-st-card-why]");
  const cardExamAr = stage.querySelector("[data-st-card-exam-ar]");
  const cardExamEn = stage.querySelector("[data-st-card-exam-en]");

  const scenBtns = Array.from(stage.querySelectorAll("[data-st-scen]"));
  const pinChips = Array.from(stage.querySelectorAll("[data-st-pin-chip]"));
  const pinDots = Array.from(stage.querySelectorAll("[data-st-pin]"));

  function currentScen() { return scenarios[scenIdx] || scenarios[0]; }
  function currentPin() { return pinMap.get(activePinId) || pins[0]; }

  function resizeCanvas() {
    if (!vp || !canvas) return;
    const rect = vp.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function syncCalloutHost() {
    if (!calloutEl || !overlayUi || !mobileCalloutSlot) return;
    if (window.innerWidth <= 760) {
      if (calloutEl.parentNode !== mobileCalloutSlot) {
        mobileCalloutSlot.appendChild(calloutEl);
      }
    } else if (calloutEl.parentNode !== overlayUi) {
      overlayUi.appendChild(calloutEl);
    }
  }

  function updateStatusUI() {
    const sc = currentScen();
    const st = evalScenarioStatus(sc, sliderVal);
    if (varValEl) varValEl.textContent = `${Math.round(sliderVal)}%`;
    if (sliderEl) sliderEl.value = String(Math.round(sliderVal));
    if (statusEl) {
      statusEl.textContent = st.label;
      statusEl.dataset.level = st.level || "info";
    }
    if (hudStatusEl) {
      hudStatusEl.textContent = st.label;
      hudStatusEl.dataset.level = st.level || "info";
    }
  }

  function updatePinUI() {
    const p = currentPin();
    if (!p) return;
    syncCalloutHost();
    pinDots.forEach((d) => d.classList.toggle("is-active", d.getAttribute("data-st-pin") === p.id));
    pinChips.forEach((c) => c.classList.toggle("is-active", c.getAttribute("data-st-pin-chip") === p.id));
    if (coEn) coEn.textContent = p.nameEn;
    if (coAr) coAr.textContent = p.nameAr;
    if (coDesc) coDesc.textContent = p.desc;
    if (inspEn) inspEn.textContent = p.nameEn;
    if (inspAr) inspAr.textContent = p.nameAr;
    if (inspDesc) inspDesc.textContent = p.desc;
  }

  function applyScenario(idx, resetTime = true) {
    scenIdx = ((idx % scenarios.length) + scenarios.length) % scenarios.length;
    const sc = currentScen();
    activePinId = sc.activePinId || pins[0]?.id;
    sliderVal = sc.defaultVar ?? 50;
    userZoomOffset = 0;
    if (resetTime) elapsed = 0;

    if (stepEl) stepEl.textContent = `مشهد ${scenIdx + 1} من ${scenarios.length}`;
    if (badgeEl) badgeEl.textContent = sc.stageBadge || sc.labelAr;
    if (varLabelEl) varLabelEl.textContent = sc.varLabel || spec.varLabel || "المتغير السريري";
    if (cardSee) cardSee.textContent = sc.visualDesc || "";
    if (cardWhy) cardWhy.textContent = sc.clinicalWhy || "";
    if (cardExamAr) cardExamAr.textContent = sc.examAr || "";
    if (cardExamEn) cardExamEn.textContent = sc.examEn || "";

    scenBtns.forEach((b, i) => {
      const act = i === scenIdx;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-selected", act ? "true" : "false");
    });

    updateStatusUI();
    updatePinUI();
  }

  function positionOverlays(vpW, vpH) {
    const sc = currentScen();
    const toPx = (nx, ny) => ({
      x: (nx - camCx) * camZoom * vpW + vpW * 0.5,
      y: (ny - camCy) * camZoom * vpH + vpH * 0.5
    });

    // Camera transform on layer 1 (smooth damped translate3d + scale!)
    if (camEl) {
      const tx = (0.5 - camCx) * camZoom * 100;
      const ty = (0.5 - camCy) * camZoom * 100;
      camEl.style.transform = `translate3d(${tx.toFixed(3)}%, ${ty.toFixed(3)}%, 0) scale(${camZoom.toFixed(4)})`;
    }

    // Reposition numbered pins
    pinDots.forEach((btn) => {
      const pid = btn.getAttribute("data-st-pin");
      const pin = pinMap.get(pid);
      if (!pin) return;
      const pt = toPx(pin.dx, pin.dy);
      btn.style.transform = `translate3d(${(pt.x - 14).toFixed(1)}px, ${(pt.y - 14).toFixed(1)}px, 0)`;
    });

    // Drag handle linked to slider position along horizontal line near bottom
    if (handleEl) {
      const hx = 0.16 + (sliderVal / 100) * 0.68;
      const hy = 0.88;
      handleEl.style.transform = `translate3d(${(hx * vpW - 11).toFixed(1)}px, ${(hy * vpH - 11).toFixed(1)}px, 0)`;
    }

    // Peripheral callout card + curved SVG leader arrow avoiding image center
    const ap = currentPin();
    if (ap && calloutEl && leaderPath && leaderSvg) {
      const pt = toPx(ap.dx, ap.dy);
      const side = pt.x < vpW * 0.5 ? "left" : "right";
      calloutEl.dataset.side = side;
      leaderSvg.setAttribute("viewBox", `0 0 ${vpW} ${vpH}`);
      leaderPath.setAttribute("d", computeLeaderPath(pt, side, vpW, vpH));
    }
  }

  function drawRulerOverlay(vpW, vpH) {
    if (!ctx || !rulerOn || rulerPts.length === 0) return;
    ctx.save();
    const pxPts = rulerPts.map((p) => ({ x: p.x * vpW, y: p.y * vpH }));
    pxPts.forEach((pt) => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = COLOR_ACCENT;
      ctx.fill();
    });
    if (pxPts.length === 2) {
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = COLOR_TEXT;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(pxPts[0].x, pxPts[0].y);
      ctx.lineTo(pxPts[1].x, pxPts[1].y);
      ctx.stroke();
      ctx.setLineDash([]);
      const mmPerW = Number(spec.scaleMm || 160);
      const normDist = Math.hypot(rulerPts[1].x - rulerPts[0].x, rulerPts[1].y - rulerPts[0].y);
      const estMm = (normDist * mmPerW) / Math.max(camZoom, 1);
      if (rulerOut) {
        rulerOut.hidden = false;
        rulerOut.textContent = `${estMm.toFixed(1)} mm`;
      }
    } else if (rulerOut) {
      rulerOut.hidden = false;
      rulerOut.textContent = "انقر النقطة الثانية للقياس";
    }
    ctx.restore();
  }

  function tick(ts) {
    if (!document.body.contains(stage)) {
      stopLoop();
      return;
    }
    if (!lastTs) lastTs = ts;
    const dt = Math.min((ts - lastTs) / 1000, 0.08);
    lastTs = ts;

    const sc = currentScen();
    const dur = Math.max(2, Number(sc.duration || 6));
    if (playing) {
      elapsed += dt * speed;
      if (elapsed >= dur) {
        elapsed = 0;
        applyScenario(scenIdx + 1, true);
      }
    }
    if (scrubEl) scrubEl.value = String(Math.round(clamp(elapsed / dur, 0, 1) * 100));
    if (timeEl) timeEl.textContent = `${elapsed.toFixed(1)} / ${dur.toFixed(1)}s`;
    syncCalloutHost();

    // Smooth damped camera lerp (Apple-like spring feel)
    const targetCx = sc.cam?.cx ?? 0.5;
    const targetCy = sc.cam?.cy ?? 0.5;
    const targetZ = clamp((sc.cam?.zoom ?? 1) + userZoomOffset, 1, 2.6);
    const lerp = prefersReducedMotion() ? 1 : clamp(dt * 5.2, 0.04, 0.35);
    camCx += (targetCx - camCx) * lerp;
    camCy += (targetCy - camCy) * lerp;
    camZoom += (targetZ - camZoom) * lerp;

    const rect = vp?.getBoundingClientRect();
    const vpW = rect?.width || 640;
    const vpH = rect?.height || 360;

    if (!hideLabels) {
      resizeCanvas();
      drawStudioFrame(ctx, vpW, vpH, {
        scenario: sc,
        sliderVal,
        timeSec: ts / 1000,
        camCx,
        camCy,
        camZoom,
        activePin: currentPin(),
        showDim: true
      });
      drawRulerOverlay(vpW, vpH);
      positionOverlays(vpW, vpH);
    } else {
      if (ctx) ctx.clearRect(0, 0, vpW, vpH);
      if (camEl) camEl.style.transform = "translate3d(0,0,0) scale(1)";
    }

    rafId = window.requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId != null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function setHideLabels(val) {
    hideLabels = val;
    if (overlayUi) overlayUi.hidden = hideLabels;
    if (leaderSvg) leaderSvg.style.display = hideLabels ? "none" : "";
    if (hideLabels && canvas) canvas.style.opacity = "0";
    else if (canvas) canvas.style.opacity = "1";
    if (hideLabels) {
      draggingHandle = false;
      loupeOn = false;
      if (loupeEl) loupeEl.hidden = true;
      loupeBtn?.setAttribute("aria-pressed", "false");
    }
    hideBtn?.setAttribute("aria-pressed", String(hideLabels));
    if (hideBtn) hideBtn.textContent = hideLabels ? "إظهار التسميات" : "إخفاء التسميات";
  }

  // Controls wiring
  scenBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      playing = false;
      if (playBtn) { playBtn.textContent = "تشغيل"; playBtn.setAttribute("aria-pressed", "false"); }
      applyScenario(Number(btn.getAttribute("data-st-scen") || 0), true);
    });
  });

  pinDots.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      activePinId = btn.getAttribute("data-st-pin");
      updatePinUI();
    });
  });

  pinChips.forEach((btn) => {
    btn.addEventListener("click", () => {
      activePinId = btn.getAttribute("data-st-pin-chip");
      updatePinUI();
    });
  });

  sliderEl?.addEventListener("input", () => {
    sliderVal = Number(sliderEl.value);
    updateStatusUI();
  });

  playBtn?.addEventListener("click", () => {
    playing = !playing;
    playBtn.textContent = playing ? "إيقاف مؤقت" : "تشغيل";
    playBtn.setAttribute("aria-pressed", String(playing));
  });

  restartBtn?.addEventListener("click", () => {
    elapsed = 0;
    applyScenario(0, true);
  });

  plus1Btn?.addEventListener("click", () => {
    const dur = Math.max(2, Number(currentScen().duration || 6));
    elapsed = Math.min(dur - 0.05, elapsed + 1);
  });

  scrubEl?.addEventListener("input", () => {
    const dur = Math.max(2, Number(currentScen().duration || 6));
    elapsed = (Number(scrubEl.value) / 100) * dur;
  });

  speedBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      speed = Number(btn.getAttribute("data-st-speed") || 1);
      speedBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    });
  });

  zoomInBtn?.addEventListener("click", () => {
    userZoomOffset = clamp(userZoomOffset + 0.25, -0.4, 1.4);
  });
  zoomOutBtn?.addEventListener("click", () => {
    userZoomOffset = clamp(userZoomOffset - 0.25, -0.4, 1.4);
  });
  zoomResetBtn?.addEventListener("click", () => {
    userZoomOffset = 0;
  });

  extraBtn?.addEventListener("click", () => {
    if (!extraImg) return;
    useExtra = !useExtra;
    if (imgEl) imgEl.src = useExtra ? extraImg.src : spec.image;
    extraBtn.setAttribute("aria-pressed", String(useExtra));
    extraBtn.textContent = useExtra ? "العودة للصورة الأساسية" : (spec.supportsXray ? "مقطع إشعاعي إضافي" : (extraImg.toggleLabel || "عرض مقارن"));
  });

  loupeBtn?.addEventListener("click", () => {
    if (hideLabels) return;
    loupeOn = !loupeOn;
    loupeBtn.setAttribute("aria-pressed", String(loupeOn));
    if (!loupeOn && loupeEl) loupeEl.hidden = true;
  });

  rulerBtn?.addEventListener("click", () => {
    if (hideLabels) return;
    rulerOn = !rulerOn;
    rulerPts = [];
    rulerBtn.setAttribute("aria-pressed", String(rulerOn));
    if (rulerOut) {
      rulerOut.hidden = !rulerOn;
      rulerOut.textContent = "انقر نقطتين للقياس";
    }
  });

  hideBtn?.addEventListener("click", () => setHideLabels(!hideLabels));

  jumpBtn?.addEventListener("click", () => {
    const p = currentPin();
    jumpToSyncedSentence(topic.id, p?.syncKeywords || currentScen().syncKeywords || []);
  });

  // Direct drag handle on viewport linked live to medical variable slider
  handleEl?.addEventListener("pointerdown", (e) => {
    if (hideLabels) return;
    e.stopPropagation();
    draggingHandle = true;
    handleEl.setPointerCapture?.(e.pointerId);
  });
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);

  function onPointerMove(e) {
    if (!vp) return;
    const rect = vp.getBoundingClientRect();
    const nx = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    const ny = clamp((e.clientY - rect.top) / rect.height, 0, 1);

    if (draggingHandle && !hideLabels) {
      sliderVal = clamp(((nx - 0.16) / 0.68) * 100, 0, 100);
      updateStatusUI();
    }

    if (loupeOn && !hideLabels && loupeEl && imgEl) {
      const inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
      if (!inside) { loupeEl.hidden = true; return; }
      loupeEl.hidden = false;
      const lensSize = 136;
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      // Camera-compensated image-normalized sampling so 2.5x loupe is exact even when zoomed
      const imgNx = clamp((lx - rect.width * 0.5) / (camZoom * rect.width) + camCx, 0, 1);
      const imgNy = clamp((ly - rect.height * 0.5) / (camZoom * rect.height) + camCy, 0, 1);
      const mag = 2.5 * Math.max(camZoom, 1);
      loupeEl.style.left = `${lx - lensSize / 2}px`;
      loupeEl.style.top = `${ly - lensSize / 2}px`;
      loupeEl.style.backgroundImage = `url("${imgEl.currentSrc || imgEl.src}")`;
      loupeEl.style.backgroundSize = `${rect.width * mag}px ${rect.height * mag}px`;
      loupeEl.style.backgroundPosition = `${-(imgNx * rect.width * mag - lensSize / 2)}px ${-(imgNy * rect.height * mag - lensSize / 2)}px`;
    }
  }

  function onPointerUp() {
    draggingHandle = false;
  }

  vp?.addEventListener("click", (e) => {
    if (!rulerOn || hideLabels) return;
    const rect = vp.getBoundingClientRect();
    const nx = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    const ny = clamp((e.clientY - rect.top) / rect.height, 0, 1);
    if (rulerPts.length >= 2) rulerPts = [];
    rulerPts.push({ x: nx, y: ny });
  });

  applyScenario(0, true);
  rafId = window.requestAnimationFrame(tick);

  activeCleanups.set(topic.id, () => {
    stopLoop();
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
  });
}

if (typeof window !== "undefined") {
  window.VisualSimEngine = { mountMediaStudio, cleanupAllStudios };
}
