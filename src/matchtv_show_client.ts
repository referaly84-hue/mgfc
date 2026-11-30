/* Ежедневная ночная телепрограмма «Матч ТВ»: афиша в 00:01 МСК, запуск в 00:05 МСК (10–15 минут, 115–150 реплик, разбор моментов, сегодняшний тур и прогнозы счёта) */

declare global {
  interface Window {
    __RPL_MATCHTV__?: {
      renderMatchTvPage: (app: HTMLElement) => Promise<void>;
    };
  }
}

function ensureMatchTvStyles() {
  if (typeof document === "undefined") return;
  let st = document.getElementById("rpl_matchtv_styles") as HTMLStyleElement | null;
  if (!st) {
    st = document.createElement("style");
    st.id = "rpl_matchtv_styles";
    document.head.appendChild(st);
  }
  st.textContent = `
    .mtv-hero {
      color: #f8fafc;
      border-radius: 16px;
      padding: 20px 22px;
      margin-bottom: 16px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: 0 14px 32px rgba(9, 14, 26, 0.24);
      position: relative;
      overflow: hidden;
    }
    .mtv-badge-live {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      background: #dc2626;
      color: #fff;
      font: 700 11.5px Unbounded, sans-serif;
      padding: 5px 11px;
      border-radius: 6px;
      letter-spacing: 0.04em;
    }
    .mtv-badge-poster {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      color: #fff;
      font: 700 11.5px Unbounded, sans-serif;
      padding: 5px 11px;
      border-radius: 6px;
      letter-spacing: 0.04em;
    }
    .mtv-badge-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #fff;
      animation: mtvPulse 1.2s infinite;
    }
    @keyframes mtvPulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.35; transform: scale(0.8); }
    }
    .mtv-badge-arch {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: rgba(15, 23, 42, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #e2e8f0;
      font-size: 12px;
      font-weight: 700;
      padding: 5px 10px;
      border-radius: 6px;
    }
    .mtv-tagline {
      font: 700 11px Unbounded, sans-serif;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-top: 10px;
    }
    .mtv-title {
      font: 800 clamp(20px, 2.3vw, 25px)/1.22 Unbounded, sans-serif;
      margin: 6px 0 4px;
      color: #ffffff;
    }
    .mtv-dedication {
      font-size: 15px;
      font-weight: 700;
      color: #fef08a;
      margin-bottom: 3px;
    }
    .mtv-sub {
      font-size: 13.5px;
      color: #cbd5e1;
      line-height: 1.48;
    }
    .mtv-poster-wrap {
      margin-top: 14px;
      display: grid;
      grid-template-columns: minmax(0, 360px) minmax(0, 1fr);
      gap: 14px;
      align-items: center;
      background: rgba(9, 14, 26, 0.56);
      border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 12px;
      padding: 12px;
    }
    @media (max-width: 820px) {
      .mtv-poster-wrap {
        grid-template-columns: 1fr;
      }
    }
    .mtv-poster-img {
      width: 100%;
      aspect-ratio: 16 / 9;
      object-fit: cover;
      border-radius: 9px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      display: block;
      background: #0f172a;
    }
    .mtv-prog-track {
      width: 100%;
      height: 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.14);
      overflow: hidden;
      margin-top: 14px;
    }
    .mtv-prog-fill {
      height: 100%;
      transition: width 0.4s ease;
    }
    .mtv-cast-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(155px, 1fr));
      gap: 10px;
      margin-bottom: 16px;
    }
    .mtv-expert-card {
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 10px;
      padding: 10px 12px;
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      transition: all 0.15s;
    }
    .mtv-expert-card:hover {
      border-color: var(--green);
      transform: translateY(-1px);
    }
    .mtv-expert-card.speaking {
      border-color: #dc2626;
      background: #fff5f5;
      box-shadow: 0 0 0 2px rgba(220, 38, 38, 0.18);
    }
    .mtv-expert-card.filtered {
      border-color: #1d4ed8;
      background: #eff6ff;
      box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.18);
    }
    .mtv-ava {
      width: 36px;
      height: 36px;
      border-radius: 8px;
      color: #fff;
      font: 700 12px Unbounded, sans-serif;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .mtv-spotlight {
      background: linear-gradient(135deg, #101827 0%, #1c2436 100%);
      color: #f8fafc;
      border-radius: 12px;
      padding: 16px 18px;
      margin-bottom: 14px;
      border-left: 5px solid #dc2626;
    }
    .mtv-preshow-box {
      background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
      color: #f8fafc;
      border: 1px solid #334155;
      border-radius: 12px;
      padding: 18px;
      margin-bottom: 14px;
    }
    .mtv-feed {
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-height: 820px;
      overflow-y: auto;
      padding-right: 4px;
    }
    .mtv-line {
      background: var(--panel);
      border: 1px solid var(--line);
      border-left-width: 4px;
      border-radius: 10px;
      padding: 11px 14px;
      transition: background 0.15s;
    }
    .mtv-line.active-line {
      background: #fffbeb;
      border-color: #f59e0b;
    }
    .mtv-pred-card {
      background: var(--soft);
      border: 1px solid var(--line);
      border-radius: 10px;
      padding: 11px 13px;
      margin-bottom: 9px;
    }
    .mtv-moment-card {
      background: var(--soft);
      border: 1px solid var(--line);
      border-radius: 10px;
      padding: 10px 12px;
      margin-bottom: 9px;
    }
    .mtv-score-pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font: 800 13px/1 Unbounded, sans-serif;
      padding: 5px 10px;
      border-radius: 7px;
      background: #0d2f21;
      color: #fde047;
      letter-spacing: 0.04em;
    }
    .mtv-act-tabs {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      margin-bottom: 12px;
    }
    .mtv-act-btn {
      font-size: 12px;
      font-weight: 600;
      padding: 5px 10px;
      border-radius: 6px;
      border: 1px solid var(--line);
      background: var(--soft);
      color: var(--ink);
      cursor: pointer;
    }
    .mtv-act-btn.on {
      background: var(--deep);
      color: #fff;
      border-color: var(--deep);
    }
  `;
}

