/* Ежедневная ночная телепрограмма «Матч ТВ» в 00:01 МСК (10–15 минут, ~100 реплик, эксперты и ставки) */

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
      background: linear-gradient(135deg, #090e1a 0%, #121c30 58%, #2a0d16 100%);
      color: #f8fafc;
      border-radius: 14px;
      padding: 20px 22px;
      margin-bottom: 16px;
      border: 1px solid #26344d;
      box-shadow: 0 10px 28px rgba(9, 14, 26, 0.22);
    }
    .mtv-badge-live {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      background: #dc2626;
      color: #fff;
      font: 700 11.5px Unbounded, sans-serif;
      padding: 4px 10px;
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
      background: #1e293b;
      border: 1px solid #334155;
      color: #e2e8f0;
      font-size: 12px;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 6px;
    }
    .mtv-title {
      font: 800 22px Unbounded, sans-serif;
      margin: 10px 0 4px;
      color: #ffffff;
      line-height: 1.25;
    }
    .mtv-sub {
      font-size: 13.5px;
      color: #cbd5e1;
      line-height: 1.45;
    }
    .mtv-prog-track {
      width: 100%;
      height: 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.12);
      overflow: hidden;
      margin-top: 12px;
    }
    .mtv-prog-fill {
      height: 100%;
      background: linear-gradient(90deg, #dc2626 0%, #f59e0b 100%);
      transition: width 0.4s ease;
    }
    .mtv-cast-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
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
    .mtv-feed {
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-height: 760px;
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
    .mtv-bet-card {
      background: var(--soft);
      border: 1px solid var(--line);
      border-radius: 10px;
      padding: 11px 13px;
      margin-bottom: 9px;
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

async function renderMatchTvPage(appEl: HTMLElement) {
  const APP = window.__RPL_APP__;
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
      return { isAirLive: false, elapsedSec: 0, visibleLines: [] as any[], currentLine: null as any, progressPct: 0 };
    }
    const dur = Math.max(1, Number(currentEp.durationSec || 720));
    const lines: any[] = Array.isArray(currentEp.lines) ? currentEp.lines : [];
    const nowServerMs = Date.now() + serverOffsetMs;
    const airStart = Number(currentEp.airStartedAt || 0);
    const liveElapsed = airStart > 0 ? Math.max(0, Math.floor((nowServerMs - airStart) / 1000)) : dur;
    const isAirLive = airStart > 0 && liveElapsed < dur;

    let effectiveElapsed = dur;
    if (viewMode === "full") {
      effectiveElapsed = dur;
    } else if (viewMode === "replay") {
      effectiveElapsed = Math.min(dur, Math.floor(((Date.now() - replayStartedClientMs) / 1000) * replaySpeed));
    } else {
      effectiveElapsed = isAirLive ? liveElapsed : dur;
    }

    const visibleLines =
      viewMode === "full" || (!isAirLive && viewMode === "live")
        ? lines
        : lines.filter((l) => Number(l.startSec || 0) <= effectiveElapsed);

    const currentLine =
      (isAirLive || viewMode === "replay") && visibleLines.length
        ? visibleLines[visibleLines.length - 1]
        : lines[lines.length - 1] || null;

    const progressPct = Math.max(0, Math.min(100, Math.round((effectiveElapsed / dur) * 100)));

    return { isAirLive, elapsedSec: effectiveElapsed, visibleLines, currentLine, progressPct };
  };

  const renderAll = () => {
    if (!appEl.isConnected) {
      stopTimer();
      return;
    }

    const pb = computePlaybackState();
    const archiveMeta: any[] = Array.isArray(data?.archiveMeta) ? data.archiveMeta : [];
    const leaderboard: any[] = Array.isArray(data?.expertLeaderboard) ? data.expertLeaderboard : [];
    const nextCd = Number(data?.nextBroadcastInSec || 0);
    const nextH = Math.floor(nextCd / 3600);
    const nextM = Math.floor((nextCd % 3600) / 60);

    if (!currentEp) {
      appEl.innerHTML = `
        <div class="mtv-hero">
          <span class="mtv-badge-arch">📺 МАТЧ ТВ · 00:01 МСК</span>
          <h1 class="mtv-title">Ночная аналитическая программа «Ночной разбор»</h1>
          <div class="mtv-sub">
            Выходит каждый день ровно в <b>00:01 МСК</b> и идёт <b>10–15 минут</b> (~100 реплик в 6 блоках).
            Российские футбольные эксперты разбирают матчи РПЛ, ФНЛ, Кубка и Сборной, статистику игроков, трансферы и делают конкретные ставки с проверкой банка.
          </div>
          <div class="row" style="margin-top:14px;gap:10px">
            <span class="tag" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.22)">⏳ До ближайшего эфира в 00:01 МСК: ${nextH} ч ${nextM} мин</span>
            ${isAdmin ? `<button class="btn" id="mtv_gen_now">🎬 Сгенерировать и запустить первый выпуск сейчас</button>` : ""}
          </div>
        </div>
        <div class="panel">
          <h3>Состав экспертов ночной студии Матч ТВ</h3>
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

    const filteredLines = pb.visibleLines.filter((ln) => {
      if (actFilter !== "all" && ln.actIndex !== actFilter) return false;
      if (speakerFilter && ln.speakerId !== speakerFilter) return false;
      return true;
    });

    const isStreamingNow = pb.isAirLive || (viewMode === "replay" && pb.elapsedSec < Number(currentEp.durationSec || 720));
    const displayLines = isStreamingNow ? [...filteredLines].reverse() : filteredLines;

    appEl.innerHTML = `
      <div class="mtv-hero">
        <div class="row sp" style="gap:10px;flex-wrap:wrap">
          <div class="row" style="gap:8px;flex-wrap:wrap">
            ${pb.isAirLive
              ? `<span class="mtv-badge-live"><span class="mtv-badge-dot"></span>В ЭФИРЕ МАТЧ ТВ · LIVE</span>`
              : viewMode === "replay" && isStreamingNow
                ? `<span class="mtv-badge-live" style="background:#d97706"><span class="mtv-badge-dot"></span>ПОВТОР ЭФИРА · ${replaySpeed}x</span>`
                : `<span class="mtv-badge-arch">📼 ЗАПИСЬ ВЫПУСКА №${currentEp.episodeNumber} · 00:01 МСК</span>`}
            <span class="tag" style="background:rgba(255,255,255,0.1);color:#e2e8f0;border-color:rgba(255,255,255,0.2)">📅 ${e(currentEp.dateLabelRu)}</span>
            <span class="tag" style="background:rgba(255,255,255,0.1);color:#fde047;border-color:rgba(255,255,255,0.2)">💬 ${currentEp.replicaCount} реплик · ${fmtDurationRu(currentEp.durationSec)}</span>
          </div>
          <span class="small" style="color:#cbd5e1">Следующий выход: <b>00:01 МСК</b> (через ${nextH} ч ${nextM} мин)</span>
        </div>

        <h1 class="mtv-title">${e(currentEp.title)}</h1>
        <div class="mtv-sub">${e(currentEp.subtitle)}</div>

        <div class="mtv-prog-track"><div class="mtv-prog-fill" style="width:${pb.progressPct}%"></div></div>
        <div class="row sp" style="margin-top:8px;font-size:12.5px;color:#cbd5e1;flex-wrap:wrap;gap:8px">
          <span>⏱ Прогресс эфира: <b>${fmtSec(pb.elapsedSec)}</b> / <b>${fmtSec(currentEp.durationSec)}</b> (${pb.visibleLines.length} из ${currentEp.replicaCount} реплик)</span>
          <div class="row" style="gap:6px;flex-wrap:wrap">
            ${!pb.isAirLive ? `
              <button class="btn sm ${viewMode === "replay" ? "" : "alt"}" id="mtv_btn_replay">▶️ Смотреть как прямой эфир</button>
              ${viewMode === "replay" ? `<button class="btn sm alt" id="mtv_btn_speed">⚡ Скорость: ${replaySpeed}x</button>` : ""}
            ` : ""}
            <button class="btn sm ${viewMode === "full" ? "" : "alt"}" id="mtv_btn_full">${viewMode === "full" ? "✓ Вся стенограмма" : "📜 Показать все реплики сразу"}</button>
          </div>
        </div>

        ${isAdmin ? `
        <div class="row" style="margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,0.14);gap:8px;flex-wrap:wrap">
          <button class="btn sm" id="mtv_gen_now" style="background:#dc2626">🎬 Сгенерировать новый выпуск и запустить в эфир</button>
          <button class="btn sm alt" id="mtv_replay_live_srv">📡 Перезапустить прямой эфир с 00:00 для всех</button>
          <label style="display:inline-flex;align-items:center;gap:6px;margin:0;color:#e2e8f0;font-weight:500;font-size:12.5px;width:auto">
            <input type="checkbox" id="mtv_pub_tg" style="width:auto" checked> Отправить анонс и блоки в Telegram «Матч ТВ»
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
              <h3 style="margin:0">Стенограмма эфира (${displayLines.length} реплик)</h3>
              ${speakerFilter ? `<button class="btn sm alt" id="mtv_clear_sp">Сбросить фильтр спикера ✕</button>` : ""}
            </div>

            <div class="mtv-act-tabs">
              <button class="mtv-act-btn ${actFilter === "all" ? "on" : ""}" data-act="all">Все 6 блоков (${currentEp.replicaCount})</button>
              ${(currentEp.acts || []).map((a: any) => `
                <button class="mtv-act-btn ${actFilter === a.actIndex ? "on" : ""}" data-act="${a.actIndex}" title="${e(a.subtitle)}">
                  ${a.actIndex + 1}. ${e(a.title.split(" и ")[0].slice(0, 26))} (${a.replicaCount})
                </button>
              `).join("")}
            </div>

            <div class="mtv-feed">
              ${displayLines.map((ln: any) => {
                const isCur = pb.currentLine?.id === ln.id && isStreamingNow;
                const betObj = ln.betId ? (currentEp.bets || []).find((b: any) => b.id === ln.betId) : null;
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
                    ${betObj ? `
                      <div style="margin-top:7px;padding:6px 10px;border-radius:7px;background:#fefce8;border:1px solid #fde047;font-size:12.5px">
                        💰 <b>Ставка:</b> ${e(betObj.homeName)} — ${e(betObj.awayName)} → <b>${e(betObj.pickLabel)}</b> (кф <b>${Number(betObj.odd).toFixed(2)}</b>, ${betObj.stake} ₽)
                      </div>
                    ` : ""}
                  </div>
                `;
              }).join("")}
              ${!displayLines.length ? `<div class="empty">Реплики ещё впереди по ходу эфира или не подходят под фильтр.</div>` : ""}
            </div>
          </div>
        </div>

        <div>
          <div class="panel">
            <h3>💰 Ставки экспертов этого выпуска</h3>
            ${(currentEp.bets || []).length ? currentEp.bets.map((b: any) => {
              const badgeHtml =
                b.status === "won"
                  ? `<span class="tag" style="background:#dcfce7;color:#166534;border-color:#86efac">✓ Зашла +${Math.round(b.payout - b.stake)} ₽</span>`
                  : b.status === "lost"
                    ? `<span class="tag" style="background:#fee2e2;color:#991b1b;border-color:#fca5a5">✕ Мимо (${e(b.resultScore || "")})</span>`
                    : b.status === "void"
                      ? `<span class="tag">Возврат</span>`
                      : `<span class="tag" style="background:#fef3c7;color:#92400e;border-color:#fde68a">⏳ В игре</span>`;
              return `
                <div class="mtv-bet-card">
                  <div class="row sp" style="margin-bottom:4px;gap:6px">
                    <span style="font-weight:700;color:${e(b.expertAccent || "#1b5c3f")}">${e(b.expertName)}</span>
                    ${badgeHtml}
                  </div>
                  <div style="font-weight:600;font-size:13.5px">
                    <a href="#/match/${e(b.fixtureId)}">${e(b.homeName)} — ${e(b.awayName)}</a>
                  </div>
                  <div class="small muted" style="margin:2px 0 5px">${e(b.compLabel)} · ${e(b.matchDate)} ${e(b.matchTime)}</div>
                  <div class="row sp" style="font-size:13px">
                    <span><b>${e(b.pickLabel)}</b> · ${b.stake} ₽</span>
                    <span class="tag" style="background:#0d2f21;color:#fde047;border-color:#0d2f21">кф ${Number(b.odd).toFixed(2)}</span>
                  </div>
                  <div class="small muted" style="margin-top:5px">${e(b.rationale)}</div>
                </div>
              `;
            }).join("") : `<div class="empty">В этом выпуске ставок на ближайшие матчи нет.</div>`}
          </div>

          ${(currentEp.settledPrevSummary || []).length ? `
          <div class="panel">
            <h3>✅ Проверка прошлых ставок в эфире</h3>
            ${currentEp.settledPrevSummary.map((s: any) => `
              <div style="padding:7px 0;border-bottom:1px solid var(--line);font-size:13px">
                <b>${e(s.expertName)}</b> · ${e(s.matchTitle)} (${e(s.resultScore)}) — <b>${e(s.pickLabel)}</b> (кф ${Number(s.odd).toFixed(2)})
                <span style="float:right;font-weight:700;color:${s.status === "won" ? "#15803d" : "#b91c1c"}">${s.status === "won" ? `+${s.net} ₽` : `${s.net} ₽`}</span>
              </div>
            `).join("")}
          </div>` : ""}

          <div class="panel">
            <h3>🏆 Банк экспертов за все выпуски</h3>
            <div class="wrap">
              <table>
                <thead><tr><th>Эксперт</th><th>Ставок</th><th>+/-</th><th>Баланс</th></tr></thead>
                <tbody>
                  ${leaderboard.filter((x) => x.totalBets > 0 || x.expertId === "mor").slice(0, 8).map((row: any) => `
                    <tr>
                      <td><b>${e(row.expertName)}</b></td>
                      <td>${row.totalBets}</td>
                      <td>${row.won}/${row.lost}</td>
                      <td style="font-weight:700;color:${row.net >= 0 ? "#15803d" : "#b91c1c"}">${row.net >= 0 ? "+" : ""}${row.net} ₽</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>

          <div class="panel">
            <h3>📚 Архив выпусков (00:01 МСК)</h3>
            ${archiveMeta.map((ep: any) => `
              <div class="row sp" style="padding:7px 0;border-bottom:1px solid var(--line);gap:8px">
                <div>
                  <div style="font-weight:600;font-size:13px">№${ep.episodeNumber} · ${e(ep.dateLabelRu)}</div>
                  <div class="small muted">${ep.replicaCount} реплик · ${fmtDurationRu(ep.durationSec)} · ставок: ${ep.betsCount}</div>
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
    const genBtn = document.getElementById("mtv_gen_now") as HTMLButtonElement | null;
    if (genBtn) {
      genBtn.onclick = async () => {
        const pubTg = Boolean((document.getElementById("mtv_pub_tg") as HTMLInputElement | null)?.checked);
        genBtn.disabled = true;
        genBtn.textContent = "⏳ Формируем выпуск (~100 реплик)…";
        try {
          const res = await api("/admin/tv/generate", {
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
          genBtn.textContent = "🎬 Сгенерировать новый выпуск и запустить в эфир";
        }
      };
    }

    const replaySrvBtn = document.getElementById("mtv_replay_live_srv") as HTMLButtonElement | null;
    if (replaySrvBtn && currentEp) {
      replaySrvBtn.onclick = async () => {
        try {
          const res = await api("/admin/tv/replay-live", { episodeId: currentEp.id });
          toast(res?.message || "Прямой повтор запущен!");
          data = await api("/tv/current");
          currentEp = data?.episode || currentEp;
          serverOffsetMs = data?.serverNow ? data.serverNow - Date.now() : 0;
          viewMode = "live";
          renderAll();
        } catch (err: any) {
          toast(err?.message || "Ошибка запуска повтора", true);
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
            viewMode = "full";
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
