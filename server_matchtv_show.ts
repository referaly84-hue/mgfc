import type { Express, Request, Response } from "express";

export interface MatchTvExpertProfile {
  id: string;
  name: string;
  shortName: string;
  isHost?: boolean;
  roleTitle: string;
  badge: string;
  specialty: string;
  bio: string;
  accent: string;
  initials: string;
  forecastStyle: string;
}

export interface MatchTvShowLine {
  id: string;
  index: number;
  actIndex: number;
  actTitle: string;
  speakerId: string;
  speakerName: string;
  speakerRole: string;
  speakerBadge: string;
  accent: string;
  text: string;
  topicTag: string;
  focusComp?: string;
  focusTeamId?: string;
  focusTeamName?: string;
  focusPlayerId?: string;
  focusPlayerName?: string;
  focusFixtureId?: string;
  predictionId?: string;
  durationSec: number;
  startSec: number;
  endSec: number;
}

export interface MatchTvShowAct {
  actIndex: number;
  title: string;
  subtitle: string;
  startSec: number;
  endSec: number;
  replicaCount: number;
}

export interface MatchTvExpertPrediction {
  id: string;
  episodeId: string;
  dateStr: string;
  expertId: string;
  expertName: string;
  expertAccent: string;
  fixtureId: string;
  comp: string;
  compLabel: string;
  homeId: string;
  awayId: string;
  homeName: string;
  awayName: string;
  matchDate: string;
  matchTime: string;
  predHomeGoals: number;
  predAwayGoals: number;
  predictedScore: string;
  predictedOutcome: "1" | "X" | "2";
  scenarioTitle: string;
  scenarioText: string;
  status: "pending" | "exact" | "outcome" | "missed" | "void";
  resultScore?: string;
  pointsEarned: number;
  settledAt?: number;
}

export interface MatchTvThemeSpec {
  id: string;
  dedicationTitle: string;
  dedicationSubtitle: string;
  tagline: string;
  bgStart: string;
  bgMid: string;
  bgEnd: string;
  accentPrimary: string;
  accentSecondary: string;
  badgeBg: string;
}

export interface MatchTvEpisode {
  id: string;
  episodeNumber: number;
  dateStr: string;
  dateLabelRu: string;
  season: string;
  title: string;
  subtitle: string;
  theme: MatchTvThemeSpec;
  posterHeadline: string;
  posterPreviewText: string;
  posterPublishedAt: number;
  scheduledStartLabel: string;
  createdAt: number;
  airStartedAt: number;
  durationSec: number;
  replicaCount: number;
  avgSecPerReplica: number;
  generatedBy: "ai" | "hybrid" | "engine";
  hostId: string;
  panelIds: string[];
  cast: MatchTvExpertProfile[];
  acts: MatchTvShowAct[];
  lines: MatchTvShowLine[];
  predictions: MatchTvExpertPrediction[];
  settledPrevSummary: Array<{
    expertName: string;
    matchTitle: string;
    predictedScore: string;
    resultScore: string;
    status: "exact" | "outcome" | "missed" | "void";
    pointsEarned: number;
  }>;
  highlights: string[];
  todayMatchesPreview: Array<{
    id: string;
    compLabel: string;
    pair: string;
    time: string;
    round: string;
  }>;
  playedMomentsPreview: Array<{
    fixtureId: string;
    pair: string;
    score: string;
    keyMoments: string[];
  }>;
  snapshotMeta: {
    doneMatchesCount: number;
    todayMatchesCount: number;
    upcomingMatchesCount: number;
    transfersCount: number;
    rplLeader?: string;
    fnlLeader?: string;
    topScorer?: string;
  };
}

export interface MatchTvShowContext {
  getDb: () => any;
  save: () => void;
  S: () => string;
  admin: any;
  fail: (res: Response, msg: string, code?: number) => void;
  uid: () => string;
  esc: (s: any) => string;
  tn: (id: string) => string;
  team: (id: string) => any;
  pubTeam: (t: any) => any;
  compName: (f: any) => string;
  roundLabel: (f: any) => string;
  seasonFx: () => any[];
  table: (comp: string) => any[];
  getMatch: (id: string) => any;
  player: (id: string) => any;
  rosterOf: (tid: string) => any[];
  getCoachForTeam: (tid: string) => any;
  ensureNationalTeam: (teamType?: "main" | "u21") => any;
  enrichNationalBreak: (brk: any, teamType?: "main" | "u21") => any;
  nowMskParts: () => { dateStr: string; hour: number; minute: number };
  ruDateStr: (dateStr: string) => string;
  hasLlmKeys: () => boolean;
  llmJSON: (sys: string, user: string, opts?: any) => Promise<any>;
  runWithAiCtx: <T>(cap: number, fn: () => Promise<T>) => Promise<T>;
  renderSvgToPngBuffer?: (svg: string, width?: number) => Promise<Buffer>;
  deliverShowToTelegram?: (payload: {
    episode: MatchTvEpisode;
    posterBuffer?: Buffer;
    actIndex?: number;
    textHtml: string;
    captionHtml?: string;
    kind: string;
  }) => Promise<boolean>;
  isTelegramNightlyShowEnabled?: () => boolean;
}

export const MATCHTV_EXPERTS: MatchTvExpertProfile[] = [
  {
    id: "cherdantsev",
    name: "Георгий Черданцев",
    shortName: "Черданцев",
    isHost: true,
    roleTitle: "Ведущий студии «Ночной разбор»",
    badge: "Ведущий",
    accent: "#b91c1c",
    initials: "ГЧ",
    specialty: "Большие афиши, нерв интриги и споры в прямом эфире",
    bio: "Ведёт главные ночные дискуссии на Матч ТВ, сталкивает мнения экспертов и разбирает главную драматургию туров.",
    forecastStyle: "Ждёт ярких сценариев, волевых побед и эмоциональных концовок.",
  },
  {
    id: "shnyakin",
    name: "Дмитрий Шнякин",
    shortName: "Шнякин",
    isHost: true,
    roleTitle: "Ведущий и модератор сюжетов",
    badge: "Ведущий",
    accent: "#7c3aed",
    initials: "ДШ",
    specialty: "Истории игроков, скрытые серии и динамика дискуссии",
    bio: "Связывает сухие таблицы с человеческими сюжетами, карьерными поворотами и живыми деталями раздевалки.",
    forecastStyle: "Часто предсказывает голы конкретных лидеров и открытый футбол.",
  },
  {
    id: "mossakovsky",
    name: "Михаил Моссаковский",
    shortName: "Моссаковский",
    isHost: true,
    roleTitle: "Ведущий ночной аналитической студии",
    badge: "Ведущий",
    accent: "#0369a1",
    initials: "ММ",
    specialty: "Точная хронология, разбор моментов и новости клубов",
    bio: "Держит плотный темп эфира, проверяет прошлые прогнозы экспертов и вытаскивает главное из ключевых эпизодов.",
    forecastStyle: "Видит осторожные сценарии и плотную борьбу до финального свистка.",
  },
  {
    id: "genich",
    name: "Константин Генич",
    shortName: "Генич",
    roleTitle: "Эксперт, бывший футболист",
    badge: "Экс-игрок",
    accent: "#2563eb",
    initials: "КГ",
    specialty: "Игровые детали, биомеханика моментов, фланги и раздевалка",
    bio: "Читает каждый момент глазами футболиста: почему защитник не успел развернуть корпус, кто устал и где ошибся вратарь.",
    forecastStyle: "Прогнозирует результативные ничьи и победы за счёт тонуса в атаке (2:1, 1:1).",
  },
  {
    id: "arshavin",
    name: "Андрей Аршавин",
    shortName: "Аршавин",
    roleTitle: "Легенда сборной, звёздный эксперт",
    badge: "Легенда",
    accent: "#0284c7",
    initials: "АА",
    specialty: "Индивидуальное мастерство, атака, сборная России",
    bio: "Прямолинеен и ироничен, безжалостно разбирает технику в голевых моментах и смело называет будущих победителей.",
    forecastStyle: "Уверен в классе лидеров дома и часто ставит на уверенные победы 2:0 или 3:1.",
  },
  {
    id: "radimov",
    name: "Владислав Радимов",
    shortName: "Радимов",
    roleTitle: "Экс-капитан и тренер",
    badge: "Характер и режим",
    accent: "#dc2626",
    initials: "ВР",
    specialty: "Дисциплина, судейские эпизоды, самоотдача и работа тренеров",
    bio: "Жёстко оценивает ошибки обороны в ключевых моментах, характер команд и смелость тренерских замен.",
    forecastStyle: "Верит в низовые матчи на характере и вязкие сценарии вроде 1:0 или 0:0.",
  },
  {
    id: "krestinin",
    name: "Александр Крестинин",
    shortName: "Крестинин",
    roleTitle: "Тренер-тактик",
    badge: "Тренерский штаб",
    accent: "#0f766e",
    initials: "АК",
    specialty: "Схемы, прессинг, ФНЛ, Кубок России и перестроения",
    bio: "Глубоко разбирает структуру игры в РПЛ и Первой лиге, стандарты и переломные тактические перестановки.",
    forecastStyle: "Точно угадывает сценарии с одним-двумя голами и упорными концовками (1:0, 1:1).",
  },
  {
    id: "minin",
    name: "Станислав Минин",
    shortName: "Минин",
    roleTitle: "Тактический аналитик и статистик",
    badge: "Тактика и xG",
    accent: "#115e59",
    initials: "СМ",
    specialty: "Компактность блоков, качество моментов, опорная зона",
    bio: "Спокойно раскладывает сыгранные эпизоды на геометрию зон, прессинг и логику развития атак.",
    forecastStyle: "Строит прогноз от баланса обороны и атак, часто видит 2:1 или 1:1.",
  },
  {
    id: "mor",
    name: "Эдуард Мор",
    shortName: "Мор",
    roleTitle: "Эксперт по сценариям и трендам",
    badge: "Сценарии и тренды",
    accent: "#d97706",
    initials: "ЭМ",
    specialty: "Разбор серий, физика концовок, прогноз хода матчей",
    bio: "Оценивает вероятность голевых всплесков по сериям последних пяти туров и читает скрытые сценарии игр.",
    forecastStyle: "Любит смелые сценарии со сменой лидера и голевыми перестрелками (2:2, 3:2).",
  },
  {
    id: "zhuravel",
    name: "Тимур Журавель",
    shortName: "Журавель",
    roleTitle: "Репортёр и футбольный инсайдер",
    badge: "Инсайды и рынок",
    accent: "#0891b2",
    initials: "ТЖ",
    specialty: "Трансферы, слухи, атмосфера вокруг сборной и выездов",
    bio: "Приносит детали с бровки, перелётов, зарубежных интересов и внутренней кухни клубов.",
    forecastStyle: "Учитывает перелёты, погоду, эмоции и травмы перед стартовым свистком.",
  },
  {
    id: "denisov",
    name: "Кирилл Денисов",
    shortName: "Денисов",
    roleTitle: "Шеф-аналитик цифровой статистики",
    badge: "Цифры и серии",
    accent: "#1e40af",
    initials: "КД",
    specialty: "Бомбардиры, рейтинги игроков, карточки и сухие серии",
    bio: "Держит в студии все статистические ниточки: сухие минуты вратарей, проценты реализации и серии клубов.",
    forecastStyle: "Называет счёт строго по статистике забитых и пропущенных мячей.",
  },
  {
    id: "melamed",
    name: "Михаил Меламед",
    shortName: "Меламед",
    roleTitle: "Публицист и оппонент в студии",
    badge: "Дебаты и ирония",
    accent: "#9333ea",
    initials: "ММел",
    specialty: "Спорные моменты, судейство, острые прогнозы",
    bio: "Поддевает коллег за несбывшиеся прогнозы, разбирает судейские решения и ждёт неожиданных сенсаций.",
    forecastStyle: "Смело ставит на дерзкие сценарии в пользу андердогов (2:1, 1:2).",
  },
];

const EXPERT_MAP = new Map(MATCHTV_EXPERTS.map((x) => [x.id, x]));

const ACT_DEFS = [
  { actIndex: 0, title: "Открытие афиши и итоги прошлых прогнозов", subtitle: "Тема выпуска, проверка угаданных счётов и главный акцент ночи" },
  { actIndex: 1, title: "Разбор сыгранного дня (РПЛ, ФНЛ и Кубок)", subtitle: "Результаты прошедшего дня, сюжеты игр и реакция скамеек" },
  { actIndex: 2, title: "Разбор моментов: голы, сейвы и судейство", subtitle: "Покадровый разбор ключевых минут, VAR, карточек и переломных эпизодов" },
  { actIndex: 3, title: "Турнирные таблицы, статистика и лидеры", subtitle: "Положение в РПЛ и ФНЛ, гонка бомбардиров, вратари и тренеры" },
  { actIndex: 4, title: "Инсайды, трансферный рынок и Сборная России", subtitle: "Переходы, зарубежный интерес, реалии ФНЛ и подготовка сборных" },
  { actIndex: 5, title: "Разбор следующего тура, который стартует уже сегодня", subtitle: "Тактика сегодняшних пар, погода, выезды, усталость и ключевые дуэли" },
  { actIndex: 6, title: "Сценарии и прогнозы счёта на сегодня + итоги", subtitle: "Какой будет игра, с каким счётом закончится, ожидания и закрытие в 00:05→00:20" },
];