function fmtSec(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

function fmtDurationRu(totalSec: number): string {
  const s = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m} мин ${String(rem).padStart(2, "0")} сек`;
}

function fmtCountdownRu(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (h > 0) return `${h} ч ${m} мин`;
  return `${m} мин ${String(rem).padStart(2, "0")} сек`;
}

async function renderMatchTvPage(appEl: HTMLElement) {
  const APP = (window as any).__RPL_APP__;
  if (!APP) return;
  const { api, e, toast, S } = APP;
  ensureMatchTvStyles();

  let activeTimer: ReturnType<typeof setInterval> | null = null;
  const stopTimer = () => {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
  };
  (S as any).matchCleanup = stopTimer;

  let data = await api("/tv/current").catch((err: any) => ({ ok: 0, error: err?.message || "Ошибка загрузки" }));
  if (!appEl.isConnected) return;

  let currentEp: any = data?.episode || null;
  let serverOffsetMs = data?.serverNow ? data.serverNow - Date.now() : 0;
  let viewMode: "live" | "full" | "replay" = "live";
  let replaySpeed = 1;
  let replayStartedClientMs = Date.now();
  let actFilter: number | "all" = "all";
  let speakerFilter = "";

  const isAdmin = S.me?.role === "admin";

  const computePlaybackState = () => {
    if (!currentEp) {
      return {
        isPosterWaiting: false,
        isAirLive: false,
        elapsedSec: 0,
        visibleLines: [] as any[],
        currentLine: null as any,
        progressPct: 0,
      };
    }
    const dur = Math.max(1, Number(currentEp.durationSec || 720));
    const lines: any[] = Array.isArray(currentEp.lines) ? currentEp.lines : [];
    const nowServerMs = Date.now() + serverOffsetMs;
    const airStart = Number(currentEp.airStartedAt || 0);
    const isPosterWaiting = airStart === 0;
    const liveElapsed = airStart > 0 ? Math.max(0, Math.floor((nowServerMs - airStart) / 1000)) : 0;
    const isAirLive = airStart > 0 && liveElapsed < dur;

    let effectiveElapsed = dur;
    if (viewMode === "full") {
      effectiveElapsed = dur;
    } else if (viewMode === "replay") {
      effectiveElapsed = Math.min(dur, Math.floor(((Date.now() - replayStartedClientMs) / 1000) * replaySpeed));
    } else if (isPosterWaiting) {
      effectiveElapsed = 0;
    } else {
      effectiveElapsed = isAirLive ? liveElapsed : dur;
    }

    const visibleLines =
      viewMode === "full" || (!isAirLive && !isPosterWaiting && viewMode === "live")
        ? lines
        : isPosterWaiting && viewMode === "live"
          ? []
          : lines.filter((l) => Number(l.startSec || 0) <= effectiveElapsed);

    const currentLine =
      (isAirLive || viewMode === "replay") && visibleLines.length
        ? visibleLines[visibleLines.length - 1]
        : !isPosterWaiting && lines.length
          ? lines[lines.length - 1]
          : null;

    const progressPct = Math.max(0, Math.min(100, Math.round((effectiveElapsed / dur) * 100)));

    return { isPosterWaiting, isAirLive, elapsedSec: effectiveElapsed, visibleLines, currentLine, progressPct };
  };

  const renderAll = () => {
    if (!appEl.isConnected) {
      stopTimer();
      return;
    }

    const pb = computePlaybackState();
    const archiveMeta: any[] = Array.isArray(data?.archiveMeta) ? data.archiveMeta : [];
    const leaderboard: any[] = Array.isArray(data?.expertLeaderboard) ? data.expertLeaderboard : [];
    const nextPosterSec = Number(data?.nextPosterInSec ?? 0);
    const nextShowSec = Number(data?.nextShowInSec ?? 0);

    if (!currentEp) {
      appEl.innerHTML = `
        <div class="mtv-hero" style="background:linear-gradient(135deg,#090e1a 0%,#121c30 58%,#2a0d16 100%)">
          <div class="row" style="gap:8px;flex-wrap:wrap">
            <span class="mtv-badge-arch">🖼️ АФИША В 00:01 МСК</span>
            <span class="mtv-badge-arch">📺 ЗАПУСК ЭФИРА В 00:05 МСК</span>
          </div>
          <h1 class="mtv-title">Ночная телепрограмма «Ночной разбор» на Матч ТВ</h1>
          <div class="mtv-sub">
            Каждый день в <b>00:01 МСК</b> публикуется уникальная тематическая афиша и превью выпуска (на сайте и в Telegram «Матч ТВ»),
            а ровно в <b>00:05 МСК</b> стартует <b>10–15 минутный эфир (115–150 реплик в 7 блоках)</b>:
            разбор сыгранного дня, покадровый разбор моментов, таблицы, трансферы, разбор сегодняшнего тура и прогнозы счёта без коэффициентов.
          </div>
          <div class="row" style="margin-top:14px;gap:10px;flex-wrap:wrap">
            <span class="tag" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.22)">⏳ До афиши (00:01 МСК): ${fmtCountdownRu(nextPosterSec)}</span>
            <span class="tag" style="background:rgba(255,255,255,0.12);color:#fde047;border-color:rgba(255,255,255,0.22)">🎬 До эфира (00:05 МСК): ${fmtCountdownRu(nextShowSec)}</span>
            ${isAdmin ? `
              <button class="btn sm alt" id="mtv_gen_poster">🖼️ Выпустить афишу 00:01</button>
              <button class="btn sm" id="mtv_gen_now" style="background:#dc2626">🎬 Сгенерировать и запустить эфир</button>
            ` : ""}
          </div>
        </div>
        <div class="panel">
          <h3>Состав экспертов ночной студии «Матч ТВ»</h3>
          <div class="mtv-cast-grid">
            ${(data?.expertsCatalog || []).map((ex: any) => `
              <div class="mtv-expert-card">
                <span class="mtv-ava" style="background:${e(ex.accent)}">${e(ex.initials)}</span>
                <div>
                  <div style="font-weight:700;font-size:13.5px">${e(ex.name)}</div>
                  <div class="small muted">${e(ex.badge)} · ${e(ex.specialty)}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>`;
      bindEvents();
      return;
    }

    const th = currentEp.theme || {
      bgStart: "#090e1a",
      bgMid: "#121c30",
      bgEnd: "#2a0d16",
      accentPrimary: "#dc2626",
      accentSecondary: "#f59e0b",
      badgeBg: "#dc2626",
      tagline: "НОЧНОЙ РАЗБОР · МАТЧ ТВ",
      dedicationTitle: currentEp.subtitle || "Главные футбольные темы дня",
      dedicationSubtitle: "Разбор моментов, следующего тура и сценариев матчей",
    };

    const filteredLines = pb.visibleLines.filter((ln) => {
      if (actFilter !== "all" && ln.actIndex !== actFilter) return false;
      if (speakerFilter && ln.speakerId !== speakerFilter) return false;
      return true;
    });

    const isStreamingNow = pb.isAirLive || (viewMode === "replay" && pb.elapsedSec < Number(currentEp.durationSec || 720));
    const displayLines = isStreamingNow ? [...filteredLines].reverse() : filteredLines;
    const predMap = new Map<string, any>((currentEp.predictions || []).map((p: any) => [p.id, p]));

    appEl.innerHTML = `
      <div class="mtv-hero" style="background:linear-gradient(135deg,${e(th.bgStart)} 0%,${e(th.bgMid)} 56%,${e(th.bgEnd)} 100%)">
        <div class="row sp" style="gap:10px;flex-wrap:wrap">
          <div class="row" style="gap:8px;flex-wrap:wrap">
            ${pb.isAirLive
              ? `<span class="mtv-badge-live"><span class="mtv-badge-dot"></span>В ЭФИРЕ МАТЧ ТВ · 00:05 МСК</span>`
              : pb.isPosterWaiting
                ? `<span class="mtv-badge-poster" style="background:${e(th.badgeBg || "#d97706")}"><span class="mtv-badge-dot"></span>АФИША 00:01 МСК · СТАРТ В 00:05</span>`
                : viewMode === "replay" && isStreamingNow
                  ? `<span class="mtv-badge-live" style="background:#d97706"><span class="mtv-badge-dot"></span>ПОВТОР ЭФИРА · ${replaySpeed}x</span>`
                  : `<span class="mtv-badge-arch">📼 ЗАПИСЬ ВЫПУСКА №${currentEp.episodeNumber}</span>`}
            <span class="tag" style="background:rgba(255,255,255,0.1);color:#e2e8f0;border-color:rgba(255,255,255,0.2)">📅 ${e(currentEp.dateLabelRu)}</span>
            <span class="tag" style="background:rgba(255,255,255,0.1);color:#fde047;border-color:rgba(255,255,255,0.2)">💬 ${currentEp.replicaCount} реплик · ${fmtDurationRu(currentEp.durationSec)}</span>
          </div>
          <span class="small" style="color:#cbd5e1">Афиша: <b>00:01 МСК</b> (${fmtCountdownRu(nextPosterSec)}) · Эфир: <b>00:05 МСК</b> (${fmtCountdownRu(nextShowSec)})</span>
        </div>

        <div class="mtv-tagline" style="color:${e(th.accentSecondary || "#fbbf24")}">${e(th.tagline || "")}</div>
        <h1 class="mtv-title">${e(currentEp.title)}</h1>
        <div class="mtv-dedication">${e(th.dedicationTitle || "")}</div>
        <div class="mtv-sub">${e(th.dedicationSubtitle || currentEp.subtitle || "")}</div>

        <div class="mtv-poster-wrap">
          <img
            class="mtv-poster-img"
            src="/api/tv/poster/${encodeURIComponent(currentEp.id)}.png"
            alt="Афиша выпуска №${currentEp.episodeNumber}"
            onerror="this.style.display='none'"
          />
          <div>
            <div style="font:700 12px Unbounded,sans-serif;color:${e(th.accentSecondary || "#fde047")};margin-bottom:5px">🖼️ ${e(currentEp.posterHeadline || "АФИША И ПРЕВЬЮ ВЫПУСКА")}</div>
            <div class="mtv-sub" style="color:#e2e8f0;margin-bottom:10px">${e(currentEp.posterPreviewText || th.dedicationSubtitle || "")}</div>
            <div class="row" style="gap:6px;flex-wrap:wrap">
              ${(currentEp.highlights || []).slice(0, 3).map((hl: string) => `
                <span class="tag" style="background:rgba(255,255,255,0.08);color:#f1f5f9;border-color:rgba(255,255,255,0.18);font-size:11.5px">${e(hl)}</span>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="mtv-prog-track"><div class="mtv-prog-fill" style="width:${pb.progressPct}%;background:linear-gradient(90deg,${e(th.accentPrimary || "#dc2626")} 0%,${e(th.accentSecondary || "#f59e0b")} 100%)"></div></div>
        <div class="row sp" style="margin-top:8px;font-size:12.5px;color:#cbd5e1;flex-wrap:wrap;gap:8px">
          <span>⏱ Прогресс эфира: <b>${fmtSec(pb.elapsedSec)}</b> / <b>${fmtSec(currentEp.durationSec)}</b> (${pb.visibleLines.length} из ${currentEp.replicaCount} реплик)</span>
          <div class="row" style="gap:6px;flex-wrap:wrap">
            ${!pb.isAirLive ? `
              <button class="btn sm ${viewMode === "replay" ? "" : "alt"}" id="mtv_btn_replay">${pb.isPosterWaiting ? "▶️ Предпросмотр эфира" : "▶️ Смотреть как прямой эфир"}</button>
              ${viewMode === "replay" ? `<button class="btn sm alt" id="mtv_btn_speed">⚡ Скорость: ${replaySpeed}x</button>` : ""}
            ` : ""}
            <button class="btn sm ${viewMode === "full" ? "" : "alt"}" id="mtv_btn_full">${viewMode === "full" ? "✓ Вся стенограмма" : "📜 Показать все реплики сразу"}</button>
          </div>
        </div>

        ${isAdmin ? `
        <div class="row" style="margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.14);gap:8px;flex-wrap:wrap">
          <button class="btn sm alt" id="mtv_gen_poster">🖼️ Выпустить афишу 00:01</button>
          <button class="btn sm" id="mtv_gen_now" style="background:#dc2626">🎬 Сгенерировать и запустить программу (00:05)</button>
          <button class="btn sm alt" id="mtv_replay_live_srv">📡 ${pb.isPosterWaiting ? "Запустить этот выпуск с 00:00" : "Перезапустить прямой эфир с 00:00"}</button>
          <label style="display:inline-flex;align-items:center;gap:6px;margin:0;color:#e2e8f0;font-weight:500;font-size:12.5px;width:auto">
            <input type="checkbox" id="mtv_pub_tg" style="width:auto" checked> Дублировать в Telegram «Матч ТВ»
          </label>
        </div>` : ""}
      </div>

      <div class="mtv-cast-grid">
        ${(currentEp.cast || []).map((ex: any) => {
          const isSpeaking = pb.currentLine?.speakerId === ex.id && isStreamingNow;
          const isFiltered = speakerFilter === ex.id;
          return `
            <div class="mtv-expert-card ${isSpeaking ? "speaking" : ""} ${isFiltered ? "filtered" : ""}" data-speaker="${e(ex.id)}" title="${e(ex.specialty)}">
              <span class="mtv-ava" style="background:${e(ex.accent)}">${e(ex.initials)}</span>
              <div style="min-width:0">
                <div style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${e(ex.name)}</div>
                <div class="small muted" style="font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${e(ex.badge)}</div>
              </div>
            </div>
          `;
        }).join("")}
      </div>

      <div class="grid g2" style="grid-template-columns:minmax(0, 1.55fr) minmax(0, 1fr);align-items:start">
        <div>
          ${pb.isPosterWaiting && viewMode === "live" ? `
            <div class="mtv-preshow-box">
              <div class="row sp" style="gap:8px;flex-wrap:wrap;margin-bottom:8px">
                <span class="tag" style="background:${e(th.badgeBg || "#d97706")};color:#fff;border-color:transparent">🎬 АФИША ОПУБЛИКОВАНА В 00:01 МСК</span>
                <span class="small" style="color:#fde047">⏰ Запуск эфира ровно в 00:05 МСК</span>
              </div>
              <div style="font:700 16px Unbounded,sans-serif;margin-bottom:6px">${e(th.dedicationTitle || "")}</div>
              <div class="small" style="color:#cbd5e1;line-height:1.5;margin-bottom:10px">
                Выпуск №${currentEp.episodeNumber} уже подготовлен (${currentEp.replicaCount} реплик, ${fmtDurationRu(currentEp.durationSec)} в 7 блоках).
                В 00:05 программа стартует автоматически на сайте и в Telegram «Матч ТВ». Пока вы можете изучить превью, ключевые моменты дня и прогнозы счёта на афише — или нажать кнопку просмотра выше.
              </div>
            </div>
          ` : ""}

          ${pb.currentLine && isStreamingNow ? `
            <div class="mtv-spotlight">
              <div class="row sp" style="margin-bottom:6px;gap:6px;flex-wrap:wrap">
                <span class="tag" style="background:#dc2626;color:#fff;border-color:#dc2626">🎙 В СТУДИИ СЕЙЧАС · #${pb.currentLine.index + 1}</span>
                <span class="small" style="color:#93c5fd">${e(pb.currentLine.actTitle)} · ${fmtSec(pb.currentLine.startSec)}</span>
              </div>
              <div style="font-weight:700;font-size:15px;margin-bottom:6px;color:#fde047">${e(pb.currentLine.speakerName)} <span style="font-weight:500;font-size:12px;color:#cbd5e1">(${e(pb.currentLine.speakerBadge)})</span></div>
              <div style="font-size:15px;line-height:1.5">«${e(pb.currentLine.text)}»</div>
            </div>
          ` : ""}

          <div class="panel">
            <div class="row sp" style="margin-bottom:10px;gap:8px;flex-wrap:wrap">
              <h3 style="margin:0">Стенограмма эфира (${displayLines.length} из ${currentEp.replicaCount} реплик)</h3>
              ${speakerFilter ? `<button class="btn sm alt" id="mtv_clear_sp">Сбросить фильтр спикера ✕</button>` : ""}
            </div>

            <div class="mtv-act-tabs">
              <button class="mtv-act-btn ${actFilter === "all" ? "on" : ""}" data-act="all">Все ${(currentEp.acts || []).length || 7} блоков (${currentEp.replicaCount})</button>
              ${(currentEp.acts || []).map((a: any) => `
                <button class="mtv-act-btn ${actFilter === a.actIndex ? "on" : ""}" data-act="${a.actIndex}" title="${e(a.subtitle)}">
                  ${a.actIndex + 1}. ${e(String(a.title || "").split(":")[0].slice(0, 24))} (${a.replicaCount})
                </button>
              `).join("")}
            </div>

            <div class="mtv-feed">
              ${displayLines.map((ln: any) => {
                const isCur = pb.currentLine?.id === ln.id && isStreamingNow;
                const predObj = ln.predictionId ? predMap.get(ln.predictionId) : null;
                return `
                  <div class="mtv-line ${isCur ? "active-line" : ""}" style="border-left-color:${e(ln.accent)}">
                    <div class="row sp" style="margin-bottom:4px;gap:6px;flex-wrap:wrap">
                      <div class="row" style="gap:6px">
                        <strong style="font-size:13.5px;color:var(--deep)">${e(ln.speakerName)}</strong>
                        <span class="tag" style="font-size:11px">${e(ln.speakerBadge)}</span>
                        <span class="tag" style="font-size:11px;background:#f8fafc">${e(ln.topicTag)}</span>
                      </div>
                      <span class="small muted" style="font-variant-numeric:tabular-nums">#${ln.index + 1} · ${fmtSec(ln.startSec)} (${ln.durationSec}с)</span>
                    </div>
                    <div style="font-size:14px;line-height:1.48">${e(ln.text)}</div>
                    ${predObj ? `
                      <div style="margin-top:7px;padding:7px 10px;border-radius:7px;background:#ecfdf5;border:1px solid #a7f3d0;font-size:12.5px">
                        🔮 <b>Сценарий и прогноз счёта:</b> ${e(predObj.homeName)} — ${e(predObj.awayName)} → <b>${e(predObj.predictedScore)}</b> · <i>${e(predObj.scenarioTitle)}</i>
                      </div>
                    ` : ""}
                  </div>
                `;
              }).join("")}
              ${!displayLines.length ? `<div class="empty">${pb.isPosterWaiting && viewMode === "live" ? "Эфир начнётся в 00:05 МСК. Нажмите «Показать все реплики сразу» или «Предпросмотр эфира» выше, чтобы посмотреть выпуск прямо сейчас." : "Реплики ещё впереди по ходу эфира или не подходят под фильтр."}</div>` : ""}
            </div>
          </div>
        </div>

        <div>
          <div class="panel">
            <h3>🔮 Сценарии и прогнозы счёта на сегодня</h3>
            ${(currentEp.predictions || []).length ? currentEp.predictions.map((p: any) => {
              const badgeHtml =
                p.status === "exact"
                  ? `<span class="tag" style="background:#dcfce7;color:#166534;border-color:#86efac">🎯 Точный счёт +3 (${e(p.resultScore || "")})</span>`
                  : p.status === "outcome"
                    ? `<span class="tag" style="background:#dbeafe;color:#1e40af;border-color:#93c5fd">✅ Угадан исход +1 (${e(p.resultScore || "")})</span>`
                    : p.status === "missed"
                      ? `<span class="tag" style="background:#fee2e2;color:#991b1b;border-color:#fca5a5">✕ Мимо (${e(p.resultScore || "")})</span>`
                      : p.status === "void"
                        ? `<span class="tag">Отменён</span>`
                        : `<span class="tag" style="background:#fef3c7;color:#92400e;border-color:#fde68a">⏳ Ждём матч</span>`;
              return `
                <div class="mtv-pred-card">
                  <div class="row sp" style="margin-bottom:4px;gap:6px">
                    <span style="font-weight:700;color:${e(p.expertAccent || "#1b5c3f")}">${e(p.expertName)}</span>
                    ${badgeHtml}
                  </div>
                  <div class="row sp" style="gap:8px;align-items:center">
                    <div style="min-width:0">
                      <div style="font-weight:600;font-size:13.5px">
                        <a href="#/match/${e(p.fixtureId)}">${e(p.homeName)} — ${e(p.awayName)}</a>
                      </div>
                      <div class="small muted">${e(p.compLabel)} · ${e(p.matchDate)} ${e(p.matchTime)}</div>
                    </div>
                    <span class="mtv-score-pill">${e(p.predictedScore)}</span>
                  </div>
                  <div style="font-weight:600;font-size:12.5px;margin-top:6px;color:var(--deep)">${e(p.scenarioTitle)}</div>
                  <div class="small muted" style="margin-top:2px;line-height:1.42">${e(p.scenarioText)}</div>
                </div>
              `;
            }).join("") : `<div class="empty">На ближайший игровой день сценариев пока нет.</div>`}
          </div>

          ${(currentEp.playedMomentsPreview || []).length ? `
          <div class="panel">
            <h3>⚡ Разбор моментов сыгранного дня</h3>
            ${currentEp.playedMomentsPreview.map((m: any) => `
              <div class="mtv-moment-card">
                <div class="row sp" style="margin-bottom:4px;gap:6px">
                  <a href="#/match/${e(m.fixtureId)}" style="font-weight:700;font-size:13.5px">${e(m.pair)}</a>
                  <span class="tag" style="font-weight:800">${e(m.score)}</span>
                </div>
                ${(m.keyMoments || []).map((km: string) => `<div class="small muted" style="margin-top:3px">• ${e(km)}</div>`).join("")}
              </div>
            `).join("")}
          </div>` : ""}

          ${(currentEp.todayMatchesPreview || []).length ? `
          <div class="panel">
            <h3>📅 Разбор следующего тура (сегодня)</h3>
            ${currentEp.todayMatchesPreview.map((m: any) => `
              <div class="row sp" style="padding:7px 0;border-bottom:1px solid var(--line);gap:8px">
                <div>
                  <div style="font-weight:600;font-size:13px"><a href="#/match/${e(m.id)}">${e(m.pair)}</a></div>
                  <div class="small muted">${e(m.compLabel)} · ${e(m.round)}</div>
                </div>
                <span class="tag" style="font-size:11.5px">${e(m.time)}</span>
              </div>
            `).join("")}
          </div>` : ""}

          ${(currentEp.settledPrevSummary || []).length ? `
          <div class="panel">
            <h3>✅ Проверка прошлых прогнозов в эфире</h3>
            ${currentEp.settledPrevSummary.map((s: any) => `
              <div class="row sp" style="padding:7px 0;border-bottom:1px solid var(--line);font-size:13px;gap:6px">
                <div>
                  <b>${e(s.expertName)}</b> · ${e(s.matchTitle)}<br>
                  <span class="small muted">Прогноз: <b>${e(s.predictedScore)}</b> · Счёт: <b>${e(s.resultScore)}</b></span>
                </div>
                <span style="font-weight:700;color:${s.status === "exact" ? "#15803d" : s.status === "outcome" ? "#1d4ed8" : "#b91c1c"}">
                  ${s.status === "exact" ? "🎯 +3" : s.status === "outcome" ? "✅ +1" : "✕ 0"}
                </span>
              </div>
            `).join("")}
          </div>` : ""}

          <div class="panel">
            <h3>🏆 Рейтинг точности экспертов</h3>
            <div class="wrap">
              <table>
                <thead><tr><th>Эксперт</th><th>Прогнозов</th><th>Точно/Исх</th><th>%</th><th>Очки</th></tr></thead>
                <tbody>
                  ${leaderboard.filter((x) => x.totalPredictions > 0 || x.expertId === "genich" || x.expertId === "arshavin").slice(0, 8).map((row: any) => `
                    <tr>
                      <td><b>${e(row.expertName)}</b></td>
                      <td>${row.totalPredictions}</td>
                      <td>${row.exactHits}/${row.outcomeHits}</td>
                      <td>${row.accuracyPct}%</td>
                      <td style="font-weight:700;color:var(--green)">${row.points}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>

          <div class="panel">
            <h3>📚 Архив выпусков (00:01 → 00:05 МСК)</h3>
            ${archiveMeta.map((ep: any) => `
              <div class="row sp" style="padding:7px 0;border-bottom:1px solid var(--line);gap:8px">
                <div style="min-width:0">
                  <div style="font-weight:600;font-size:13px">№${ep.episodeNumber} · ${e(ep.dateLabelRu)}</div>
                  <div class="small muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${e(ep.dedicationTitle || "")}</div>
                  <div class="small muted">${ep.replicaCount} реплик · ${fmtDurationRu(ep.durationSec)} · прогнозов: ${ep.predictionsCount || 0}</div>
                </div>
                <button class="btn sm ${ep.id === currentEp.id ? "" : "alt"}" data-load-ep="${e(ep.id)}">${ep.id === currentEp.id ? "Открыт" : "Открыть"}</button>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    bindEvents();
  };

  const bindEvents = () => {
    const genPosterBtn = document.getElementById("mtv_gen_poster") as HTMLButtonElement | null;
    if (genPosterBtn) {
      genPosterBtn.onclick = async () => {
        const pubTg = Boolean((document.getElementById("mtv_pub_tg") as HTMLInputElement | null)?.checked);
        genPosterBtn.disabled = true;
        genPosterBtn.textContent = "⏳ Создаём афишу 00:01…";
        try {
          const res = await api("/admin/tv/generate", {
            mode: "poster_only",
            useAi: true,
            airLive: false,
            publishTelegram: pubTg,
          });
          toast(res?.message || "Уникальная афиша выпуска 00:01 создана!");
          data = await api("/tv/current");
          currentEp = data?.episode || res?.episode;
          serverOffsetMs = data?.serverNow ? data.serverNow - Date.now() : 0;
          viewMode = "live";
          actFilter = "all";
          speakerFilter = "";
          renderAll();
        } catch (err: any) {
          toast(err?.message || "Не удалось выпустить афишу", true);
          genPosterBtn.disabled = false;
          genPosterBtn.textContent = "🖼️ Выпустить афишу 00:01";
        }
      };
    }

    const genBtn = document.getElementById("mtv_gen_now") as HTMLButtonElement | null;
    if (genBtn) {
      genBtn.onclick = async () => {
        const pubTg = Boolean((document.getElementById("mtv_pub_tg") as HTMLInputElement | null)?.checked);
        genBtn.disabled = true;
        genBtn.textContent = "⏳ Формируем выпуск (115–150 реплик)…";
        try {
          const res = await api("/admin/tv/generate", {
            mode: "launch",
            useAi: true,
            airLive: true,
            publishTelegram: pubTg,
          });
          toast(res?.message || "Выпуск Матч ТВ запущен в прямой эфир!");
          data = await api("/tv/current");
          currentEp = data?.episode || res?.episode;
          serverOffsetMs = data?.serverNow ? data.serverNow - Date.now() : 0;
          viewMode = "live";
          actFilter = "all";
          speakerFilter = "";
          renderAll();
        } catch (err: any) {
          toast(err?.message || "Не удалось сгенерировать выпуск", true);
          genBtn.disabled = false;
          genBtn.textContent = "🎬 Сгенерировать и запустить программу (00:05)";
        }
      };
    }

    const replaySrvBtn = document.getElementById("mtv_replay_live_srv") as HTMLButtonElement | null;
    if (replaySrvBtn && currentEp) {
      replaySrvBtn.onclick = async () => {
        const pubTg = Boolean((document.getElementById("mtv_pub_tg") as HTMLInputElement | null)?.checked);
        try {
          const res = await api("/admin/tv/replay-live", { episodeId: currentEp.id, publishTelegram: pubTg });
          toast(res?.message || "Прямой эфир запущен с 00:00!");
          data = await api("/tv/current");
          currentEp = data?.episode || currentEp;
          serverOffsetMs = data?.serverNow ? data.serverNow - Date.now() : 0;
          viewMode = "live";
          renderAll();
        } catch (err: any) {
          toast(err?.message || "Ошибка запуска эфира", true);
        }
      };
    }

    const btnReplay = document.getElementById("mtv_btn_replay");
    if (btnReplay) {
      btnReplay.onclick = () => {
        if (viewMode === "replay") {
          viewMode = "full";
        } else {
          viewMode = "replay";
          replaySpeed = 1;
          replayStartedClientMs = Date.now();
        }
        renderAll();
      };
    }

    const btnSpeed = document.getElementById("mtv_btn_speed");
    if (btnSpeed) {
      btnSpeed.onclick = () => {
        const prevElapsed = Math.floor(((Date.now() - replayStartedClientMs) / 1000) * replaySpeed);
        replaySpeed = replaySpeed === 1 ? 4 : replaySpeed === 4 ? 12 : 1;
        replayStartedClientMs = Date.now() - Math.floor((prevElapsed / replaySpeed) * 1000);
        renderAll();
      };
    }

    const btnFull = document.getElementById("mtv_btn_full");
    if (btnFull) {
      btnFull.onclick = () => {
        viewMode = viewMode === "full" ? "live" : "full";
        renderAll();
      };
    }

    const clearSp = document.getElementById("mtv_clear_sp");
    if (clearSp) {
      clearSp.onclick = () => {
        speakerFilter = "";
        renderAll();
      };
    }

    appEl.querySelectorAll<HTMLElement>("[data-speaker]").forEach((el) => {
      el.onclick = () => {
        const sid = el.dataset.speaker || "";
        speakerFilter = speakerFilter === sid ? "" : sid;
        renderAll();
      };
    });

    appEl.querySelectorAll<HTMLElement>("[data-act]").forEach((el) => {
      el.onclick = () => {
        const raw = el.dataset.act || "all";
        actFilter = raw === "all" ? "all" : Number(raw);
        renderAll();
      };
    });

    appEl.querySelectorAll<HTMLButtonElement>("[data-load-ep]").forEach((el) => {
      el.onclick = async () => {
        const id = el.dataset.loadEp;
        if (!id) return;
        try {
          const r = await api(`/tv/episodes/${encodeURIComponent(id)}`);
          if (r?.episode) {
            currentEp = r.episode;
            viewMode = Number(currentEp.airStartedAt || 0) === 0 ? "live" : "full";
            actFilter = "all";
            speakerFilter = "";
            renderAll();
          }
        } catch (err: any) {
          toast(err?.message || "Не удалось загрузить выпуск", true);
        }
      };
    });
  };

  renderAll();
  activeTimer = setInterval(() => {
    const pb = computePlaybackState();
    if (pb.isAirLive || viewMode === "replay") {
      renderAll();
    }
  }, 1500);
}

window.__RPL_MATCHTV__ = { renderMatchTvPage };
export { renderMatchTvPage };