const TARGET_MIN_REPLICAS = 115;
const TARGET_MAX_REPLICAS = 150;
const TARGET_MIN_SEC = 660; // 11 мин 00 сек
const TARGET_MAX_SEC = 885; // 14 мин 45 сек

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function makeRng(seedStr: string) {
  let s = hashStr(seedStr) || 1234567;
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function pickFrom<T>(arr: T[], rng: () => number): T {
  return arr[Math.floor(rng() * arr.length) % arr.length];
}

function estimateReplicaSec(text: string): number {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
  // ~125-138 реплик за ~12-14 минут => ~5.8-6.6 сек на реплику (живой студийный темп)
  const raw = Math.round(1.9 + words / 3.4);
  return Math.max(4, Math.min(10, raw));
}

function compLabelRu(comp: string): string {
  const map: Record<string, string> = {
    rpl: "РПЛ",
    fnl: "Первая лига (ФНЛ)",
    cup: "Кубок России",
    supercup: "Суперкубок России",
    national: "Сборная России",
    national_u21: "Сборная U21",
    "2la_gold": "Вторая лига А · Золото",
    "2la_silver": "Вторая лига А · Серебро",
    media: "Медиалига",
  };
  return map[comp] || comp.toUpperCase();
}

export function createMatchTvController(ctx: MatchTvShowContext) {
  let activeTelegramTimers: ReturnType<typeof setTimeout>[] = [];
  let generationInflight: Promise<MatchTvEpisode> | null = null;

  function ensureStore() {
    const db = ctx.getDb();
    if (!db.matchTvShows || typeof db.matchTvShows !== "object") {
      db.matchTvShows = {
        episodes: [],
        expertStats: {},
        lastPosterDate: "",
        lastShowAirDate: "",
      };
    }
    if (!Array.isArray(db.matchTvShows.episodes)) db.matchTvShows.episodes = [];
    if (!db.matchTvShows.expertStats || typeof db.matchTvShows.expertStats !== "object") {
      db.matchTvShows.expertStats = {};
    }
    return db.matchTvShows as {
      episodes: MatchTvEpisode[];
      expertStats: Record<
        string,
        {
          expertId: string;
          expertName: string;
          accent: string;
          totalPredictions: number;
          exactHits: number;
          outcomeHits: number;
          missed: number;
          points: number;
          accuracyPct: number;
        }
      >;
      lastPosterDate?: string;
      lastShowAirDate?: string;
    };
  }

  function rebuildExpertStats() {
    const store = ensureStore();
    const stats: Record<string, any> = {};
    for (const ex of MATCHTV_EXPERTS) {
      if (ex.isHost) continue;
      stats[ex.id] = {
        expertId: ex.id,
        expertName: ex.name,
        accent: ex.accent,
        totalPredictions: 0,
        exactHits: 0,
        outcomeHits: 0,
        missed: 0,
        points: 0,
        accuracyPct: 0,
      };
    }
    for (const ep of store.episodes) {
      for (const p of ep.predictions || []) {
        if (!stats[p.expertId]) {
          const prof = EXPERT_MAP.get(p.expertId);
          stats[p.expertId] = {
            expertId: p.expertId,
            expertName: p.expertName,
            accent: prof?.accent || p.expertAccent || "#1b5c3f",
            totalPredictions: 0,
            exactHits: 0,
            outcomeHits: 0,
            missed: 0,
            points: 0,
            accuracyPct: 0,
          };
        }
        const st = stats[p.expertId];
        if (p.status === "pending" || p.status === "void") continue;
        st.totalPredictions++;
        if (p.status === "exact") {
          st.exactHits++;
          st.points += 3;
        } else if (p.status === "outcome") {
          st.outcomeHits++;
          st.points += 1;
        } else {
          st.missed++;
        }
        st.accuracyPct = st.totalPredictions > 0
          ? Math.round(((st.exactHits + st.outcomeHits) / st.totalPredictions) * 100)
          : 0;
      }
    }
    store.expertStats = stats;
  }

  function evaluatePredictionOutcome(
    pred: MatchTvExpertPrediction,
    fx: any
  ): { status: "exact" | "outcome" | "missed" | "void"; pointsEarned: number; resultScore: string } | null {
    if (!fx || (fx.status !== "done" && fx.status !== "cancelled")) return null;
    if (fx.status === "cancelled") {
      return { status: "void", pointsEarned: 0, resultScore: "Отменён" };
    }
    const hg = Number(fx.hg);
    const ag = Number(fx.ag);
    if (!Number.isFinite(hg) || !Number.isFinite(ag)) return null;
    const score = `${hg}:${ag}${fx.pen ? ` (пен. ${fx.pen.hg}:${fx.pen.ag})` : ""}`;
    const realOutcome: "1" | "X" | "2" = hg > ag ? "1" : ag > hg ? "2" : "X";

    if (hg === pred.predHomeGoals && ag === pred.predAwayGoals) {
      return { status: "exact", pointsEarned: 3, resultScore: score };
    }
    if (realOutcome === pred.predictedOutcome) {
      return { status: "outcome", pointsEarned: 1, resultScore: score };
    }
    return { status: "missed", pointsEarned: 0, resultScore: score };
  }

  function settlePendingPredictions(): MatchTvEpisode["settledPrevSummary"] {
    const store = ensureStore();
    const db = ctx.getDb();
    const allFx = Array.isArray(db.fixtures) ? db.fixtures : [];
    const fxMap = new Map<string, any>();
    for (const f of allFx) fxMap.set(f.id, f);

    for (const ntType of ["main", "u21"] as const) {
      const nt = ctx.ensureNationalTeam(ntType);
      for (const m of nt?.current?.matches || []) {
        const fid = `nt_${ntType}_${m.id}`;
        if (m.done || m.status === "done") {
          fxMap.set(fid, {
            id: fid,
            status: "done",
            hg: Number(m.home ? m.goalsFor : m.goalsAgainst),
            ag: Number(m.home ? m.goalsAgainst : m.goalsFor),
          });
        }
      }
    }

    const newlySettled: MatchTvEpisode["settledPrevSummary"] = [];
    let changed = false;

    for (const ep of store.episodes) {
      for (const p of ep.predictions || []) {
        if (p.status !== "pending") continue;
        const fx = fxMap.get(p.fixtureId);
        const res = evaluatePredictionOutcome(p, fx);
        if (!res) continue;
        p.status = res.status;
        p.pointsEarned = res.pointsEarned;
        p.resultScore = res.resultScore;
        p.settledAt = Date.now();
        changed = true;
        newlySettled.push({
          expertName: p.expertName,
          matchTitle: `${p.homeName} — ${p.awayName}`,
          predictedScore: p.predictedScore,
          resultScore: res.resultScore,
          status: res.status,
          pointsEarned: res.pointsEarned,
        });
      }
    }

    if (changed) {
      rebuildExpertStats();
      ctx.save();
    }
    return newlySettled;
  }

  function extractMatchMoments(f: any, m: any): {
    keyMoments: string[];
    scorers: string[];
    cards: string[];
    savesCount: number;
    turningPoint: string;
    motm: string;
    motmRating: number | null;
    coachNote: string;
  } {
    const events: any[] = Array.isArray(m?.events) ? m.events : [];
    const keyMoments: string[] = [];
    const scorers: string[] = [];
    const cards: string[] = [];
    let savesCount = 0;
    let turningPoint = "";

    for (const ev of events) {
      const min = ev.min ?? ev.minute ?? "";
      const minTag = min !== "" ? `${min}'` : "";
      const type = String(ev.type || "").toLowerCase();
      const player = ev.playerName || ev.player || "";
      const teamName = ev.teamName || (ev.teamId ? ctx.tn(ev.teamId) : "");

      if (type === "goal" || type === "pen" || type === "penalty_goal" || type === "owngoal") {
        const label = `${minTag} ⚽ ${player || "Гол"}${ev.assistName ? ` (пас: ${ev.assistName})` : ""}${type === "pen" || type === "penalty_goal" ? " [пен.]" : ""}${teamName ? ` — ${teamName}` : ""}`;
        scorers.push(`${player || "Гол"} (${minTag})`);
        keyMoments.push(label);
        if (Number(min) >= 70 || !turningPoint) {
          turningPoint = label;
        }
      } else if (type === "red" || type === "red_card" || type === "second_yellow") {
        const cLabel = `${minTag} 🟥 Удаление: ${player || "игрок"}${teamName ? ` (${teamName})` : ""}`;
        cards.push(cLabel);
        keyMoments.push(cLabel);
        turningPoint = cLabel;
      } else if (type === "var" || type === "var_cancel" || type === "penalty_miss" || type === "missed_pen") {
        const vLabel = `${minTag} 📺 ${ev.text || ev.desc || (type.includes("miss") ? `Нереализованный пенальти (${player})` : "Ключевой эпизод VAR")}`;
        keyMoments.push(vLabel);
        if (!turningPoint) turningPoint = vLabel;
      } else if (type === "save" || type === "big_save") {
        savesCount++;
        if (keyMoments.length < 6) {
          keyMoments.push(`${minTag} 🧤 Сейв вратаря ${player || ""}${ev.text ? ` — ${String(ev.text).slice(0, 70)}` : ""}`);
        }
      } else if (type === "chance" || type === "woodwork" || type === "crossbar" || type === "post") {
        if (keyMoments.length < 6) {
          keyMoments.push(`${minTag} 🎯 Опасный момент${player ? ` (${player})` : ""}: ${String(ev.text || "удар в каркас / острый выход").slice(0, 80)}`);
        }
      }
    }

    if (!keyMoments.length) {
      const hg = Number(f.hg || 0);
      const ag = Number(f.ag || 0);
      if (hg + ag === 0) {
        keyMoments.push("Плотная позиционная борьба в середине поля и надёжная игра вратарей на выходах");
        turningPoint = "Финальная десятиминутка с серией стандартов без взятия ворот";
      } else {
        keyMoments.push(`Счёт ${hg}:${ag}: решающий отрезок во втором тайме и высокий темп на флангах`);
        turningPoint = `Ключевой перелом на отрезке 60'–80' при счёте ${hg}:${ag}`;
      }
    }

    const motm = m?.motm?.player?.name || m?.motm?.name || "";
    const motmRating = m?.motm?.player?.rating || m?.motm?.rating || null;
    const coachNote = m?.interviews?.postMatch?.home?.quote || m?.interviews?.postMatch?.away?.quote || "";

    return {
      keyMoments: keyMoments.slice(0, 6),
      scorers: scorers.slice(0, 5),
      cards: cards.slice(0, 3),
      savesCount,
      turningPoint: turningPoint || keyMoments[0],
      motm,
      motmRating,
      coachNote: String(coachNote || "").slice(0, 140),
    };
  }

  function prevDayStr(dateStr: string): string {
    try {
      const d = new Date(`${dateStr}T12:00:00Z`);
      d.setUTCDate(d.getUTCDate() - 1);
      return d.toISOString().slice(0, 10);
    } catch {
      return dateStr;
    }
  }

  function collectStudioSnapshot(dateStr: string) {
    const db = ctx.getDb();
    const ssn = ctx.S();
    const allFx = ctx.seasonFx();
    const rplTable = ctx.table("rpl") || [];
    const fnlTable = ctx.table("fnl") || [];
    const yestStr = prevDayStr(dateStr);

    const mapDone = (f: any) => {
      const m = ctx.getMatch(f.id);
      const mom = extractMatchMoments(f, m);
      return {
        id: f.id,
        comp: f.comp,
        compLabel: compLabelRu(f.comp),
        round: ctx.roundLabel(f),
        homeId: f.home,
        awayId: f.away,
        homeName: ctx.tn(f.home),
        awayName: ctx.tn(f.away),
        hg: Number(f.hg || 0),
        ag: Number(f.ag || 0),
        date: f.realDate || f.date || yestStr,
        derby: !!f.derby,
        ...mom,
      };
    };

    const allDone = allFx
      .filter((f) => f.status === "done" && ["rpl", "fnl", "cup", "supercup", "national", "national_u21"].includes(String(f.comp || "").toLowerCase()))
      .sort((a, b) => String(b.realDate || b.date || "").localeCompare(String(a.realDate || a.date || "")));

    const yesterdayDone = allDone.filter((f) => String(f.realDate || f.date || "") === yestStr);
    const doneMatches = (yesterdayDone.length >= 2 ? yesterdayDone : allDone).slice(0, 12).map(mapDone);

    const mapUpcoming = (f: any) => {
      const tHome = ctx.team(f.home);
      const tAway = ctx.team(f.away);
      return {
        id: f.id,
        comp: f.comp,
        compLabel: compLabelRu(f.comp),
        round: ctx.roundLabel(f),
        homeId: f.home,
        awayId: f.away,
        homeName: ctx.tn(f.home),
        awayName: ctx.tn(f.away),
        homeStr: Number(tHome?.strength || 70),
        awayStr: Number(tAway?.strength || 70),
        matchDate: f.realDate || f.date || dateStr,
        matchTime: String(f.realTime || f.time || "19:00").slice(0, 5),
        derby: !!f.derby,
        weather: f.weatherShort || f.weather || "",
      };
    };

    const upcomingAll = allFx
      .filter((f) => (f.status === "scheduled" || f.status === "queued") && ["rpl", "fnl", "cup", "supercup", "national", "national_u21"].includes(String(f.comp || "").toLowerCase()))
      .sort((a, b) => String(a.realDate || a.date || "").localeCompare(String(b.realDate || b.date || "")) || String(a.realTime || "").localeCompare(String(b.realTime || "")));

    const todayExact = upcomingAll.filter((f) => String(f.realDate || f.date || "") === dateStr).map(mapUpcoming);
    const upcomingMatches = (todayExact.length ? todayExact : upcomingAll.slice(0, 10).map(mapUpcoming));

    const teamCompMap = new Map<string, string>();
    for (const t of db.teams || []) teamCompMap.set(t.id, String(t.comp || ""));

    const playersList = Array.isArray(db.players) ? db.players : [];
    const playerRows = playersList
      .filter((p: any) => ["rpl", "fnl"].includes(teamCompMap.get(p.teamId) || ""))
      .map((p: any) => {
        const st = p.stats?.[ssn] || p.stats || {};
        const goals = Number(st.goals ?? p.goals ?? 0);
        const assists = Number(st.assists ?? p.assists ?? 0);
        const games = Number(st.games ?? st.matches ?? p.games ?? 0);
        const rating = Number(st.avgRating ?? st.rating ?? p.rating ?? 0);
        return {
          id: p.id,
          name: p.name,
          pos: p.pos,
          age: Number(p.age || 24),
          teamId: p.teamId,
          teamName: ctx.tn(p.teamId),
          comp: teamCompMap.get(p.teamId) || "rpl",
          goals,
          assists,
          games,
          rating: Number(rating.toFixed ? rating.toFixed(2) : rating),
          ga: goals + assists,
        };
      });

    const topScorers = [...playerRows].sort((a, b) => b.goals - a.goals || b.ga - a.ga || b.rating - a.rating).slice(0, 8);
    const topFnlStars = [...playerRows].filter((p) => p.comp === "fnl").sort((a, b) => b.ga - a.ga || b.rating - a.rating).slice(0, 5);

    const transfers = (Array.isArray(db.transfers) ? db.transfers : [])
      .slice(-8)
      .reverse()
      .map((tr: any) => ({
        playerName: ctx.player(tr.pid || tr.playerId)?.name || tr.playerName || "Игрок",
        fromName: ctx.tn(tr.from || tr.fromTeamId) || tr.fromName || "Клуб",
        toName: ctx.tn(tr.to || tr.toTeamId) || tr.toName || "Зарубежный клуб",
        typeLabel: tr.type === "loan" ? "Аренда" : "Полноценный трансфер",
      }));

    const foreignOffers = (Array.isArray(db.foreignOffers) ? db.foreignOffers : [])
      .slice(-6)
      .reverse()
      .map((o: any) => ({
        playerName: o.playerName || ctx.player(o.playerId)?.name || "Футболист",
        fromTeamName: o.fromTeamName || ctx.tn(o.fromTeamId),
        fromComp: teamCompMap.get(o.fromTeamId) || "rpl",
        foreignClub: o.foreignClubName || "Зарубежный клуб",
        foreignCountry: o.foreignCountry || "",
      }));

    const ntMain = ctx.enrichNationalBreak(ctx.ensureNationalTeam("main").current, "main");
    const ntU21 = ctx.enrichNationalBreak(ctx.ensureNationalTeam("u21").current, "u21");

    return {
      dateStr,
      yestStr,
      season: ssn,
      rplLeaders: rplTable.slice(0, 6).map((r: any) => ({ id: r.id, pos: r.pos, name: r.name, p: r.p || 0, pts: r.pts || 0, gf: r.gf || 0, ga: r.ga || 0 })),
      rplBottom: rplTable.slice(-4).map((r: any) => ({ id: r.id, pos: r.pos, name: r.name, p: r.p || 0, pts: r.pts || 0 })),
      fnlLeaders: fnlTable.slice(0, 5).map((r: any) => ({ id: r.id, pos: r.pos, name: r.name, p: r.p || 0, pts: r.pts || 0, gf: r.gf || 0, ga: r.ga || 0 })),
      doneMatches,
      yesterdayCount: yesterdayDone.length,
      todayMatches: todayExact,
      upcomingMatches,
      topScorers,
      topFnlStars,
      transfers,
      foreignOffers,
      nationalMainTitle: ntMain?.title || "Сборная России",
      nationalMainNext: (ntMain?.matches || []).filter((m: any) => !m.done).slice(0, 2),
      nationalU21Next: (ntU21?.matches || []).filter((m: any) => !m.done).slice(0, 2),
      nationalMainCount: ntMain?.finalPlayers?.length || ntMain?.extendedPlayers?.length || 0,
      nationalU21Count: ntU21?.finalPlayers?.length || ntU21?.extendedPlayers?.length || 0,
    };
  }

  function pickUniqueDailyTheme(
    dateStr: string,
    episodeNumber: number,
    snap: ReturnType<typeof collectStudioSnapshot>
  ): { theme: MatchTvThemeSpec; posterHeadline: string; posterPreviewText: string } {
    const derbyToday = snap.todayMatches.find((m) => m.derby) || snap.upcomingMatches.find((m) => m.derby);
    const hasTodayMatches = snap.todayMatches.length > 0;
    const hasCupToday = snap.todayMatches.some((m) => m.comp === "cup");
    const hasFnlToday = snap.todayMatches.some((m) => m.comp === "fnl");
    const hasNtSoon = snap.nationalMainNext.length > 0;
    const top1 = snap.rplLeaders[0]?.name || "лидеров РПЛ";
    const top2 = snap.rplLeaders[1]?.name || "преследователей";
    const scorer = snap.topScorers[0]?.name || "главных снайперов";

    const THEMES: MatchTvThemeSpec[] = [
      {
        id: "derby_fire",
        dedicationTitle: derbyToday
          ? `Выпуск посвящён дерби: «${derbyToday.homeName}» — «${derbyToday.awayName}»`
          : `Выпуск посвящён большим афишам и нерву тура`,
        dedicationSubtitle: "Жаркие дуэли, психология больших матчей и разбор переломных моментов",
        tagline: "СПЕЦВЫПУСК · ДЕРБИ И ЭМОЦИИ",
        bgStart: "#12060a",
        bgMid: "#290c16",
        bgEnd: "#0c1426",
        accentPrimary: "#ef4444",
        accentSecondary: "#f59e0b",
        badgeBg: "#dc2626",
      },
      {
        id: "crown_race",
        dedicationTitle: `Выпуск посвящён чемпионской гонке «${top1}» и «${top2}»`,
        dedicationSubtitle: "Цена каждого очка наверху таблицы РПЛ и тактика претендентов на золото",
        tagline: "СПЕЦВЫПУСК · БИТВА ЗА ТИТУЛ",
        bgStart: "#051912",
        bgMid: "#0b2e21",
        bgEnd: "#0c1526",
        accentPrimary: "#10b981",
        accentSecondary: "#fbbf24",
        badgeBg: "#059669",
      },
      {
        id: "moments_var",
        dedicationTitle: "Выпуск посвящён разбору моментов, голов и судейских решений",
        dedicationSubtitle: "Покадровая анатомия забитых мячей, сейвов вратарей и ключевых минут дня",
        tagline: "СПЕЦВЫПУСК · АНАТОМИЯ МОМЕНТОВ",
        bgStart: "#071124",
        bgMid: "#0f2242",
        bgEnd: "#17142e",
        accentPrimary: "#38bdf8",
        accentSecondary: "#f472b6",
        badgeBg: "#0284c7",
      },
      {
        id: "scorers_spotlight",
        dedicationTitle: `Выпуск посвящён героям атаки и гонке бомбардиров (${scorer})`,
        dedicationSubtitle: "Как рождаются голы, кто тащит команды в концовках и чья форма на пике",
        tagline: "СПЕЦВЫПУСК · ФОКУС НА ЛИДЕРАХ",
        bgStart: "#180d29",
        bgMid: "#2b1647",
        bgEnd: "#0e1726",
        accentPrimary: "#a855f7",
        accentSecondary: "#34d399",
        badgeBg: "#7c3aed",
      },
      {
        id: "fnl_cup_grit",
        dedicationTitle: hasCupToday
          ? "Выпуск посвящён кубковым интригам и характеру Первой лиги"
          : "Выпуск посвящён жёсткой борьбе в ФНЛ и глубине составов",
        dedicationSubtitle: "Путь РПЛ, Путь регионов, плотность таблицы Первой лиги и тренерские ходы",
        tagline: "СПЕЦВЫПУСК · КУБОК И ФНЛ",
        bgStart: "#1a1106",
        bgMid: "#2d1d0a",
        bgEnd: "#0d1726",
        accentPrimary: "#f59e0b",
        accentSecondary: "#60a5fa",
        badgeBg: "#d97706",
      },
      {
        id: "national_horizon",
        dedicationTitle: hasNtSoon
          ? "Выпуск посвящён ближайшим играм Сборной России и U21"
          : "Выпуск посвящён кандидатам в Сборную России и трансферным сюжетам",
        dedicationSubtitle: "Кто заслужил вызов прямо сейчас, свежие переходы и сценарии игрового дня",
        tagline: "СПЕЦВЫПУСК · СБОРНАЯ И БУДУЩЕЕ",
        bgStart: "#08142b",
        bgMid: "#1b1d3d",
        bgEnd: "#2b0d17",
        accentPrimary: "#3b82f6",
        accentSecondary: "#ef4444",
        badgeBg: "#1d4ed8",
      },
    ];

    let chosenIdx = (hashStr(dateStr) + episodeNumber) % THEMES.length;
    if (derbyToday && episodeNumber % 2 === 1) chosenIdx = 0;
    else if ((hasCupToday || hasFnlToday) && !hasTodayMatches) chosenIdx = 4;

    const theme = THEMES[chosenIdx];
    const m0 = snap.doneMatches[0];
    const u0 = snap.todayMatches[0] || snap.upcomingMatches[0];

    const posterHeadline = hasTodayMatches
      ? `СЕГОДНЯ В ИГРЕ: ${snap.todayMatches.length} МАТЧ(А) + РАЗБОР ДНЯ`
      : `НОЧНОЙ РАЗБОР №${episodeNumber}: МОМЕНТЫ И СЦЕНАРИИ`;

    const previewParts: string[] = [];
    if (m0) previewParts.push(`Разбор сыгранного: «${m0.homeName}» — «${m0.awayName}» (${m0.hg}:${m0.ag}) и ключевые моменты дня.`);
    if (u0) previewParts.push(`Превью нового тура: «${u0.homeName}» — «${u0.awayName}» (${u0.matchTime}) и предположения экспертов по счёту.`);
    const posterPreviewText = previewParts.join(" ") || theme.dedicationSubtitle;

    return { theme, posterHeadline, posterPreviewText };
  }

  function buildDailyPanelCast(seedKey: string): { host: MatchTvExpertProfile; experts: MatchTvExpertProfile[]; cast: MatchTvExpertProfile[] } {
    const rng = makeRng(`cast::${seedKey}`);
    const hosts = MATCHTV_EXPERTS.filter((x) => x.isHost);
    const host = hosts[Math.floor(rng() * hosts.length) % hosts.length];
    const pool = MATCHTV_EXPERTS.filter((x) => !x.isHost);
    const shuffled = [...pool].sort(() => rng() - 0.5);
    const chosen = shuffled.slice(0, 5);
    return {
      host,
      experts: chosen,
      cast: [host, ...chosen],
    };
  }

  function buildEpisodePredictions(
    episodeId: string,
    dateStr: string,
    experts: MatchTvExpertProfile[],
    snap: ReturnType<typeof collectStudioSnapshot>
  ): MatchTvExpertPrediction[] {
    const rng = makeRng(`preds::${episodeId}::${dateStr}`);
    const poolFx = snap.todayMatches.length ? snap.todayMatches : snap.upcomingMatches;
    if (!poolFx.length) return [];

    const preds: MatchTvExpertPrediction[] = [];
    const targetCount = Math.min(5, Math.max(poolFx.length >= 3 ? 4 : poolFx.length, experts.length));

    for (let i = 0; i < targetCount; i++) {
      const ex = experts[i % experts.length];
      const fx = poolFx[i % poolFx.length];
      const diff = (Number(fx.homeStr || 70) + 3) - Number(fx.awayStr || 70);

      let hg = 1;
      let ag = 1;
      let scenarioTitle = "Вязкая борьба до концовки";
      let scenarioText = "";

      if (ex.id === "radimov" || ex.id === "krestinin") {
        if (diff >= 5) {
          hg = 1; ag = 0;
          scenarioTitle = "Прагматичная победа хозяев";
          scenarioText = `«${fx.homeName}» закроет середину и дожмёт за счёт стандарта или ошибки в обороне во втором тайме.`;
        } else if (diff <= -5) {
          hg = 0; ag = 1;
          scenarioTitle = "Гостевая дисциплина";
          scenarioText = `«${fx.awayName}» выдержит стартовый натиск, подловит соперника на контратаке и засушит концовку.`;
        } else {
          hg = 1; ag = 1;
          scenarioTitle = "Боевая ничья без рисков";
          scenarioText = `Команды обменяются голами после перерыва, но в финальные 15 минут не станут раскрывать тылы.`;
        }
      } else if (ex.id === "arshavin" || ex.id === "genich") {
        if (diff >= 4) {
          hg = 2; ag = 1;
          scenarioTitle = "Класс атаки решит во 2-м тайме";
          scenarioText = `«${fx.homeName}» пропустит на контратаке, но высокий темп на флангах и свежие замены перевернут счёт.`;
        } else if (diff <= -4) {
          hg = 1; ag = 2;
          scenarioTitle = "Атакующий выезд гостей";
          scenarioText = `«${fx.awayName}» быстрее распорядится мячом в штрафной и вырвет три очка в открытой игре.`;
        } else {
          hg = 2; ag = 2;
          scenarioTitle = "Яркая перестрелка";
          scenarioText = `Быстрый первый гол вскроет игру, и обе команды выдадут зрелищный отрезок с моментами у обоих ворот.`;
        }
      } else if (ex.id === "mor" || ex.id === "melamed") {
        const spicy = rng() > 0.45;
        if (spicy && diff > 0) {
          hg = 1; ag = 2;
          scenarioTitle = "Сенсация за счёт контратак";
          scenarioText = `Хозяева увлекутся давлением и получат две острые ответки — «${fx.awayName}» накажет за высокий блок.`;
        } else {
          hg = 3; ag = 1;
          scenarioTitle = "Голевой прорыв";
          scenarioText = `Если «${fx.homeName}» забьёт в первые 25 минут, сопернику придётся раскрываться — игра уйдёт в крупный счёт.`;
        }
      } else {
        if (diff >= 3) {
          hg = 2; ag = 0;
          scenarioTitle = "Контроль и победа на классе";
          scenarioText = `«${fx.homeName}» стабильно контролирует мяч в средней зоне и не позволит создать много моментов у своих ворот.`;
        } else if (diff <= -3) {
          hg = 0; ag = 2;
          scenarioTitle = "Уверенная игра гостей";
          scenarioText = `«${fx.awayName}» использует преимущество в скорости переходов и заберёт матч без лишней нервотрёпки.`;
        } else {
          hg = 1; ag = 1;
          scenarioTitle = "Равный баланс сил";
          scenarioText = `Тяжёлый матч на три результата: ни одна из команд не получит длинного игрового преимущества.`;
        }
      }

      const outcome: "1" | "X" | "2" = hg > ag ? "1" : ag > hg ? "2" : "X";
      preds.push({
        id: `prd_${ctx.uid()}`,
        episodeId,
        dateStr,
        expertId: ex.id,
        expertName: ex.shortName,
        expertAccent: ex.accent,
        fixtureId: fx.id,
        comp: fx.comp,
        compLabel: fx.compLabel,
        homeId: fx.homeId,
        awayId: fx.awayId,
        homeName: fx.homeName,
        awayName: fx.awayName,
        matchDate: fx.matchDate,
        matchTime: fx.matchTime,
        predHomeGoals: hg,
        predAwayGoals: ag,
        predictedScore: `${hg}:${ag}`,
        predictedOutcome: outcome,
        scenarioTitle,
        scenarioText,
        status: "pending",
        pointsEarned: 0,
      });
    }

    return preds;
  }

  function buildDeterministicActLines(
    actIndex: number,
    host: MatchTvExpertProfile,
    experts: MatchTvExpertProfile[],
    snap: ReturnType<typeof collectStudioSnapshot>,
    predictions: MatchTvExpertPrediction[],
    settledPrev: MatchTvEpisode["settledPrevSummary"],
    theme: MatchTvThemeSpec
  ): Array<{
    speakerId: string;
    text: string;
    topicTag: string;
    focusComp?: string;
    focusTeamId?: string;
    focusTeamName?: string;
    focusPlayerId?: string;
    focusPlayerName?: string;
    focusFixtureId?: string;
    predictionId?: string;
  }> {
    const out: any[] = [];
    const e0 = experts[0], e1 = experts[1], e2 = experts[2], e3 = experts[3], e4 = experts[4];
    const push = (prof: MatchTvExpertProfile, text: string, topicTag: string, extra?: any) => {
      out.push({ speakerId: prof.id, text: text.trim(), topicTag, ...(extra || {}) });
    };

    const done0 = snap.doneMatches[0];
    const done1 = snap.doneMatches[1];
    const done2 = snap.doneMatches[2];
    const done3 = snap.doneMatches[3];
    const fnlDone = snap.doneMatches.find((m) => m.comp === "fnl");
    const cupDone = snap.doneMatches.find((m) => m.comp === "cup");

    const top1 = snap.rplLeaders[0];
    const top2 = snap.rplLeaders[1];
    const top3 = snap.rplLeaders[2];
    const bot0 = snap.rplBottom[0];
    const bot1 = snap.rplBottom[snap.rplBottom.length - 1];
    const fnl0 = snap.fnlLeaders[0];
    const fnl1 = snap.fnlLeaders[1];
    const s0 = snap.topScorers[0];
    const s1 = snap.topScorers[1];
    const s2 = snap.topScorers[2];
    const fnlStar = snap.topFnlStars[0];

    const todayList = snap.todayMatches.length ? snap.todayMatches : snap.upcomingMatches;
    const t0 = todayList[0];
    const t1 = todayList[1];
    const t2 = todayList[2];
    const t3 = todayList[3];
    const tFnl = todayList.find((m) => m.comp === "fnl") || todayList[4];

    if (actIndex === 0) {
      // Открытие эфира (00:05 после афиши 00:01) + проверка вчерашних сценариев (без кэфов!)
      push(host, `Добрый ночи, страна! На часах 00:05 по Москве — после нашей полуночной афиши в 00:01 мы начинаем большой «Ночной разбор» на «Матч ТВ»! Сегодня со мной в студии ${e0.shortName}, ${e1.shortName}, ${e2.shortName}, ${e3.shortName} и ${e4.shortName}.`, "Открытие 00:05");
      push(host, `${theme.dedicationTitle}. Впереди плотный эфир: разбор сыгранного дня, покадровый анализ ключевых моментов, разбор следующего тура, который стартует уже сегодня, и ваши любимые прогнозы на точный счёт.`, "Тема выпуска");
      push(e0, `Всем привет! Самое классное в полуночном выпуске — что у нас уже свежи эмоции от вчерашних игр и прямо перед глазами матчи, которые начнутся буквально через несколько часов!`, "Открытие");
      push(e1, `И афиша сегодня получилась огненная — повестки хватит на все пятнадцать минут без единой проходной темы.`, "Открытие");

      if (settledPrev.length) {
        const exact = settledPrev.find((p) => p.status === "exact");
        const outHit = settledPrev.find((p) => p.status === "outcome");
        const miss = settledPrev.find((p) => p.status === "missed");
        push(host, `По традиции с первых секунд проверяем, как вчера сработали сценарии и прогнозы счёта наших экспертов!`, "Проверка прогнозов");
        if (exact) {
          push(e2, `Снимаю шляпу перед ${exact.expertName}: в игре «${exact.matchTitle}» назван точный счёт ${exact.predictedScore} — и на табло ровно ${exact.resultScore}! Идеальное чтение сценария.`, "Точный счёт!");
        }
        if (outHit) {
          push(e3, `${outHit.expertName} тоже попал в направление игры «${outHit.matchTitle}»: прогноз был ${outHit.predictedScore}, итоговый счёт ${outHit.resultScore} — сценарий матча сработал как по нотам.`, "Верный исход");
        }
        if (miss) {
          push(e4, `А вот с игрой «${miss.matchTitle}» вышел промах — ожидали ${miss.predictedScore}, а получилось ${miss.resultScore}. Наш футбол снова доказал, что сухие расчёты ломает один куражный тайм!`, "Сюрприз дня");
        }
        push(e0, `Вот за эту непредсказуемость и честный разбор без оглядки на прошлые заслуги зрители и смотрят ночную студию.`, "Реакция");
      } else {
        push(e2, `Сегодня открываем свежую серию студийных прогнозов: в финале эфира каждый назовёт предполагаемый сценарий и точный счёт сегодняшних матчей — без всяких букмекерских цифр, только чистое понимание футбола.`, "Прогнозы");
        push(e3, `Да, и завтра в 00:05 МСК мы прямо в эфире разберём, кто угадал характер игр и точный счёт!`, "Правила студии");
      }

      push(e4, `Тем более у нас сегодня накопилось столько спорных моментов после вчерашнего дня — руки чешутся включить замедленный повтор!`, "Анонс моментов");
      push(e1, `Обязательно доберёмся и до моментов, и до судей, и до вратарских подвигов — там действительно есть о чём поспорить.`, "Анонс моментов");
      push(e0, `И самое важное — перекинуть мостик к сегодняшнему туру, чтобы понять, кто подходит к нему на ходу, а кто на моральном спаде.`, "Мостик к туру");
      push(e3, `Погнали к первому большому блоку — итогам сыгранного игрового дня!`, "Старт");
      push(host, `Смотрим полную картину сыгранных матчей — что случилось на полях вчера.`, "Переход");
    }

    if (actIndex === 1) {
      // Разбор сыгранного дня
      push(host, `Блок «Разбор сыгранного дня». ${done0 ? `Главным событием стал матч «${done0.homeName}» — «${done0.awayName}» (${done0.hg}:${done0.ag}, ${done0.compLabel}).` : "Обсудим главные матчи минувшего тура."} Какие первые впечатления по результату?`, "Сыгранный день", { focusComp: done0?.comp, focusFixtureId: done0?.id });
      if (done0) {
        push(e0, `По «${done0.homeName}» — «${done0.awayName}» скажу прямо: счёт ${done0.hg}:${done0.ag} абсолютно отражает то, как команды распределили силы на все 90 минут.`, "Разбор игры", { focusFixtureId: done0.id });
        push(e1, `Меня удивило другое: первые полчаса соперники присматривались друг к другу, но как только темп вырос, сразу оголились зоны за спинами крайних защитников.`, "Темп игры", { focusFixtureId: done0.id });
        push(e4, `А мне показалось, что проигравшая сторона слишком рано поверила в ничью и потеряла концентрацию в опорной зоне!`, "Критика", { focusFixtureId: done0.id });
        if (done0.coachNote) {
          push(e2, `Кстати, после матча тренер прямо отметил: «${done0.coachNote}» — в раздевалке этот нерв ощущался ещё до перерыва.`, "Слова тренера");
        } else {
          push(e2, `Тренерские замены тут сыграли огромную роль: свежие игроки вышли с чётким заданием давить на уставший фланг.`, "Роль скамейки");
        }
      }
      if (done1) {
        push(host, `Переходим ко второй громкой игре дня: «${done1.homeName}» против «${done1.awayName}», итог ${done1.hg}:${done1.ag} (${done1.compLabel}).`, "Сыгранный день", { focusFixtureId: done1.id });
        push(e3, `Здесь мы увидели классический футбол характера. ${done1.hg > done1.ag ? `«${done1.homeName}»` : done1.ag > done1.hg ? `«${done1.awayName}»` : "Обе команды"} выдержал давление и показал, что умеет терпеть в тяжёлых отрезках.`, "Характер");
        push(e0, `Обратите внимание на стандарты в этой встрече — каждая подача с угла поля превращалась в панику в штрафной.`, "Стандарты");
      }
      if (done2) {
        push(e1, `И не пропустим матч «${done2.homeName}» — «${done2.awayName}» (${done2.hg}:${done2.ag}). Для турнирной дистанции такие очки потом перевешивают целые месяцы работы.`, "Итоги дня", { focusFixtureId: done2.id });
        push(e4, `Причём там обе команды заслуживали минимум по голу, а итоговые ${done2.hg}:${done2.ag} оставили болельщиков спорить до глубокой ночи.`, "Споры");
      }
      if (done3) {
        push(e2, `Добавлю коротко про «${done3.homeName}» — «${done3.awayName}» (${done3.hg}:${done3.ag}): очень добротная, взрослая игра без лишней суеты.`, "Сыгранный день");
      }
      if (fnlDone) {
        push(e3, `А в Первой лиге «${fnlDone.homeName}» и «${fnlDone.awayName}» выдали рубку со счётом ${fnlDone.hg}:${fnlDone.ag} — в ФНЛ проходных матчей не осталось вообще.`, "Сыгранный день ФНЛ", { focusComp: "fnl", focusFixtureId: fnlDone.id });
      }
      if (cupDone) {
        push(e2, `Кубковая встреча «${cupDone.homeName}» — «${cupDone.awayName}» (${cupDone.hg}:${cupDone.ag}) тоже подарила яркий сюжет и проверку резерва.`, "Кубок дня", { focusComp: "cup", focusFixtureId: cupDone.id });
      }
      push(e0, `Общий вывод по сыгранному дню такой: команды стали смелее прессинговать в начале вторых таймов, никто не хочет отсиживаться до 80-й минуты.`, "Тренд дня");
      push(e1, `И физическая готовность сейчас на виду — кто просел к 65-й минуте, тот тут же получает серию угроз у своих ворот.`, "Физика");
      push(host, `А теперь самое вкусное — ставим на паузу самые яркие и спорные эпизоды сыгранных встреч и делаем настоящий разбор моментов!`, "Переход к моментам");
    }

    if (actIndex === 2) {
      // Разбор моментов (голы, сейвы, удаления, VAR, переломные минуты!)
      push(host, `Блок «Разбор моментов»! Разбираем конкретные минуты, забитые мячи, спасения вратарей, судейские свистки и переломные эпизоды вчерашних игр.`, "Разбор моментов");
      const mList = snap.doneMatches.slice(0, 4);
      mList.forEach((dm, idx) => {
        const spA = experts[idx % experts.length];
        const spB = experts[(idx + 1) % experts.length];
        const spC = experts[(idx + 3) % experts.length];
        push(
          host,
          `Эпизод #${idx + 1}: «${dm.homeName}» — «${dm.awayName}» (${dm.hg}:${dm.ag}). Переломный момент встречи — ${dm.turningPoint}.`,
          "Разбор момента",
          { focusComp: dm.comp, focusFixtureId: dm.id }
        );
        if (dm.keyMoments.length) {
          push(
            spA,
            `Посмотрите на хронологию: ${dm.keyMoments.slice(0, 3).join("; ")}. В том эпизоде ключевую роль сыграло движение без мяча — атакующий игрок заранее ушёл из зоны видимости центрального защитника.`,
            "Голы и эпизоды",
            { focusFixtureId: dm.id }
          );
        }
        push(
          spB,
          dm.cards.length
            ? `Отдельно разберём дисциплину: ${dm.cards[0]}. На мой взгляд, фол там был на грани — арбитр принял принципиальное решение, которое полностью изменило рисунок остатка тайма.`
            : `Мне в этом моменте бросилась в глаза работа судейской бригады и VAR: всё проверили спокойно, без пятиминутных пауз, сохранив естественный темп матча.`,
          "Судейство и VAR",
          { focusFixtureId: dm.id }
        );
        push(
          spC,
          dm.savesCount > 0 || dm.hg + dm.ag <= 2
            ? `А ещё нельзя забывать о вратаре: реакция на линии после рикошета из вратарской — это чистый класс, который оставил команду в игре на решающие минуты.`
            : `И вратарям тут досталось работы: при такой плотности ударов из полуфланга выручить можно было только за счёт правильного выбора позиции на шаге вперёд.`,
          "Сейвы и оборона",
          { focusFixtureId: dm.id }
        );
        if (dm.motm) {
          push(
            experts[(idx + 2) % experts.length],
            `Не зря лучшим игроком встречи признан ${dm.motm}${dm.motmRating ? ` (оценка ${dm.motmRating})` : ""}: именно он создал остроту в решающем моменте и не выключался в прессинге.`,
            "Герой эпизода",
            { focusPlayerName: dm.motm, focusFixtureId: dm.id }
          );
        }
      });

      if (!mList.length) {
        push(e0, `Вчера матчей не было, но мы отлично помним главные моменты последних туров: ошибки при первом пасе от своих ворот под прессингом и смелые решения арбитров в штрафной.`, "Разбор моментов");
        push(e4, `Причём больше половины спорных пенальти в этом сезоне рождается из-за того, что крайний защитник в последний момент выбрасывается в подкат вместо того, чтобы встречать соперника на ногах.`, "Тактика в штрафной");
      }

      push(e1, `Главный тактический урок всех разобранных моментов прост: любая потеря концентрации при переходе из атаки в оборону на 75-й минуте карается мгновенно.`, "Итог моментов");
      push(e4, `И обратите внимание на качество вторых темпов — больше всего голов сейчас приходит не с первой подачи, а на подборе у линии штрафной!`, "Подборы");
      push(host, `Зафиксировали все детали по эпизодам. Теперь смотрим, как эти моменты отразились на турнирных таблицах и личной статистике футболистов.`, "Переход к таблице");
    }

    if (actIndex === 3) {
      // Турнирные таблицы и личная статистика
      push(host, `Четвёртый блок: турнирные таблицы и цифры сезона ${snap.season}. ${top1 ? `В РПЛ лидирует «${top1.name}» (${top1.pts} очк.)` : "В РПЛ плотная верхушка"}${top2 ? `, за ним «${top2.name}» (${top2.pts} очк.)` : ""}${top3 ? ` и «${top3.name}» (${top3.pts} очк.)` : ""}.`, "Таблица РПЛ", { focusComp: "rpl" });
      if (top1 && top2) {
        push(e2, `Посмотрите на разницу мячей: у «${top1.name}» ${top1.gf}:${top1.ga}, у «${top2.name}» ${top2.gf}:${top2.ga}. Лидер меньше позволяет создавать у своих ворот в позиционных атаках.`, "Цифры лидеров");
        push(e0, `При этом у «${top2.name}» сумасшедший характер в концовках — они умеют вырывать очки там, где другой клуб согласился бы на ничью.`, "Характер");
      }
      if (top3) {
        push(e4, `И «${top3.name}» (${top3.pts} очк.) сидит буквально в засаде — одна осечка дуэта лидеров моментально вернёт их в прямую гонку за золото.`, "Интрига");
      }
      if (bot0 && bot1) {
        push(e1, `Внизу таблицы РПЛ горячо не меньше: «${bot0.name}» (${bot0.pts} очк.) и «${bot1.name}» (${bot1.pts} очк.) бьются за каждое очко, чтобы не уйти в стыки и прямой вылет.`, "Зона вылета");
      }
      if (fnl0) {
        push(host, `Что в Первой лиге? Там лидирует «${fnl0.name}» (${fnl0.pts} очк.)${fnl1 ? `, рядом идёт «${fnl1.name}» (${fnl1.pts} очк.)` : ""}. Насколько серьёзная там гонка за РПЛ?`, "Таблица ФНЛ", { focusComp: "fnl" });
        push(e1, `В ФНЛ «${fnl0.name}» выглядит очень солидно по структуре, но календарь с дальними выездами никому не гарантирует спокойной жизни.`, "ФНЛ");
      }
      if (s0) {
        push(host, `Личная статистика: во главе гонки бомбардиров ${s0.name} («${s0.teamName}», ${s0.goals} г. + ${s0.assists} п., ср. оценка ${s0.rating}).`, "Бомбардиры", { focusPlayerName: s0.name });
        push(e0, `${s0.name} сейчас в шикарном игровом ритме — он одинаково опасен и в штрафной на опережение, и в подыгрыше на полуфланге.`, "Оценка игрока");
      }
      if (s1) {
        push(e3, `Рядом дышит ${s1.name} («${s1.teamName}», ${s1.goals} г. + ${s1.assists} асс., рейтинг ${s1.rating}). Конкуренция за звание лучшего бомбардира сезона обещает быть до последнего тура!`, "Бомбардиры", { focusPlayerName: s1.name });
      }
      if (s2) {
        push(e2, `Выделю и ${s2.name} из «${s2.teamName}» (${s2.goals}+${s2.assists}) — он выполняет огромный объём черновой работы без потери остроты у чужих ворот.`, "Статистика игрока");
      }
      if (fnlStar) {
        push(e4, `А из звёзд ФНЛ в цифрах сверкает ${fnlStar.name} («${fnlStar.teamName}», ${fnlStar.goals} г. + ${fnlStar.assists} асс.) — парень явно созрел для проверки уровнем выше.`, "Лидеры ФНЛ");
      }
      push(e3, `Кстати, по командной дисциплине и реализации стандартов разница между верхней пятёркой и серединой таблицы в этом месяце выросла почти на треть.`, "Статистика стандартов");
      push(e0, `Потому что над стандартами на тренировках сейчас работают как над полноценными игровыми комбинациями с блоками и ложными рывками.`, "Тренерская работа");
      push(host, `От таблиц и цифр переходим к трансферным разговорам и делам Сборной России.`, "Переход");
    }

    if (actIndex === 4) {
      // Инсайды, трансферы и сборная России
      push(host, `Пятый блок: трансферные слухи, зарубежный интерес к игрокам и повестка Сборной России.`, "Инсайды и сборная");
      if (snap.transfers.length) {
        const tr = snap.transfers[0];
        push(e3, `В центре обсуждений остаётся переход ${tr.playerName} («${tr.fromName}» → «${tr.toName}», ${tr.typeLabel}). По первым матчам видно, что новичок быстро вписался в игровую модель.`, "Трансферы");
      } else {
        push(e3, `Сейчас клубы работают максимально прагматично: ищут не громкие имена ради заголовков, а игроков, подходящих под конкретные требования главного тренера.`, "Рынок");
      }
      if (snap.foreignOffers.length) {
        const fo = snap.foreignOffers[0];
        push(e0, `Любопытная весть с зарубежного направления: скауты клуба «${fo.foreignClub}»${fo.foreignCountry ? ` (${fo.foreignCountry})` : ""} обратили внимание на ${fo.playerName} из «${fo.fromTeamName}».`, "Зарубежный интерес");
      }
      push(e1, `При этом по ФНЛ ситуация абсолютно трезвая: топ-клубы Европы в Первую лигу не заходят — интерес к игрокам ФНЛ из-за границы бывает крайне редким и только со стороны скромных команд из слабых лиг.`, "ФНЛ и зарубеж", { focusComp: "fnl" });
      push(e4, `И это правильно! Чтобы претендовать на серьёзный зарубежный вызов, молодому игроку ФНЛ нужно сначала либо выйти с командой в РПЛ, либо там закрепиться.`, "Реализм");
      const ntNext = snap.nationalMainNext[0];
      push(host, `Теперь про Сборную России. ${ntNext ? `Впереди матч с командой «${ntNext.opponent}» (${ntNext.date}, ${ntNext.stadium || ntNext.city || ""}).` : `В расширенном пуле основной сборной сейчас ${snap.nationalMainCount || 30} кандидатов, а в молодёжке U21 — ${snap.nationalU21Count || 24} игрока.`}`, "Сборная России", { focusComp: "national" });
      push(e0, `Штаб сборной внимательно следит за каждым туром — стабильная игра за клуб сразу открывает двери в итоговый список вызова.`, "Сборная");
      if (s0) {
        push(e2, `В нынешней форме ${s0.name} выглядит железобетонным вариантом для стартового состава сборной — его универсализм в атаке развяжет руки партнёрам.`, "Кандидат");
      }
      push(e3, `В молодёжке U21 тоже подрастает дерзкое поколение: ребята не боятся брать игру на себя и уже получают регулярные минуты в РПЛ и ФНЛ.`, "Сборная U21");
      push(e4, `Главное — беречь микроклимат и давать молодым ошибаться без страха сразу сесть на лавку на месяц.`, "Психология");
      push(e1, `И с такой конкуренцией в центре поля тренерскому штабу национальной команды в ближайшем сборе придётся поломать голову над стартовыми одиннадцатью.`, "Состав сборной");
      push(host, `А теперь самое актуальное для всех зрителей, кто не спит в эти минуты: переходим к разбору следующего тура, который стартует УЖЕ СЕГОДНЯ!`, "Переход к туру");
    }

    if (actIndex === 5) {
      // Разбор следующего тура, который будет уже сегодня!
      push(host, `Шестой блок — «Разбор следующего тура, который начинается уже сегодня»! На повестке ${todayList.length} ближайших противостояний дня. Разберём каждое по тактике, кадрам и рисунку!`, "Тур сегодня");
      const focusMatches = todayList.slice(0, 4);
      focusMatches.forEach((fm, idx) => {
        const sp1 = experts[idx % experts.length];
        const sp2 = experts[(idx + 2) % experts.length];
        const sp3 = experts[(idx + 4) % experts.length];
        push(
          host,
          `Пара #${idx + 1}: «${fm.homeName}» — «${fm.awayName}» (${fm.compLabel}, ${fm.round}, начало ${fm.matchDate} в ${fm.matchTime})${fm.derby ? " — ГЛАВНОЕ ДЕРБИ!" : ""}.`,
          "Превью матча сегодня",
          { focusComp: fm.comp, focusFixtureId: fm.id, focusTeamId: fm.homeId, focusTeamName: fm.homeName }
        );
        push(
          sp1,
          `С тактической точки зрения «${fm.homeName}» на своём поле постарается с первых минут забрать мяч и загрузить полуфланги${fm.weather ? ` (учитывая прогноз погоды: ${fm.weather})` : ""}. Для гостей ключевым станет первый пас при выходе из-под прессинга.`,
          "Тактика на сегодня",
          { focusFixtureId: fm.id }
        );
        push(
          sp2,
          `У «${fm.awayName}» хороший шанс поймать хозяев на пространстве, если они выдержат стартовые 20 минут. Плюс в таком графике огромную роль сыграет свежесть тех, кто выйдет на замену после часа игры.`,
          "Козыри гостей",
          { focusFixtureId: fm.id }
        );
        if (idx < 2) {
          push(
            sp3,
            `По составам важно следить за флангами: кто выиграет дуэли один в один на бровке, тот и получит территориальное преимущество к перерыву.`,
            "Ключевые дуэли",
            { focusFixtureId: fm.id }
          );
        }
      });

      if (tFnl && !focusMatches.some((x) => x.id === tFnl.id)) {
        push(e1, `И обратим взгляд на сегодняшнюю игру Первой лиги «${tFnl.homeName}» — «${tFnl.awayName}» (${tFnl.matchTime}): типичная битва за шесть очков с жёсткой борьбой в центре поля.`, "Матч ФНЛ сегодня", { focusComp: "fnl", focusFixtureId: tFnl.id });
      }
      push(e0, `Ещё один фактор сегодняшнего дня — эмоциональное восстановление после предыдущего тура и логистика выездов. Тем, кто только вернулся с тяжёлого перелёта, первые 15 минут всегда даются с трудом.`, "Логистика и тонус");
      push(e3, `Так что болельщикам точно не стоит опаздывать к стартовому свистку — сегодня во многих парах первые голы могут прилететь очень рано!`, "Темп старта");
      push(host, `Разобрали всю карту сегодняшнего тура. И теперь — финальный седьмой блок: каждый эксперт делится своим сценарием игры и называет предполагаемый точный счёт!`, "Переход к прогнозам");
    }

    if (actIndex === 6) {
      // Сценарии и прогнозы на счёт + закрытие
      push(host, `Седьмой блок — «Сценарии и прогнозы экспертов»! Разбираем, по какому сценарию пойдут сегодняшние игры, где будет перелом и с каким счётом они закончатся.`, "Сценарии игр");
      predictions.forEach((pr, idx) => {
        const prof = EXPERT_MAP.get(pr.expertId) || experts[idx % experts.length];
        const opp = experts[(idx + 2) % experts.length];
        push(
          host,
          `Матч «${pr.homeName}» — «${pr.awayName}» (${pr.compLabel}, ${pr.matchTime}). ${prof.shortName}, каким видится сценарий и какой счёт запишем в протокол?`,
          "Сценарий игры",
          { focusComp: pr.comp, focusFixtureId: pr.fixtureId, predictionId: pr.id }
        );
        push(
          prof,
          `Мой сценарий — «${pr.scenarioTitle}». ${pr.scenarioText} Предполагаю итоговый счёт ${pr.predictedScore}!`,
          "Предположение на счёт",
          { focusComp: pr.comp, focusFixtureId: pr.fixtureId, predictionId: pr.id }
        );
        push(
          opp,
          idx % 2 === 0
            ? `Интересная версия со счётом ${pr.predictedScore}! Я допускаю, что всё решит один мяч ближе к 80-й минуте, когда усталость защитников начнёт накапливаться.`
            : `Смелое предположение на ${pr.predictedScore}, но мне кажется, если первый тайм закончится без голов, игра пойдёт гораздо закрытее, чем ты ждёшь.`,
          "Спор в студии",
          { focusComp: pr.comp, focusFixtureId: pr.fixtureId, predictionId: pr.id }
        );
      });

      if (t0) {
        push(e4, `Вообще от сегодняшнего дня жду футбола без оглядки на осторожность — болельщики приходят на стадионы за эмоциями, голами и развязками на последних минутах.`, "Ожидания дня");
      }
      push(e0, `Договорились: все сценарии и точные счета зафиксированы, завтра ночью проверим каждого без скидок!`, "Фиксация прогнозов");
      push(e1, `И будем внимательно следить за ключевыми моментами сегодняшнего тура — уверен, материала для завтрашнего разбора снова хватит с запасом.`, "Ожидания");
      push(e2, `Пусть все команды покажут чистый, честный футбол и обойдутся без травм.`, "Пожелание");
      push(e3, `Тем более интрига и в РПЛ, и в Первой лиге, и в Кубке закручена так, как мы все любим.`, "Итог");
      push(host, `Друзья, наш почти 15-минутный ночной выпуск подходит к завершению. Мы разобрали вчерашний день и его главные моменты, таблицы, игроков, трансферы, Сборную, сегодняшний тур и собрали все прогнозы экспертов!`, "Закрытие");
      push(host, `Спасибо ${e0.shortName}, ${e1.shortName}, ${e2.shortName}, ${e3.shortName} и ${e4.shortName} за честный, живой разговор! А вам, зрители «Матч ТВ» — удачного футбольного дня. Напоминаем: завтра в 00:01 МСК выйдет новая уникальная афиша, а в 00:05 МСК — старт эфира. До встречи!`, "Закрытие");
    }

    return out;
  }

  function calibrateAndAssembleShow(
    rawActsLines: any[][],
    host: MatchTvExpertProfile,
    experts: MatchTvExpertProfile[],
    cast: MatchTvExpertProfile[],
    snap: ReturnType<typeof collectStudioSnapshot>,
    predictions: MatchTvExpertPrediction[],
    settledPrevSummary: MatchTvEpisode["settledPrevSummary"],
    themeSpec: { theme: MatchTvThemeSpec; posterHeadline: string; posterPreviewText: string },
    generatedBy: "ai" | "hybrid" | "engine",
    episodeId: string,
    episodeNumber: number,
    dateStr: string,
    airStartedAt: number,
    posterPublishedAt: number
  ): MatchTvEpisode {
    const actsCopy = rawActsLines.map((arr) => [...arr]);
    const validCastIds = new Set(cast.map((c) => c.id));
    const countReplicas = () => actsCopy.reduce((s, a) => s + a.length, 0);

    // Добираем осмысленные реплики до гарантированного коридора 115–150 реплик (цель ~126–134)
    const extraPool = (actIdx: number, iter: number) => {
      const top1 = snap.rplLeaders[0]?.name || "лидера РПЛ";
      const top2 = snap.rplLeaders[1]?.name || "соперника сверху";
      const m0 = snap.doneMatches[0];
      const u0 = snap.todayMatches[0] || snap.upcomingMatches[0];
      const sc0 = snap.topScorers[0]?.name || "главного бомбардира";
      const exA = experts[iter % experts.length];
      const exB = experts[(iter + 1) % experts.length];

      const bank: Record<number, Array<{ speakerId: string; text: string; topicTag: string }>> = {
        0: [
          { speakerId: exA.id, text: `Между прочим, ночная афиша у нас сегодня вышла в точку — болельщики весь день обсуждали, оправдают ли фавориты статус на поле.`, topicTag: "Тема дня" },
          { speakerId: exB.id, text: `И важно, что мы сразу проверяем свои прогнозы: в студии невозможно просто поболтать и забыть — цифры и счёт на табло всё расставляют по местам.`, topicTag: "Ответственность" },
          { speakerId: host.id, text: `Именно в этом и суть ночного разговора: честная оценка без громких клише и дежурных комплиментов.`, topicTag: "Формат" },
        ],
        1: [
          { speakerId: exA.id, text: `Кстати, по вчерашнему игровому дню хорошо заметно, как прибавили команды в прессинге после потери мяча на чужой половине.`, topicTag: "Прессинг" },
          { speakerId: exB.id, text: `Поддержу ${exA.shortName}: даже середняки сейчас не боятся высоко встречать ${top1} и ${top2}, навязывая борьбу на каждом метре.`, topicTag: "Смелость" },
          { speakerId: host.id, text: m0 ? `И в игре «${m0.homeName}» — «${m0.awayName}» это как раз чувствовалось на каждом отрезке встречи.` : `Именно за счёт смелости плотность результатов в туре такая высокая.`, topicTag: "Итоги дня" },
        ],
        2: [
          { speakerId: exA.id, text: `Когда разбираешь моменты в замедленном повторе, особенно видна работа крайних защитников при передачах за спину — полшага опоздания решают всё.`, topicTag: "Анатомия момента" },
          { speakerId: exB.id, text: `Плюс работа вратарей на стандартах: в двух эпизодах дня именно уверенный выход кипера на кулаках снял потенциальный гол.`, topicTag: "Игра вратарей" },
          { speakerId: experts[2].id, text: `А по линии VAR приятно отметить, что спорные офсайды и стыки в штрафной всё чаще трактуются последовательно и понятно болельщикам.`, topicTag: "VAR и судейство" },
        ],
        3: [
          { speakerId: exA.id, text: `Если взглянуть на плотность в таблице, одна победная серия из трёх матчей способна поднять клуб сразу на четыре-пять строчек вверх.`, topicTag: "Таблица" },
          { speakerId: exB.id, text: `И у ${sc0} сейчас идеальная химия с партнёрами по линии атаки — почти каждое открывание за спину находит своевременный пас.`, topicTag: "Личная статистика" },
          { speakerId: experts[4].id, text: `Кроме голов нельзя недооценивать статистику отборов и перехватов в опорной зоне — без этого ни один атакующий лидер не раскроется.`, topicTag: "Баланс" },
        ],
        4: [
          { speakerId: exA.id, text: `На трансферном рынке клубы всё тщательнее смотрят на характер новичка: важно не просто усилить обойму, а не разрушить баланс в коллективе.`, topicTag: "Селекция" },
          { speakerId: exB.id, text: `И здорово, что в сборной России и молодёжке U21 сейчас реальная ротация по спортивному принципу — кто сильнее на поле сегодня, тот и играет.`, topicTag: "Сборная" },
          { speakerId: host.id, text: `Будем следить за ближайшими списками вызова — конкуренция там сейчас максимально живая.`, topicTag: "Сборная" },
        ],
        5: [
          { speakerId: exA.id, text: u0 ? `Перед сегодняшним матчем «${u0.homeName}» — «${u0.awayName}» многое решит настрой на первые пятнадцать минут: кто захватит подборы, тот задаст темп.` : `Перед сегодняшним туром главное внимание на стартовые 15 минут — там часто ломается предматчевый план гостей.`, topicTag: "Сегодняшний тур" },
          { speakerId: exB.id, text: `И тренерам сегодня предстоит тонко управлять заменами во втором тайме — при плотном календаре свежая группа атаки решает исход на 75–90-й минутах.`, topicTag: "Замены сегодня" },
          { speakerId: experts[3].id, text: `Плюс стандартные положения: в играх равных соперников один качественно разыгранный угловой часто стоит целой победной серии.`, topicTag: "Стандарты сегодня" },
        ],
        6: [
          { speakerId: exA.id, text: `Ещё раз: мои предположения на счёт строятся не на угадайке, а на реальной форме звеньев и психологии раздевалок перед сегодняшним туром.`, topicTag: "Логика прогноза" },
          { speakerId: exB.id, text: `А я всё равно жду хотя бы одного громкого сюрприза сегодня — без них российский футбол не был бы таким притягательным!`, topicTag: "Ожидания" },
        ],
      };
      const arr = bank[actIdx] || [];
      return arr[iter % arr.length];
    };

    let guard = 0;
    while (countReplicas() < Math.max(TARGET_MIN_REPLICAS + 8, 125) && guard < 60) {
      const aIdx = guard % 7;
      const cand = extraPool(aIdx, Math.floor(guard / 7));
      if (cand && !actsCopy[aIdx].some((x) => x.text === cand.text)) {
        const pos = Math.max(1, actsCopy[aIdx].length - 1);
        actsCopy[aIdx].splice(pos, 0, { ...cand });
      } else {
        const exA = experts[guard % experts.length];
        const exB = experts[(guard + 2) % experts.length];
        const club = snap.rplLeaders[guard % Math.max(1, snap.rplLeaders.length)]?.name || "команды верхней части таблицы";
        const u0 = snap.todayMatches[guard % Math.max(1, snap.todayMatches.length)] || snap.upcomingMatches[0];
        const synth =
          guard % 2 === 0
            ? `${exB.shortName}, соглашусь в главном, но у «${club}» в ближайшем отрезке решающим станет не столько владение мячом, сколько дисциплина при возвращении назад.`
            : u0
              ? `И добавлю про сегодняшнюю пару «${u0.homeName}» — «${u0.awayName}»: если первый гол случится до перерыва, сценарий второй половины получится максимально открытым и нервным.`
              : `Именно мелкие детали в единоборствах и концовках таймов отличают претендентов на медали от крепких середняков.`;
        const pos = Math.max(1, actsCopy[aIdx].length - 1);
        actsCopy[aIdx].splice(pos, 0, { speakerId: exA.id, text: synth, topicTag: "Дискуссия" });
      }
      guard++;
    }

    // Если вдруг превысили 150 реплик (например, из ИИ пришло слишком много) — аккуратно подрезаем лишние второстепенные реплики
    while (countReplicas() > TARGET_MAX_REPLICAS) {
      let longestIdx = 0;
      for (let i = 1; i < actsCopy.length; i++) {
        if (actsCopy[i].length > actsCopy[longestIdx].length) longestIdx = i;
      }
      if (actsCopy[longestIdx].length <= 12) break;
      actsCopy[longestIdx].splice(actsCopy[longestIdx].length - 2, 1);
    }

    const flatLines: MatchTvShowLine[] = [];
    const actsMeta: MatchTvShowAct[] = [];
    let cursorSec = 0;
    let lineIdx = 0;

    for (let aIdx = 0; aIdx < 7; aIdx++) {
      const aDef = ACT_DEFS[aIdx];
      const actStart = cursorSec;
      const arr = actsCopy[aIdx] || [];
      for (const raw of arr) {
        const spId = validCastIds.has(raw.speakerId) ? raw.speakerId : cast[lineIdx % cast.length].id;
        const prof = EXPERT_MAP.get(spId) || host;
        const dur = estimateReplicaSec(raw.text);
        flatLines.push({
          id: `tvl_${episodeId}_${lineIdx}`,
          index: lineIdx,
          actIndex: aIdx,
          actTitle: aDef.title,
          speakerId: prof.id,
          speakerName: prof.name,
          speakerRole: prof.roleTitle,
          speakerBadge: prof.badge,
          accent: prof.accent,
          text: String(raw.text || "").trim(),
          topicTag: String(raw.topicTag || aDef.title),
          focusComp: raw.focusComp,
          focusTeamId: raw.focusTeamId,
          focusTeamName: raw.focusTeamName,
          focusPlayerId: raw.focusPlayerId,
          focusPlayerName: raw.focusPlayerName,
          focusFixtureId: raw.focusFixtureId,
          predictionId: raw.predictionId,
          durationSec: dur,
          startSec: cursorSec,
          endSec: cursorSec + dur,
        });
        cursorSec += dur;
        lineIdx++;
      }
      actsMeta.push({
        actIndex: aIdx,
        title: aDef.title,
        subtitle: aDef.subtitle,
        startSec: actStart,
        endSec: cursorSec,
        replicaCount: arr.length,
      });
    }

    // Калибруем итоговый хронометраж строго в 10–15 минут (660–885 сек)
    if (cursorSec < TARGET_MIN_SEC || cursorSec > TARGET_MAX_SEC) {
      const target = cursorSec < TARGET_MIN_SEC ? 750 : 845;
      const scale = target / Math.max(1, cursorSec);
      let c = 0;
      for (const ln of flatLines) {
        const newDur = Math.max(4, Math.min(10, Math.round(ln.durationSec * scale)));
        ln.durationSec = newDur;
        ln.startSec = c;
        ln.endSec = c + newDur;
        c += newDur;
      }
      cursorSec = c;
      for (const act of actsMeta) {
        const actLines = flatLines.filter((x) => x.actIndex === act.actIndex);
        if (actLines.length) {
          act.startSec = actLines[0].startSec;
          act.endSec = actLines[actLines.length - 1].endSec;
        }
      }
    }

    const highlights: string[] = [
      themeSpec.theme.dedicationTitle,
      snap.doneMatches[0]
        ? `Разбор сыгранного: «${snap.doneMatches[0].homeName}» — «${snap.doneMatches[0].awayName}» (${snap.doneMatches[0].hg}:${snap.doneMatches[0].ag})`
        : "Разбор ключевых эпизодов тура и судейских решений",
      (snap.todayMatches[0] || snap.upcomingMatches[0])
        ? `Сегодняшний тур: «${(snap.todayMatches[0] || snap.upcomingMatches[0]).homeName}» — «${(snap.todayMatches[0] || snap.upcomingMatches[0]).awayName}»`
        : "Превью ближайшего тура",
      `Сценарии и прогнозы точного счёта: ${predictions.length} пар(ы) дня`,
    ];

    const todayMatchesPreview = (snap.todayMatches.length ? snap.todayMatches : snap.upcomingMatches)
      .slice(0, 6)
      .map((m) => ({
        id: m.id,
        compLabel: m.compLabel,
        pair: `${m.homeName} — ${m.awayName}`,
        time: `${m.matchDate} ${m.matchTime}`,
        round: m.round,
      }));

    const playedMomentsPreview = snap.doneMatches.slice(0, 4).map((m) => ({
      fixtureId: m.id,
      pair: `${m.homeName} — ${m.awayName}`,
      score: `${m.hg}:${m.ag}`,
      keyMoments: m.keyMoments.slice(0, 3),
    }));

    return {
      id: episodeId,
      episodeNumber,
      dateStr,
      dateLabelRu: ctx.ruDateStr(dateStr),
      season: snap.season,
      title: `«Ночной разбор» на Матч ТВ · Выпуск №${episodeNumber}`,
      subtitle: `${themeSpec.theme.dedicationTitle} · ${flatLines.length} реплик (${Math.floor(cursorSec / 60)} мин ${String(cursorSec % 60).padStart(2, "0")} сек)`,
      theme: themeSpec.theme,
      posterHeadline: themeSpec.posterHeadline,
      posterPreviewText: themeSpec.posterPreviewText,
      posterPublishedAt,
      scheduledStartLabel: "00:05 МСК",
      createdAt: Date.now(),
      airStartedAt,
      durationSec: cursorSec,
      replicaCount: flatLines.length,
      avgSecPerReplica: Math.round((cursorSec / Math.max(1, flatLines.length)) * 10) / 10,
      generatedBy,
      hostId: host.id,
      panelIds: experts.map((x) => x.id),
      cast,
      acts: actsMeta,
      lines: flatLines,
      predictions,
      settledPrevSummary,
      highlights,
      todayMatchesPreview,
      playedMomentsPreview,
      snapshotMeta: {
        doneMatchesCount: snap.doneMatches.length,
        todayMatchesCount: snap.todayMatches.length,
        upcomingMatchesCount: snap.upcomingMatches.length,
        transfersCount: snap.transfers.length,
        rplLeader: snap.rplLeaders[0]?.name,
        fnlLeader: snap.fnlLeaders[0]?.name,
        topScorer: snap.topScorers[0]?.name,
      },
    };
  }

  async function generateActWithAi(
    actIndex: number,
    host: MatchTvExpertProfile,
    experts: MatchTvExpertProfile[],
    snap: ReturnType<typeof collectStudioSnapshot>,
    predictions: MatchTvExpertPrediction[],
    settledPrev: MatchTvEpisode["settledPrevSummary"],
    theme: MatchTvThemeSpec
  ): Promise<any[] | null> {
    const aDef = ACT_DEFS[actIndex];
    const castProfiles = [host, ...experts]
      .map((p) => `- ${p.id} (${p.name}, ${p.badge}): ${p.specialty}. Характер прогнозов: ${p.forecastStyle}`)
      .join("\n");

    let contextData = "";
    if (actIndex === 0) {
      contextData = JSON.stringify({
        dateStr: snap.dateStr,
        theme: theme.dedicationTitle,
        settledPrevPredictions: settledPrev.slice(0, 5),
      });
    } else if (actIndex === 1) {
      contextData = JSON.stringify({
        playedDayMatches: snap.doneMatches.slice(0, 6).map((m) => ({
          pair: `${m.homeName} — ${m.awayName}`,
          score: `${m.hg}:${m.ag}`,
          comp: m.compLabel,
          coachNote: m.coachNote,
        })),
      });
    } else if (actIndex === 2) {
      contextData = JSON.stringify({
        momentsToBreakDown: snap.doneMatches.slice(0, 4).map((m) => ({
          pair: `${m.homeName} — ${m.awayName}`,
          score: `${m.hg}:${m.ag}`,
          turningPoint: m.turningPoint,
          keyMoments: m.keyMoments,
          cards: m.cards,
          motm: m.motm,
          motmRating: m.motmRating,
        })),
      });
    } else if (actIndex === 3) {
      contextData = JSON.stringify({
        rplTop: snap.rplLeaders,
        rplBottom: snap.rplBottom,
        fnlTop: snap.fnlLeaders,
        topScorers: snap.topScorers,
        fnlStars: snap.topFnlStars,
      });
    } else if (actIndex === 4) {
      contextData = JSON.stringify({
        transfers: snap.transfers,
        foreignOffers: snap.foreignOffers,
        nationalMainNext: snap.nationalMainNext,
        nationalU21Next: snap.nationalU21Next,
        ruleNote: "В ФНЛ зарубежные топ-клубы не заходят — только редкие скромные клубы и слабые лиги.",
      });
    } else if (actIndex === 5) {
      contextData = JSON.stringify({
        todayFixtures: (snap.todayMatches.length ? snap.todayMatches : snap.upcomingMatches).slice(0, 6).map((m) => ({
          pair: `${m.homeName} — ${m.awayName}`,
          comp: m.compLabel,
          round: m.round,
          date: m.matchDate,
          time: m.matchTime,
          derby: m.derby,
          weather: m.weather,
        })),
      });
    } else {
      contextData = JSON.stringify({
        expertScoreForecasts: predictions.map((p) => ({
          id: p.id,
          expertId: p.expertId,
          expertName: p.expertName,
          match: `${p.homeName} — ${p.awayName}`,
          comp: p.compLabel,
          predictedScore: p.predictedScore,
          scenarioTitle: p.scenarioTitle,
          scenarioText: p.scenarioText,
        })),
      });
    }

    const sys = `Ты — сценарист ночной футбольной программы «Ночной разбор» на российском телеканале «Матч ТВ» (афиша в 00:01 МСК, старт программы в 00:05 МСК).
Пиши живым разговорным русским языком, как настоящие российские футбольные эксперты в телестудии: глубокий разбор моментов, споры, конкретные минуты и факты, уважение к переданным данным.
СТРОГО ЗАПРЕЩЕНО упоминать букмекерские коэффициенты, деньги, суммы ставок в рублях или кэфы — речь только о футболе, сценариях развития игры и предположениях точного счёта! Отвечай строго в JSON.`;

    const prompt = `Напиши сценарий Блока ${actIndex + 1}/7: «${aDef.title}» (${aDef.subtitle}).
Участники в студии (используй ТОЛЬКО их speakerId):
${castProfiles}

Данные реального дня и сезона:
${contextData}

Требования:
- Верни JSON-объект { "lines": [ { "speakerId": "...", "text": "...", "topicTag": "...", "predictionId": "..." } ] }.
- Ровно 17–20 содержательных реплик в этом блоке (каждая 14–28 слов, живые диалоги и споры экспертов друг с другом по именам).
- Ведущий (${host.id}) ведёт тему, эксперты подробно разбирают моменты, игроков, таблицы, сегодняшний тур и прогнозы.
${actIndex === 6 ? "- Обязательно обсуди КАЖДЫЙ прогноз из expertScoreForecasts (сценарий игры и предполагаемый точный счёт без коэффициентов и денег) с указанием predictionId!" : ""}`;

    try {
      const parsed = await ctx.llmJSON(sys, prompt, {
        json: true,
        task: `matchtv_show_act_${actIndex + 1}`,
        max: 4800,
      });
      const lines = Array.isArray(parsed?.lines) ? parsed.lines : Array.isArray(parsed) ? parsed : null;
      if (!lines || lines.length < 12) return null;
      const validIds = new Set([host.id, ...experts.map((e) => e.id)]);
      return lines
        .filter((l: any) => l && typeof l.text === "string" && l.text.trim().length > 10)
        .map((l: any, idx: number) => ({
          speakerId: validIds.has(String(l.speakerId)) ? String(l.speakerId) : idx === 0 ? host.id : experts[idx % experts.length].id,
          text: String(l.text).trim(),
          topicTag: String(l.topicTag || aDef.title).slice(0, 60),
          predictionId: l.predictionId ? String(l.predictionId) : undefined,
        }));
    } catch {
      return null;
    }
  }

  async function renderShowPosterPng(episode: MatchTvEpisode): Promise<Buffer | undefined> {
    if (!ctx.renderSvgToPngBuffer) return undefined;
    const th = episode.theme;
    const min = Math.floor(episode.durationSec / 60);
    const sec = episode.durationSec % 60;

    // Уникальные декоративные геометрии зависят от episodeNumber и темы — каждая афиша неповторима
    const motifShift = (episode.episodeNumber * 73) % 240;
    const castChips = episode.cast.map((c, idx) => {
      const x = 64 + idx * 179;
      return `
        <rect x="${x}" y="256" width="168" height="44" rx="10" fill="rgba(15,23,42,0.85)" stroke="${c.accent}" stroke-width="1.6"/>
        <circle cx="${x + 22}" cy="278" r="12" fill="${c.accent}"/>
        <text x="${x + 22}" y="282" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800" font-family="Liberation Sans">${ctx.esc(c.initials)}</text>
        <text x="${x + 42}" y="283" fill="#f8fafc" font-size="14" font-weight="700" font-family="Liberation Sans">${ctx.esc(c.shortName)}</text>
      `;
    }).join("");

    const playedCards = (episode.playedMomentsPreview || []).slice(0, 3).map((m, i) => {
      const y = 376 + i * 58;
      return `
        <rect x="64" y="${y}" width="516" height="50" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)"/>
        <text x="80" y="${y + 22}" fill="#ffffff" font-size="15" font-weight="700" font-family="Liberation Sans">${ctx.esc(m.pair.slice(0, 34))}</text>
        <text x="562" y="${y + 22}" text-anchor="end" fill="${th.accentSecondary}" font-size="16" font-weight="800" font-family="JetBrains Mono">${ctx.esc(m.score)}</text>
        <text x="80" y="${y + 40}" fill="#94a3b8" font-size="12" font-weight="500" font-family="Liberation Sans">${ctx.esc((m.keyMoments[0] || "Разбор ключевого эпизода").slice(0, 62))}</text>
      `;
    }).join("");

    const forecastCards = (episode.predictions || []).slice(0, 3).map((p, i) => {
      const y = 376 + i * 58;
      return `
        <rect x="610" y="${y}" width="526" height="50" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)"/>
        <text x="626" y="${y + 22}" fill="${th.accentPrimary}" font-size="14" font-weight="700" font-family="Liberation Sans">${ctx.esc(p.expertName)}:</text>
        <text x="730" y="${y + 22}" fill="#f8fafc" font-size="14" font-weight="600" font-family="Liberation Sans">${ctx.esc(`${p.homeName} — ${p.awayName}`.slice(0, 29))}</text>
        <text x="1118" y="${y + 22}" text-anchor="end" fill="#fde047" font-size="16" font-weight="800" font-family="JetBrains Mono">${ctx.esc(p.predictedScore)}</text>
        <text x="626" y="${y + 40}" fill="#cbd5e1" font-size="12" font-weight="500" font-family="Liberation Sans">${ctx.esc(p.scenarioTitle.slice(0, 62))}</text>
      `;
    }).join("");

    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${th.bgStart}"/>
      <stop offset="55%" stop-color="${th.bgMid}"/>
      <stop offset="100%" stop-color="${th.bgEnd}"/>
    </linearGradient>
    <linearGradient id="goldBar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${th.accentPrimary}"/>
      <stop offset="100%" stop-color="${th.accentSecondary}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#bg)"/>
  <circle cx="${960 + (motifShift % 120)}" cy="120" r="260" fill="${th.accentPrimary}" opacity="0.13"/>
  <circle cx="${160 + (motifShift % 90)}" cy="580" r="240" fill="${th.accentSecondary}" opacity="0.10"/>
  <rect x="0" y="0" width="1200" height="6" fill="url(#goldBar)"/>

  <rect x="64" y="40" width="214" height="38" rx="8" fill="${th.badgeBg}"/>
  <text x="171" y="65" text-anchor="middle" fill="#ffffff" font-size="16" font-weight="800" font-family="Liberation Sans">МАТЧ ТВ · АФИША 00:01</text>

  <rect x="292" y="40" width="248" height="38" rx="8" fill="rgba(255,255,255,0.09)" stroke="${th.accentSecondary}" stroke-width="1.4"/>
  <text x="416" y="65" text-anchor="middle" fill="#fde047" font-size="15" font-weight="800" font-family="Liberation Sans">СТАРТ ЭФИРА: 00:05 МСК</text>

  <text x="1136" y="65" text-anchor="end" fill="#e2e8f0" font-size="17" font-weight="700" font-family="Liberation Sans">ВЫПУСК №${episode.episodeNumber} · ${ctx.esc(episode.dateLabelRu)}</text>

  <text x="64" y="114" fill="${th.accentSecondary}" font-size="14" font-weight="800" font-family="Liberation Sans">${ctx.esc(th.tagline)}</text>
  <text x="64" y="160" fill="#ffffff" font-size="38" font-weight="800" font-family="Liberation Sans">НОЧНОЙ РАЗБОР</text>
  <text x="64" y="196" fill="#f8fafc" font-size="21" font-weight="700" font-family="Liberation Sans">${ctx.esc(th.dedicationTitle.slice(0, 78))}</text>
  <text x="64" y="226" fill="#94a3b8" font-size="16" font-weight="500" font-family="Liberation Sans">${ctx.esc(th.dedicationSubtitle.slice(0, 92))}</text>

  ${castChips}

  <text x="64" y="356" fill="${th.accentSecondary}" font-size="14" font-weight="800" font-family="Liberation Sans">СЫГРАННЫЙ ДЕНЬ И МОМЕНТЫ</text>
  ${playedCards || `<rect x="64" y="376" width="516" height="50" rx="10" fill="rgba(255,255,255,0.05)"/><text x="80" y="406" fill="#cbd5e1" font-size="15" font-family="Liberation Sans">Большой тактический разбор эпизодов и голов</text>`}

  <text x="610" y="356" fill="${th.accentPrimary}" font-size="14" font-weight="800" font-family="Liberation Sans">ТУР СЕГОДНЯ · ПРОГНОЗЫ НА СЧЁТ</text>
  ${forecastCards || `<rect x="610" y="376" width="526" height="50" rx="10" fill="rgba(255,255,255,0.05)"/><text x="626" y="406" fill="#cbd5e1" font-size="15" font-family="Liberation Sans">Сценарии ближайшего игрового дня и точные счета</text>`}

  <rect x="64" y="572" width="1072" height="58" rx="12" fill="rgba(15,23,42,0.85)" stroke="rgba(255,255,255,0.16)"/>
  <text x="86" y="607" fill="#ffffff" font-size="17" font-weight="700" font-family="Liberation Sans">⏱ ${min} мин ${String(sec).padStart(2, "0")} сек · 💬 ${episode.replicaCount} реплик в 7 блоках · В эфире на сайте и в Telegram в 00:05 МСК</text>
</svg>`;

    return await ctx.renderSvgToPngBuffer(svg, 1800);
  }

  function buildPosterPreviewTelegramHtml(episode: MatchTvEpisode): string {
    const min = Math.floor(episode.durationSec / 60);
    const sec = episode.durationSec % 60;
    const lines: string[] = [
      `🎬 <b>АФИША «МАТЧ ТВ» · 00:01 МСК (Выпуск №${episode.episodeNumber})</b>`,
      `✨ <b>${ctx.esc(episode.theme.dedicationTitle)}</b>`,
      `<i>${ctx.esc(episode.theme.dedicationSubtitle)}</i>`,
      "",
      `⏰ <b>Старт самой программы: в 00:05 МСК</b> (${episode.replicaCount} реплик · ${min} мин ${String(sec).padStart(2, "0")} сек · 7 блоков)`,
      `🎙 <b>В студии:</b> ${ctx.esc(episode.cast.map((c) => c.name).join(", "))}`,
      "",
      `📌 <b>Что разберём в 00:05:</b>`,
      `• Разбор сыгранного дня и покадровый анализ ключевых моментов (голы, сейвы, VAR)`,
      `• Таблицы, статистика, трансферы и Сборная России`,
      `• Разбор следующего тура (матчи уже сегодня!) и сценарии экспертов со счётом`,
    ];
    if (episode.todayMatchesPreview.length) {
      lines.push("", `⚽ <b>Главные вывески сегодняшнего дня:</b>`);
      for (const m of episode.todayMatchesPreview.slice(0, 4)) {
        lines.push(`• ${ctx.esc(m.pair)} (${ctx.esc(m.compLabel)} · ${ctx.esc(m.time)})`);
      }
    }
    const siteUrl = String(ctx.getDb()?.settings?.siteUrl || "").trim().replace(/\/+$/, "");
    if (siteUrl) {
      lines.push("", `📺 Прямая студия откроется в 00:05 МСК: ${ctx.esc(siteUrl)}/#/tv`);
    }
    return lines.join("\n").trim();
  }

  function buildActTelegramHtml(episode: MatchTvEpisode, actIndex: number): string {
    const act = episode.acts[actIndex];
    const lines = episode.lines.filter((l) => l.actIndex === actIndex);
    const out: string[] = [
      `📺 <b>МАТЧ ТВ · «НОЧНОЙ РАЗБОР» (Выпуск №${episode.episodeNumber})</b>`,
      `🎬 <b>Блок ${actIndex + 1}/7: ${ctx.esc(act?.title || "")}</b>`,
      "",
    ];
    const step = lines.length > 12 ? 2 : 1;
    for (let i = 0; i < lines.length; i += step) {
      const ln = lines[i];
      out.push(`🎙 <b>${ctx.esc(ln.speakerName)}:</b> «${ctx.esc(ln.text)}»`);
    }
    if (actIndex === 6 && episode.predictions.length) {
      out.push("", `🔮 <b>Предположения и прогнозы счёта на сегодня:</b>`);
      for (const p of episode.predictions) {
        out.push(`• <b>${ctx.esc(p.expertName)}:</b> ${ctx.esc(p.homeName)} — ${ctx.esc(p.awayName)} → <b>${ctx.esc(p.predictedScore)}</b> (${ctx.esc(p.scenarioTitle)})`);
      }
    }
    const siteUrl = String(ctx.getDb()?.settings?.siteUrl || "").trim().replace(/\/+$/, "");
    if (siteUrl) {
      out.push("", `🔴 Полная стенограмма (${episode.replicaCount} реплик): ${ctx.esc(siteUrl)}/#/tv`);
    }
    return out.join("\n").trim();
  }

  async function deliverPoster0001ToTelegram(episode: MatchTvEpisode) {
    if (process.env.NODE_ENV === "test") return;
    if (ctx.isTelegramNightlyShowEnabled && !ctx.isTelegramNightlyShowEnabled()) return;
    if (!ctx.deliverShowToTelegram) return;

    const poster = await renderShowPosterPng(episode).catch(() => undefined);
    const html = buildPosterPreviewTelegramHtml(episode);
    await ctx.deliverShowToTelegram({
      episode,
      posterBuffer: poster,
      kind: "nightly_show_poster_0001",
      textHtml: html,
      captionHtml: `🎬 <b>АФИША МАТЧ ТВ · 00:01 МСК</b> — «Ночной разбор» №${episode.episodeNumber}\n⏰ Старт эфира в <b>00:05 МСК</b> · ${episode.replicaCount} реплик`,
    });
  }

  function scheduleTelegramPacedBroadcast0005(episode: MatchTvEpisode) {
    if (process.env.NODE_ENV === "test") return;
    if (ctx.isTelegramNightlyShowEnabled && !ctx.isTelegramNightlyShowEnabled()) return;
    if (!ctx.deliverShowToTelegram) return;

    for (const t of activeTelegramTimers) clearTimeout(t);
    activeTelegramTimers = [];

    const startMsg = [
      `🔴 <b>В ЭФИРЕ «МАТЧ ТВ» · 00:05 МСК — СТАРТ ПРОГРАММЫ!</b>`,
      `📺 <b>${ctx.esc(episode.title)}</b>`,
      `✨ ${ctx.esc(episode.theme.dedicationTitle)}`,
      `⏱ Длительность: <b>${Math.floor(episode.durationSec / 60)} мин ${String(episode.durationSec % 60).padStart(2, "0")} сек</b> · <b>${episode.replicaCount} реплик</b> в 7 блоках`,
    ].join("\n");

    void ctx.deliverShowToTelegram({
      episode,
      kind: "nightly_show_start_0005",
      textHtml: startMsg,
    });

    for (let aIdx = 0; aIdx < episode.acts.length; aIdx++) {
      const act = episode.acts[aIdx];
      const delayMs = aIdx === 0 ? 10_000 : Math.max(25_000, Math.round(act.startSec * 1000));
      const timer = setTimeout(() => {
        if (ctx.isTelegramNightlyShowEnabled && !ctx.isTelegramNightlyShowEnabled()) return;
        const html = buildActTelegramHtml(episode, aIdx);
        void ctx.deliverShowToTelegram?.({
          episode,
          actIndex: aIdx,
          kind: `nightly_show_act_${aIdx + 1}`,
          textHtml: html,
        });
      }, delayMs);
      timer.unref?.();
      activeTelegramTimers.push(timer);
    }
  }

  async function generateEpisode(opts?: {
    dateStr?: string;
    force?: boolean;
    useAi?: boolean;
    airLive?: boolean;
    publishPosterTelegram?: boolean;
    publishShowTelegram?: boolean;
  }): Promise<MatchTvEpisode> {
    if (generationInflight && !opts?.force) return generationInflight;

    const task = (async () => {
      const store = ensureStore();
      const dateStr = opts?.dateStr && /^\d{4}-\d{2}-\d{2}$/.test(opts.dateStr)
        ? opts.dateStr
        : ctx.nowMskParts().dateStr;

      if (!opts?.force) {
        const existing = store.episodes.find((ep) => ep.dateStr === dateStr);
        if (existing) return existing;
      }

      const settledPrevSummary = settlePendingPredictions();
      const snap = collectStudioSnapshot(dateStr);
      const episodeNumber = (store.episodes[0]?.episodeNumber || 0) + 1;
      const episodeId = `mtv_${dateStr.replace(/-/g, "")}_${episodeNumber}`;
      const { host, experts, cast } = buildDailyPanelCast(dateStr + (opts?.force ? `::${Date.now()}` : ""));
      const themeSpec = pickUniqueDailyTheme(dateStr, episodeNumber, snap);
      const predictions = buildEpisodePredictions(episodeId, dateStr, experts, snap);

      const useAi = opts?.useAi !== false && ctx.hasLlmKeys();
      let aiActsCount = 0;
      const actsRawLines: any[][] = [];

      if (useAi) {
        try {
          await ctx.runWithAiCtx(8, async () => {
            for (let aIdx = 0; aIdx < 7; aIdx++) {
              const aiRes = await generateActWithAi(aIdx, host, experts, snap, predictions, settledPrevSummary, themeSpec.theme);
              if (aiRes && aiRes.length >= 14) {
                actsRawLines[aIdx] = aiRes;
                aiActsCount++;
              } else {
                actsRawLines[aIdx] = buildDeterministicActLines(aIdx, host, experts, snap, predictions, settledPrevSummary, themeSpec.theme);
              }
            }
          });
        } catch {
          for (let aIdx = 0; aIdx < 7; aIdx++) {
            if (!actsRawLines[aIdx]) {
              actsRawLines[aIdx] = buildDeterministicActLines(aIdx, host, experts, snap, predictions, settledPrevSummary, themeSpec.theme);
            }
          }
        }
      } else {
        for (let aIdx = 0; aIdx < 7; aIdx++) {
          actsRawLines[aIdx] = buildDeterministicActLines(aIdx, host, experts, snap, predictions, settledPrevSummary, themeSpec.theme);
        }
      }

      const generatedBy: MatchTvEpisode["generatedBy"] =
        aiActsCount === 7 ? "ai" : aiActsCount > 0 ? "hybrid" : "engine";

      const airStartedAt = opts?.airLive ? Date.now() : 0;
      const posterPublishedAt = Date.now();
      const episode = calibrateAndAssembleShow(
        actsRawLines,
        host,
        experts,
        cast,
        snap,
        predictions,
        settledPrevSummary,
        themeSpec,
        generatedBy,
        episodeId,
        episodeNumber,
        dateStr,
        airStartedAt,
        posterPublishedAt
      );

      store.episodes = [episode, ...store.episodes.filter((x) => x.dateStr !== dateStr)].slice(0, 20);
      rebuildExpertStats();
      ctx.save();

      if (opts?.publishPosterTelegram) {
        await deliverPoster0001ToTelegram(episode);
      }
      if (opts?.publishShowTelegram && airStartedAt > 0) {
        scheduleTelegramPacedBroadcast0005(episode);
      }

      return episode;
    })();

    generationInflight = task;
    try {
      return await task;
    } finally {
      if (generationInflight === task) generationInflight = null;
    }
  }

  /**
   * Двухэтапное расписание:
   * - В 00:01 МСК: генерируется уникальный выпуск и выходит премиальная АФИША + превью (на сайте и в Telegram Матч ТВ), программа ждёт 00:05.
   * - В 00:05 МСК: запускается сама 10–15 минутная программа (115–150 реплик) в эфир на сайте и в Telegram Матч ТВ.
   */
  async function runDailyMidnightSequence(dateStr?: string, force = false): Promise<{ ok: boolean; stage: "poster_0001" | "show_0005" | "idle"; episode?: MatchTvEpisode }> {
    const msk = ctx.nowMskParts();
    const targetDate = dateStr || msk.dateStr;
    const store = ensureStore();

    const after0001 = msk.hour > 0 || msk.minute >= 1;
    const after0005 = msk.hour > 0 || msk.minute >= 5;
    if (!force && !after0001) return { ok: true, stage: "idle" };

    // Шаг 1 (00:01 МСК): Афиша и превью
    let ep = store.episodes.find((e) => e.dateStr === targetDate);
    if (force || store.lastPosterDate !== targetDate || !ep) {
      store.lastPosterDate = targetDate;
      ctx.save();
      ep = await generateEpisode({
        dateStr: targetDate,
        force,
        useAi: true,
        airLive: false, // ждём 00:05 для старта самой программы!
        publishPosterTelegram: true,
        publishShowTelegram: false,
      });
      if (!force && !after0005) {
        return { ok: true, stage: "poster_0001", episode: ep };
      }
    }

    // Шаг 2 (00:05 МСК): Запуск самой программы
    if ((force || after0005) && ep && (force || store.lastShowAirDate !== targetDate || !ep.airStartedAt)) {
      store.lastShowAirDate = targetDate;
      ep.airStartedAt = Date.now();
      ctx.save();
      scheduleTelegramPacedBroadcast0005(ep);
      return { ok: true, stage: "show_0005", episode: ep };
    }

    return { ok: true, stage: "idle", episode: ep };
  }

  function getLiveStateSummary() {
    const store = ensureStore();
    const latest = store.episodes[0] || null;
    if (!latest) return { active: false, posterPending: false, hasEpisode: false };

    const now = Date.now();
    const started = Number(latest.airStartedAt || 0);
    const msk = ctx.nowMskParts();
    const posterPending = started === 0 && latest.dateStr === msk.dateStr && msk.hour === 0 && msk.minute < 5;
    const elapsedSec = started > 0 ? Math.max(0, Math.floor((now - started) / 1000)) : latest.durationSec;
    const isLive = started > 0 && elapsedSec < latest.durationSec;
    const curLine = isLive
      ? latest.lines.find((l) => elapsedSec >= l.startSec && elapsedSec < l.endSec) || latest.lines[latest.lines.length - 1]
      : null;

    return {
      active: isLive,
      posterPending,
      hasEpisode: true,
      episodeId: latest.id,
      episodeNumber: latest.episodeNumber,
      title: latest.title,
      dedicationTitle: latest.theme?.dedicationTitle || "",
      dateStr: latest.dateStr,
      dateLabelRu: latest.dateLabelRu,
      airStartedAt: latest.airStartedAt,
      durationSec: latest.durationSec,
      replicaCount: latest.replicaCount,
      elapsedSec: isLive ? elapsedSec : latest.durationSec,
      currentSpeaker: curLine?.speakerName || null,
      currentActTitle: curLine?.actTitle || null,
      predictionsCount: latest.predictions?.length || 0,
    };
  }

  async function buildTelegramPreviewPackage(dateStr?: string) {
    const store = ensureStore();
    const targetDate = dateStr || ctx.nowMskParts().dateStr;
    let ep = store.episodes.find((e) => e.dateStr === targetDate) || store.episodes[0];
    if (!ep) {
      ep = await generateEpisode({ dateStr: targetDate, useAi: false, airLive: false });
    }
    const photoBuffer = (await renderShowPosterPng(ep).catch(() => undefined)) || Buffer.alloc(0);
    const html = buildPosterPreviewTelegramHtml(ep);
    return {
      title: `Афиша 00:01 · ${ep.title}`,
      subtitle: `${ep.theme.dedicationTitle} · старт в 00:05 МСК (${ep.replicaCount} реплик)`,
      text: html,
      caption: `🎬 <b>АФИША МАТЧ ТВ · 00:01 МСК</b> — «Ночной разбор» №${ep.episodeNumber} · Старт программы в 00:05 МСК`,
      photoBuffer,
      episode: ep,
    };
  }

  function nextTimesCountdown(): { nextPosterSec: number; nextShowSec: number } {
    const now = new Date();
    const mskNow = new Date(now.getTime() + 3 * 3600_000);
    const next0001 = new Date(mskNow);
    next0001.setUTCHours(0, 1, 0, 0);
    if (next0001.getTime() <= mskNow.getTime()) next0001.setUTCDate(next0001.getUTCDate() + 1);

    const next0005 = new Date(mskNow);
    next0005.setUTCHours(0, 5, 0, 0);
    if (next0005.getTime() <= mskNow.getTime()) next0005.setUTCDate(next0005.getUTCDate() + 1);

    return {
      nextPosterSec: Math.max(0, Math.round((next0001.getTime() - mskNow.getTime()) / 1000)),
      nextShowSec: Math.max(0, Math.round((next0005.getTime() - mskNow.getTime()) / 1000)),
    };
  }

  function registerRoutes(app: Express) {
    app.get("/api/tv/current", (_req: Request, res: Response) => {
      settlePendingPredictions();
      const store = ensureStore();
      const latest = store.episodes[0] || null;
      const archiveMeta = store.episodes.map((ep) => ({
        id: ep.id,
        episodeNumber: ep.episodeNumber,
        dateStr: ep.dateStr,
        dateLabelRu: ep.dateLabelRu,
        title: ep.title,
        dedicationTitle: ep.theme?.dedicationTitle || "",
        durationSec: ep.durationSec,
        replicaCount: ep.replicaCount,
        avgSecPerReplica: ep.avgSecPerReplica,
        predictionsCount: ep.predictions?.length || 0,
        generatedBy: ep.generatedBy,
        airStartedAt: ep.airStartedAt,
      }));
      const leaderboard = Object.values(store.expertStats || {}).sort(
        (a: any, b: any) => b.points - a.points || b.exactHits - a.exactHits || b.accuracyPct - a.accuracyPct
      );
      const cds = nextTimesCountdown();
      res.json({
        ok: 1,
        serverNow: Date.now(),
        mskNow: ctx.nowMskParts(),
        nextPosterInSec: cds.nextPosterSec,
        nextShowInSec: cds.nextShowSec,
        liveState: getLiveStateSummary(),
        episode: latest,
        archiveMeta,
        expertLeaderboard: leaderboard,
        expertsCatalog: MATCHTV_EXPERTS,
      });
    });

    app.get("/api/tv/poster/:id.png", async (req: Request, res: Response) => {
      const store = ensureStore();
      const ep = store.episodes.find((x) => x.id === req.params.id) || store.episodes[0];
      if (!ep) return res.status(404).send("Not found");
      const buf = await renderShowPosterPng(ep).catch(() => undefined);
      if (!buf || !buf.length) return res.status(404).send("Poster unavailable");
      res.setHeader("Content-Type", "image/png");
      res.setHeader("Cache-Control", "public, max-age=300");
      res.send(buf);
    });

    app.get("/api/tv/episodes/:id", (req: Request, res: Response) => {
      settlePendingPredictions();
      const store = ensureStore();
      const ep = store.episodes.find((x) => x.id === req.params.id);
      if (!ep) return ctx.fail(res, "Выпуск телепрограммы не найден", 404);
      res.json({ ok: 1, serverNow: Date.now(), episode: ep });
    });

    app.post("/api/admin/tv/generate", ctx.admin, async (req: Request, res: Response) => {
      try {
        const mode = String(req.body?.mode || "launch"); // 'poster_only' (как 00:01) | 'launch' (как 00:05)
        const useAi = req.body?.useAi !== false;
        const publishTelegram = Boolean(req.body?.publishTelegram);
        const dateStr = typeof req.body?.dateStr === "string" && /^\d{4}-\d{2}-\d{2}$/.test(req.body.dateStr)
          ? req.body.dateStr
          : ctx.nowMskParts().dateStr;

        const airLive = mode !== "poster_only" && req.body?.airLive !== false;
        const ep = await generateEpisode({
          dateStr,
          force: true,
          useAi,
          airLive,
          publishPosterTelegram: publishTelegram,
          publishShowTelegram: publishTelegram && airLive,
        });
        res.json({
          ok: 1,
          episode: ep,
          message: mode === "poster_only"
            ? `Афиша выпуска №${ep.episodeNumber} сформирована${publishTelegram ? " и отправлена в Матч ТВ" : ""}! Эфир (${ep.replicaCount} реплик) готов к запуску в 00:05.`
            : `Выпуск №${ep.episodeNumber} запущен в эфир (${ep.replicaCount} реплик, ${Math.floor(ep.durationSec / 60)} мин ${String(ep.durationSec % 60).padStart(2, "0")} сек)!`,
        });
      } catch (e: any) {
        ctx.fail(res, e?.message || "Ошибка генерации выпуска Матч ТВ");
      }
    });

    app.post("/api/admin/tv/replay-live", ctx.admin, (req: Request, res: Response) => {
      const store = ensureStore();
      const targetId = String(req.body?.episodeId || "");
      const ep = targetId ? store.episodes.find((x) => x.id === targetId) : store.episodes[0];
      if (!ep) return ctx.fail(res, "Выпуск не найден", 404);
      ep.airStartedAt = Date.now();
      store.episodes = [ep, ...store.episodes.filter((x) => x.id !== ep.id)];
      ctx.save();
      if (req.body?.publishTelegram) {
        scheduleTelegramPacedBroadcast0005(ep);
      }
      res.json({
        ok: 1,
        episode: ep,
        message: `Эфир выпуска №${ep.episodeNumber} (${ep.replicaCount} реплик) запущен с 00:00!`,
      });
    });
  }

  return {
    registerRoutes,
    generateEpisode,
    runDaily0001Show: runDailyMidnightSequence,
    getLiveStateSummary,
    buildTelegramPreviewPackage,
    settlePendingBets: settlePendingPredictions,
  };
}
