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
  bettingStyle: string;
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
  betId?: string;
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

export interface MatchTvExpertBet {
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
  market: string;
  pickCode: string;
  pickLabel: string;
  odd: number;
  stake: number;
  rationale: string;
  status: "pending" | "won" | "lost" | "void";
  resultScore?: string;
  payout: number;
  settledAt?: number;
}

export interface MatchTvEpisode {
  id: string;
  episodeNumber: number;
  dateStr: string;
  dateLabelRu: string;
  season: string;
  title: string;
  subtitle: string;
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
  bets: MatchTvExpertBet[];
  settledPrevSummary: Array<{
    expertName: string;
    matchTitle: string;
    pickLabel: string;
    odd: number;
    status: "won" | "lost" | "void";
    resultScore: string;
    net: number;
  }>;
  highlights: string[];
  snapshotMeta: {
    doneMatchesCount: number;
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
    bio: "Ведёт главные ночные дискуссии на Матч ТВ, сталкивает мнения экспертов лбами и обостряет главный вопрос тура.",
    bettingStyle: "Любит эмоциональные прогнозы на центральные вывески и тоталы.",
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
    bio: "Связывает сухие таблицы с человеческими сюжетами, карьерными поворотами и живыми фактами раздевалки.",
    bettingStyle: "Ищет неожиданные сценарии и результативность конкретных лидеров.",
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
    specialty: "Точная хронология, новости клубов и острые вопросы по делу",
    bio: "Держит жёсткий темп программы, спрашивает с экспертов за прошлые прогнозы и вытаскивает главное из статистики.",
    bettingStyle: "Предпочитает осторожные двойные шансы и проверенные тренды.",
  },
  {
    id: "genich",
    name: "Константин Генич",
    shortName: "Генич",
    roleTitle: "Эксперт, бывший футболист",
    badge: "Экс-игрок",
    accent: "#2563eb",
    initials: "КГ",
    specialty: "Игровые детали, фланги, психология раздевалки",
    bio: "Смотрит на игру глазами человека на поле: кто устал в концовке, кто перегорел и где защитник потерял позицию.",
    bettingStyle: "Ставит на «Обе забьют» и игровые победы команд в тонусе.",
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
    bio: "Прямолинеен и ироничен, безжалостно оценивает класс исполнителей, работу клубов на рынке и амбиции лидеров.",
    bettingStyle: "Верит в фаворитов дома и не боится брать минусовые форы.",
  },
  {
    id: "radimov",
    name: "Владислав Радимов",
    shortName: "Радимов",
    roleTitle: "Экс-капитан и тренер",
    badge: "Характер и режим",
    accent: "#dc2626",
    initials: "ВР",
    specialty: "Дисциплина, самоотдача, работа главных тренеров",
    bio: "Не терпит мягкотелости, жёстко разбирает провалы в обороне, кадровые решения штабов и характер андердогов.",
    bettingStyle: "Любит ставки против команд в кризисе и низовые матчи на характере.",
  },
  {
    id: "krestinin",
    name: "Александр Крестинин",
    shortName: "Крестинин",
    roleTitle: "Тренер-тактик",
    badge: "Тренерский штаб",
    accent: "#0f766e",
    initials: "АК",
    specialty: "Схемы, прессинг, ФНЛ, Кубок России и структура",
    bio: "Глубоко знает не только верхушку РПЛ, но и мясорубку Первой лиги, стандарты и тренерскую кухню.",
    bettingStyle: "Точно ловит ничьи и плотные «тотал меньше 2.5» в тактических играх.",
  },
  {
    id: "minin",
    name: "Станислав Минин",
    shortName: "Минин",
    roleTitle: "Тактический аналитик и статистик",
    badge: "Тактика и xG",
    accent: "#115e59",
    initials: "СМ",
    specialty: "Компактность блоков, xG-тренд, опорная зона",
    bio: "Спокойно раскладывает матчи на цифры, переходы и качество моментов, охлаждая горячие споры фактами.",
    bettingStyle: "Играет от недобора/перебора по xG и индивидуальных тоталов.",
  },
  {
    id: "mor",
    name: "Эдуард Мор",
    shortName: "Мор",
    roleTitle: "Эксперт по ставкам и линиям",
    badge: "Ставки и тренды",
    accent: "#d97706",
    initials: "ЭМ",
    specialty: "Коэффициенты, валуй, серии команд и тоталы",
    bio: "Главный по котировкам в ночной студии: переводит игру в вероятности, считает тренды туров и собирает экспрессы.",
    bettingStyle: "Ищет высокий коэффициент с перевесом (валуй от 1.85 и выше).",
  },
  {
    id: "zhuravel",
    name: "Тимур Журавель",
    shortName: "Журавель",
    roleTitle: "Репортёр и футбольный инсайдер",
    badge: "Инсайды и рынок",
    accent: "#0891b2",
    initials: "ТЖ",
    specialty: "Трансферы, слухи, атмосфера вокруг сборной и ФНЛ",
    bio: "Приносит свежие детали с выездов, трансферных переговоров, интересов из-за рубежа и настроения внутри клубов.",
    bettingStyle: "Учитывает мотивацию, атмосферу, перелёты и кадровые потери.",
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
    bio: "Держит в студии все таблицы, проценты владения, серии побед и персональные показатели игроков РПЛ и ФНЛ.",
    bettingStyle: "Строго по статистике последних 5 туров и домашним/гостевым трендам.",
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
    bio: "Задаёт неудобные вопросы коллегам, подтрунивает над неудачными ставками и провоцирует жаркие споры.",
    bettingStyle: "Склонный к риску андердог-охотник, любит смелые 1Х/Х2.",
  },
];

const EXPERT_MAP = new Map(MATCHTV_EXPERTS.map((x) => [x.id, x]));

const SHOW_TITLES = [
  "«Ночной разбор. 00:01» на Матч ТВ",
  "«После полуночи: большой футбол» на Матч ТВ",
  "«Студия 00:01 · Разбор и ставки» на Матч ТВ",
  "«Ночной эфир Матч ТВ: всё о российском футболе»",
];

const ACT_DEFS = [
  { actIndex: 0, title: "Открытие эфира и разбор вчерашних ставок", subtitle: "Итоги игрового дня, проверка пари экспертов и главная тема ночи" },
  { actIndex: 1, title: "Таблица, статистика и расклад сил в РПЛ и ФНЛ", subtitle: "Лидеры, кризисы, борьба за очки, ФНЛ и кубковый нерв" },
  { actIndex: 2, title: "Персональный фокус: игроки, форма и тренеры", subtitle: "Бомбардиры, открытия тура, вратари, тактика и кадровые потери" },
  { actIndex: 3, title: "Трансферы, инсайды и Сборная России", subtitle: "Слухи рынка, скромный зарубежный спрос на ФНЛ, сборная и молодёжка U21" },
  { actIndex: 4, title: "Ставки и пари экспертов на ближайшие матчи", subtitle: "Коэффициенты, расклады букмекеров, споры и купоны участников" },
  { actIndex: 5, title: "Долгосрочные ожидания, блиц и закрытие эфира", subtitle: "Кто возьмёт титул, кто выстрелит в сезоне и финальный итог 00:01" },
];

const TARGET_MIN_SEC = 630; // 10 мин 30 сек
const TARGET_MAX_SEC = 870; // 14 мин 30 сек
const TARGET_IDEAL_SEC = 760; // 12 мин 40 сек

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
  // Реальный темп живой студийной речи с перебивками и паузами: ~2.6 слова/сек + 2.3 сек на смену кадра/интонацию
  const raw = Math.round(2.3 + words / 2.65);
  return Math.max(5, Math.min(13, raw));
}

function normalizeFixtureCompKey(f: any): string {
  const c = String(f?.comp || "").toLowerCase();
  if (c === "national" || c === "national_u21") return "national";
  if (c === "supercup") return "cup";
  return c;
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
        lastAutoAirDate: "",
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
          totalBets: number;
          won: number;
          lost: number;
          voided: number;
          staked: number;
          returned: number;
          net: number;
          roiPct: number;
        }
      >;
      lastAutoAirDate?: string;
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
        totalBets: 0,
        won: 0,
        lost: 0,
        voided: 0,
        staked: 0,
        returned: 0,
        net: 0,
        roiPct: 0,
      };
    }
    for (const ep of store.episodes) {
      for (const b of ep.bets || []) {
        if (!stats[b.expertId]) {
          const prof = EXPERT_MAP.get(b.expertId);
          stats[b.expertId] = {
            expertId: b.expertId,
            expertName: b.expertName,
            accent: prof?.accent || b.expertAccent || "#1b5c3f",
            totalBets: 0,
            won: 0,
            lost: 0,
            voided: 0,
            staked: 0,
            returned: 0,
            net: 0,
            roiPct: 0,
          };
        }
        const st = stats[b.expertId];
        if (b.status === "pending") continue;
        st.totalBets++;
        st.staked += Number(b.stake || 0);
        if (b.status === "won") {
          st.won++;
          st.returned += Number(b.payout || 0);
        } else if (b.status === "lost") {
          st.lost++;
        } else if (b.status === "void") {
          st.voided++;
          st.returned += Number(b.stake || 0);
        }
        st.net = Math.round(st.returned - st.staked);
        st.roiPct = st.staked > 0 ? Math.round((st.net / st.staked) * 1000) / 10 : 0;
      }
    }
    store.expertStats = stats;
  }

  function evaluateBetOutcome(bet: MatchTvExpertBet, fx: any): { status: "won" | "lost" | "void"; payout: number; resultScore: string } | null {
    if (!fx || (fx.status !== "done" && fx.status !== "cancelled")) return null;
    if (fx.status === "cancelled") {
      return { status: "void", payout: bet.stake, resultScore: "Отменён" };
    }
    const hg = Number(fx.hg);
    const ag = Number(fx.ag);
    if (!Number.isFinite(hg) || !Number.isFinite(ag)) return null;
    const total = hg + ag;
    const score = `${hg}:${ag}${fx.pen ? ` (пен. ${fx.pen.hg}:${fx.pen.ag})` : ""}`;
    let won = false;
    let isVoid = false;

    switch (bet.pickCode) {
      case "1":
        won = hg > ag;
        break;
      case "X":
        won = hg === ag;
        break;
      case "2":
        won = ag > hg;
        break;
      case "1X":
        won = hg >= ag;
        break;
      case "X2":
        won = ag >= hg;
        break;
      case "12":
        won = hg !== ag;
        break;
      case "over25":
        won = total >= 3;
        break;
      case "under25":
        won = total <= 2;
        break;
      case "over15":
        won = total >= 2;
        break;
      case "btts_yes":
        won = hg > 0 && ag > 0;
        break;
      case "btts_no":
        won = hg === 0 || ag === 0;
        break;
      case "f1_m1":
        if (hg - ag > 1) won = true;
        else if (hg - ag === 1) isVoid = true;
        break;
      case "f2_m1":
        if (ag - hg > 1) won = true;
        else if (ag - hg === 1) isVoid = true;
        break;
      case "it1_over15":
        won = hg >= 2;
        break;
      case "it2_over15":
        won = ag >= 2;
        break;
      case "it1_over05":
        won = hg >= 1;
        break;
      default:
        won = hg >= ag;
    }

    if (isVoid) return { status: "void", payout: bet.stake, resultScore: score };
    return {
      status: won ? "won" : "lost",
      payout: won ? Math.round(bet.stake * bet.odd) : 0,
      resultScore: score,
    };
  }

  function settlePendingBets(): Array<{
    expertName: string;
    matchTitle: string;
    pickLabel: string;
    odd: number;
    status: "won" | "lost" | "void";
    resultScore: string;
    net: number;
  }> {
    const store = ensureStore();
    const db = ctx.getDb();
    const allFx = Array.isArray(db.fixtures) ? db.fixtures : [];
    const fxMap = new Map<string, any>();
    for (const f of allFx) fxMap.set(f.id, f);

    // Also include National Team matches if stored separately
    for (const ntType of ["main", "u21"] as const) {
      const nt = ctx.ensureNationalTeam(ntType);
      const matches = nt?.current?.matches || [];
      for (const m of matches) {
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

    const newlySettled: any[] = [];
    let changed = false;

    for (const ep of store.episodes) {
      for (const bet of ep.bets || []) {
        if (bet.status !== "pending") continue;
        const fx = fxMap.get(bet.fixtureId);
        const res = evaluateBetOutcome(bet, fx);
        if (!res) continue;
        bet.status = res.status;
        bet.payout = res.payout;
        bet.resultScore = res.resultScore;
        bet.settledAt = Date.now();
        changed = true;
        newlySettled.push({
          expertName: bet.expertName,
          matchTitle: `${bet.homeName} — ${bet.awayName}`,
          pickLabel: bet.pickLabel,
          odd: bet.odd,
          status: res.status,
          resultScore: res.resultScore,
          net: Math.round(res.payout - bet.stake),
        });
      }
    }

    if (changed) {
      rebuildExpertStats();
      ctx.save();
    }
    return newlySettled;
  }

  function computeFixtureOdds(fx: any, rplTable: any[], fnlTable: any[]) {
    const tHome = ctx.team(fx.home);
    const tAway = ctx.team(fx.away);
    const rowMap = new Map<string, any>();
    for (const r of [...(rplTable || []), ...(fnlTable || [])]) rowMap.set(r.id, r);
    const rH = rowMap.get(fx.home);
    const rA = rowMap.get(fx.away);

    const strH = Number(tHome?.strength || tHome?.rating || 70) + (rH ? Math.max(-6, Math.min(6, (10 - Number(rH.pos || 9)) * 0.45)) : 0) + 3.5; // домашнее преимущество
    const strA = Number(tAway?.strength || tAway?.rating || 70) + (rA ? Math.max(-6, Math.min(6, (10 - Number(rA.pos || 9)) * 0.45)) : 0);
    const diff = Math.max(-18, Math.min(18, strH - strA));

    const pH = Math.max(0.14, Math.min(0.72, 0.39 + diff * 0.019));
    const pD = Math.max(0.18, Math.min(0.32, 0.28 - Math.abs(diff) * 0.0045));
    const pA = Math.max(0.12, 1 - pH - pD);
    const sum = pH + pD + pA;
    const margin = 1.05;
    const odd1 = Math.max(1.25, Math.min(6.8, Math.round((margin / (pH / sum)) * 100) / 100));
    const oddX = Math.max(2.75, Math.min(5.2, Math.round((margin / (pD / sum)) * 100) / 100));
    const odd2 = Math.max(1.28, Math.min(7.5, Math.round((margin / (pA / sum)) * 100) / 100));
    const odd1X = Math.max(1.1, Math.min(2.65, Math.round((margin / ((pH + pD) / sum)) * 100) / 100));
    const oddX2 = Math.max(1.12, Math.min(2.8, Math.round((margin / ((pA + pD) / sum)) * 100) / 100));

    const gfAvgH = rH?.p ? (Number(rH.gf || 0) + Number(rH.ga || 0)) / Math.max(1, rH.p) : 2.45;
    const gfAvgA = rA?.p ? (Number(rA.gf || 0) + Number(rA.ga || 0)) / Math.max(1, rA.p) : 2.35;
    const expTotal = (gfAvgH + gfAvgA) / 2;
    const pOver25 = Math.max(0.34, Math.min(0.66, 0.48 + (expTotal - 2.45) * 0.14));
    const oddOver25 = Math.max(1.52, Math.min(2.55, Math.round((margin / pOver25) * 100) / 100));
    const oddUnder25 = Math.max(1.52, Math.min(2.55, Math.round((margin / (1 - pOver25)) * 100) / 100));
    const oddBttsYes = Math.max(1.55, Math.min(2.45, Math.round((margin / Math.max(0.38, Math.min(0.64, pOver25 + 0.03))) * 100) / 100));

    return { odd1, oddX, odd2, odd1X, oddX2, oddOver25, oddUnder25, oddBttsYes };
  }

  function collectStudioSnapshot(dateStr: string) {
    const db = ctx.getDb();
    const ssn = ctx.S();
    const allFx = ctx.seasonFx();
    const rplTable = ctx.table("rpl") || [];
    const fnlTable = ctx.table("fnl") || [];

    const doneMatches = allFx
      .filter((f) => f.status === "done" && ["rpl", "fnl", "cup", "supercup"].includes(String(f.comp || "").toLowerCase()))
      .sort((a, b) => {
        const da = String(a.realDate || a.date || "");
        const dbDate = String(b.realDate || b.date || "");
        return dbDate.localeCompare(da);
      })
      .slice(0, 14)
      .map((f) => {
        const m = ctx.getMatch(f.id);
        const scorers: string[] = [];
        if (Array.isArray(m?.events)) {
          for (const ev of m.events) {
            if ((ev.type === "goal" || ev.type === "pen" || ev.type === "penalty_goal") && ev.playerName) {
              scorers.push(`${ev.playerName} (${ev.min || ev.minute || ""}')`);
            }
          }
        }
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
          date: f.realDate || f.date || dateStr,
          derby: !!f.derby,
          scorers: scorers.slice(0, 4),
          motm: m?.motm?.player?.name || m?.motm?.name || "",
          motmRating: m?.motm?.player?.rating || m?.motm?.rating || null,
        };
      });

    const upcomingMatches = allFx
      .filter((f) => (f.status === "scheduled" || f.status === "queued") && ["rpl", "fnl", "cup", "supercup"].includes(String(f.comp || "").toLowerCase()))
      .sort((a, b) => String(a.realDate || a.date || "").localeCompare(String(b.realDate || b.date || "")))
      .slice(0, 14)
      .map((f) => ({
        id: f.id,
        comp: f.comp,
        compLabel: compLabelRu(f.comp),
        round: ctx.roundLabel(f),
        homeId: f.home,
        awayId: f.away,
        homeName: ctx.tn(f.home),
        awayName: ctx.tn(f.away),
        matchDate: f.realDate || f.date || dateStr,
        matchTime: String(f.realTime || f.time || "19:00").slice(0, 5),
        derby: !!f.derby,
        odds: computeFixtureOdds(f, rplTable, fnlTable),
      }));

    // Топ игроки по голам / ассистам / рейтингу (РПЛ + ФНЛ)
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

    const topScorers = [...playerRows]
      .sort((a, b) => b.goals - a.goals || b.ga - a.ga || b.rating - a.rating)
      .slice(0, 8);
    const topRplStars = [...playerRows]
      .filter((p) => p.comp === "rpl")
      .sort((a, b) => b.ga - a.ga || b.rating - a.rating)
      .slice(0, 6);
    const topFnlStars = [...playerRows]
      .filter((p) => p.comp === "fnl")
      .sort((a, b) => b.ga - a.ga || b.rating - a.rating)
      .slice(0, 5);

    const transfers = (Array.isArray(db.transfers) ? db.transfers : [])
      .slice(-8)
      .reverse()
      .map((tr: any) => {
        const pl = ctx.player(tr.pid || tr.playerId);
        return {
          playerName: pl?.name || tr.playerName || "Игрок",
          fromName: ctx.tn(tr.from || tr.fromTeamId) || tr.fromName || "Клуб",
          toName: ctx.tn(tr.to || tr.toTeamId) || tr.toName || "Зарубежный клуб",
          fee: tr.fee ? `${tr.fee} ₽` : tr.type === "loan" ? "Аренда" : "Трансфер",
        };
      });

    const foreignOffers = (Array.isArray(db.foreignOffers) ? db.foreignOffers : [])
      .slice(-6)
      .reverse()
      .map((o: any) => ({
        playerName: o.playerName || ctx.player(o.playerId)?.name || "Футболист",
        fromTeamName: o.fromTeamName || ctx.tn(o.fromTeamId),
        fromComp: teamCompMap.get(o.fromTeamId) || "rpl",
        foreignClub: o.foreignClubName || "Зарубежный клуб",
        foreignCountry: o.foreignCountry || "",
        status: o.status || "pending",
      }));

    const ntMain = ctx.enrichNationalBreak(ctx.ensureNationalTeam("main").current, "main");
    const ntU21 = ctx.enrichNationalBreak(ctx.ensureNationalTeam("u21").current, "u21");

    const rplLeaders = rplTable.slice(0, 6).map((r: any) => ({
      id: r.id,
      pos: r.pos,
      name: r.name,
      p: r.p || 0,
      pts: r.pts || 0,
      gf: r.gf || 0,
      ga: r.ga || 0,
    }));
    const rplBottom = rplTable.slice(-4).map((r: any) => ({
      id: r.id,
      pos: r.pos,
      name: r.name,
      p: r.p || 0,
      pts: r.pts || 0,
    }));
    const fnlLeaders = fnlTable.slice(0, 5).map((r: any) => ({
      id: r.id,
      pos: r.pos,
      name: r.name,
      p: r.p || 0,
      pts: r.pts || 0,
      gf: r.gf || 0,
      ga: r.ga || 0,
    }));

    return {
      dateStr,
      season: ssn,
      rplLeaders,
      rplBottom,
      fnlLeaders,
      rplCount: rplTable.length,
      fnlCount: fnlTable.length,
      doneMatches,
      upcomingMatches,
      topScorers,
      topRplStars,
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

  function buildDailyPanelCast(dateStr: string): { host: MatchTvExpertProfile; experts: MatchTvExpertProfile[]; cast: MatchTvExpertProfile[] } {
    const rng = makeRng(`cast::${dateStr}`);
    const hosts = MATCHTV_EXPERTS.filter((x) => x.isHost);
    const host = hosts[Math.floor(rng() * hosts.length) % hosts.length];

    // Всегда включаем Эдуарда Мора (блок ставок) + Генича/Аршавина/Радимова/Крестинина/Минина/Журавеля/Денисова/Меламеда
    const mor = EXPERT_MAP.get("mor")!;
    const pool = MATCHTV_EXPERTS.filter((x) => !x.isHost && x.id !== "mor");
    const shuffled = [...pool].sort(() => rng() - 0.5);
    const chosen = [shuffled[0], shuffled[1], shuffled[2], mor, shuffled[3]];
    return {
      host,
      experts: chosen,
      cast: [host, ...chosen],
    };
  }

  function buildEpisodeBets(
    episodeId: string,
    dateStr: string,
    experts: MatchTvExpertProfile[],
    snap: ReturnType<typeof collectStudioSnapshot>
  ): MatchTvExpertBet[] {
    const rng = makeRng(`bets::${episodeId}::${dateStr}`);
    const upcoming = snap.upcomingMatches;
    if (!upcoming.length) return [];

    const bets: MatchTvExpertBet[] = [];
    const picksCatalog = (fx: any) => {
      const o = fx.odds;
      return [
        { market: "Исход", pickCode: "1", pickLabel: `П1 (${fx.homeName})`, odd: o.odd1 },
        { market: "Исход", pickCode: "X", pickLabel: "Ничья (Х)", odd: o.oddX },
        { market: "Исход", pickCode: "2", pickLabel: `П2 (${fx.awayName})`, odd: o.odd2 },
        { market: "Двойной шанс", pickCode: "1X", pickLabel: `1Х (${fx.homeName} не проиграет)`, odd: o.odd1X },
        { market: "Двойной шанс", pickCode: "X2", pickLabel: `Х2 (${fx.awayName} не проиграет)`, odd: o.oddX2 },
        { market: "Тотал", pickCode: "over25", pickLabel: "Тотал больше 2.5", odd: o.oddOver25 },
        { market: "Тотал", pickCode: "under25", pickLabel: "Тотал меньше 2.5", odd: o.oddUnder25 },
        { market: "Обе забьют", pickCode: "btts_yes", pickLabel: "Обе забьют — Да", odd: o.oddBttsYes },
      ];
    };

    const targetBetsCount = Math.min(5, Math.max(upcoming.length >= 3 ? 4 : upcoming.length, experts.length));
    for (let i = 0; i < targetBetsCount; i++) {
      const ex = experts[i % experts.length];
      const fx = upcoming[i % upcoming.length];
      const opts = picksCatalog(fx);

      let chosen = opts[0];
      if (ex.id === "mor") {
        // Мор ищет коэффициент >= 1.80
        const val = opts.filter((p) => p.odd >= 1.8 && p.odd <= 3.3);
        chosen = val.length ? pickFrom(val, rng) : opts[5];
      } else if (ex.id === "krestinin" || ex.id === "radimov") {
        const tac = opts.filter((p) => ["under25", "1X", "X2", "X"].includes(p.pickCode));
        chosen = tac.length ? pickFrom(tac, rng) : opts[6];
      } else if (ex.id === "genich" || ex.id === "arshavin") {
        const att = opts.filter((p) => ["over25", "btts_yes", "1", "2"].includes(p.pickCode));
        chosen = att.length ? pickFrom(att, rng) : opts[7];
      } else if (ex.id === "melamed") {
        const spicy = opts.filter((p) => p.odd >= 2.1);
        chosen = spicy.length ? pickFrom(spicy, rng) : pickFrom(opts, rng);
      } else {
        chosen = pickFrom(opts, rng);
      }

      const stakes = [1000, 1500, 2000, 2500, 3000];
      const stake = pickFrom(stakes, rng);
      const rplH = snap.rplLeaders.find((r) => r.id === fx.homeId);
      const rplA = snap.rplLeaders.find((r) => r.id === fx.awayId);
      const rationaleParts: string[] = [];
      if (fx.derby) rationaleParts.push("высокий градус дерби и давление трибун");
      if (rplH) rationaleParts.push(`«${fx.homeName}» идёт в топ-${rplH.pos} (${rplH.pts} очк.)`);
      if (rplA) rationaleParts.push(`у «${fx.awayName}» ${rplA.pts} очк. и турнирная мотивация`);
      if (!rationaleParts.length) {
        rationaleParts.push(`баланс класса и текущая форма команд в ${fx.compLabel}`);
      }

      bets.push({
        id: `bet_${ctx.uid()}`,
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
        market: chosen.market,
        pickCode: chosen.pickCode,
        pickLabel: chosen.pickLabel,
        odd: chosen.odd,
        stake,
        rationale: `${chosen.pickLabel} за ${chosen.odd.toFixed(2)}: ${rationaleParts.join(", ")}.`,
        status: "pending",
        payout: 0,
      });
    }

    return bets;
  }

  function buildDeterministicActLines(
    actIndex: number,
    host: MatchTvExpertProfile,
    experts: MatchTvExpertProfile[],
    snap: ReturnType<typeof collectStudioSnapshot>,
    bets: MatchTvExpertBet[],
    settledPrev: MatchTvEpisode["settledPrevSummary"],
    rng: () => number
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
    betId?: string;
  }> {
    const out: any[] = [];
    const e0 = experts[0];
    const e1 = experts[1];
    const e2 = experts[2];
    const mor = experts[3];
    const e4 = experts[4];

    const push = (
      prof: MatchTvExpertProfile,
      text: string,
      topicTag: string,
      extra?: Partial<MatchTvShowLine>
    ) => {
      out.push({
        speakerId: prof.id,
        text: text.trim(),
        topicTag,
        ...(extra || {}),
      });
    };

    const m0 = snap.doneMatches[0];
    const m1 = snap.doneMatches[1];
    const m2 = snap.doneMatches[2];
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
    const up0 = snap.upcomingMatches[0];
    const up1 = snap.upcomingMatches[1];
    const up2 = snap.upcomingMatches[2];
    const upFnl = snap.upcomingMatches.find((m) => m.comp === "fnl") || snap.upcomingMatches[3];

    if (actIndex === 0) {
      push(
        host,
        `Доброй ночи, уважаемые зрители «Матч ТВ»! На часах 00:01 по Москве — в прямом эфире наш ежедневный «Ночной разбор». Сегодня со мной в студии ${e0.shortName}, ${e1.shortName}, ${e2.shortName}, ${mor.shortName} и ${e4.shortName}. Повестка плотная: таблица, игроки, инсайды и ваши любимые ставки.`,
        "Открытие эфира"
      );
      push(
        e0,
        `Всем привет! Поздний эфир — идеальное время спокойно, без суеты бровки, разложить по полочкам всё, что происходит в нашем футболе прямо сейчас.`,
        "Открытие эфира"
      );
      if (settledPrev.length) {
        const hit = settledPrev.find((b) => b.status === "won");
        const miss = settledPrev.find((b) => b.status === "lost");
        push(
          host,
          `И сразу с порога — к разбору вчерашних пари нашей студии. Мы ведь держим ответ за каждое слово и каждый коэффициент!`,
          "Разбор ставок"
        );
        if (hit) {
          push(
            mor,
            `Отмечу сразу точное попадание ${hit.expertName}: на игре «${hit.matchTitle}» ставка «${hit.pickLabel}» за ${hit.odd.toFixed(2)} уверенно зашла при счёте ${hit.resultScore}. Чистый плюс +${hit.net} ₽ к банку!`,
            "Разбор ставок"
          );
        }
        if (miss) {
          push(
            e4,
            `А вот «${miss.matchTitle}» (${miss.resultScore}) подвёл — прогноз «${miss.pickLabel}» сгорел. Но в нашем чемпионате предсказывать концовки без сюрпризов вообще невозможно.`,
            "Разбор ставок"
          );
        }
      } else {
        push(
          mor,
          `Мы стартуем с чистым студийным банком, и уже во второй половине программы дадим конкретные ставки по линии на ближайшие матчи РПЛ, ФНЛ и Кубка.`,
          "Разбор ставок"
        );
      }

      if (m0) {
        push(
          host,
          `Давайте перейдём к свежим результатам. Главная вывеска последних игр — «${m0.homeName}» против «${m0.awayName}», итоговый счёт ${m0.hg}:${m0.ag}. ${m0.derby ? "Настоящее дерби с нервом!" : "Матч получился показательным по рисунку."}`,
          "Итоги матча",
          { focusComp: m0.comp, focusFixtureId: m0.id, focusTeamId: m0.homeId, focusTeamName: m0.homeName }
        );
        push(
          e1,
          `В этой встрече мне особенно бросилась в глаза разница в движении без мяча. ${m0.hg > m0.ag ? `«${m0.homeName}»` : m0.ag > m0.hg ? `«${m0.awayName}»` : "Обе команды"} грамотно закрыли середину поля и не позволили развернуться быстрым крайним.`,
          "Тактика",
          { focusComp: m0.comp, focusFixtureId: m0.id }
        );
        if (m0.motm) {
          push(
            e2,
            `Отдельно выделю ${m0.motm}${m0.motmRating ? ` (оценка ${m0.motmRating})` : ""}: человек буквально тащил партнёров в ключевых отрезках и вовремя брал игру на себя.`,
            "Лучший игрок",
            { focusComp: m0.comp, focusPlayerName: m0.motm }
          );
        } else if (m0.scorers.length) {
          push(
            e2,
            `Голы сделали результат: отличились ${m0.scorers.join(", ")}. Это именно та реализация моментов, которой порой не хватает даже претендентам на медали.`,
            "Разбор голов",
            { focusComp: m0.comp }
          );
        }
      } else {
        push(
          host,
          `Сегодня пауза между турами, но именно в такие ночи без большого свистка лучше всего видно настоящую цену очков в сезоне ${snap.season}.`,
          "Аналитика"
        );
      }

      if (m1) {
        push(
          e0,
          `Нельзя пройти мимо и матча «${m1.homeName}» — «${m1.awayName}» (${m1.hg}:${m1.ag}). Там было всё: плотная борьба, спорные эпизоды у штрафной и нерв до финального свистка.`,
          "Итоги матча",
          { focusComp: m1.comp, focusFixtureId: m1.id }
        );
        push(
          e4,
          `Меня в игре «${m1.homeName}» — «${m1.awayName}» удивила реакция скамеек: тренеры сделали перестановки ещё до часа игры, хотя обычно в нашем чемпионате тянут до 75-й минуты.`,
          "Тренеры"
        );
      }

      if (m2) {
        push(
          e1,
          `И посмотрите на результат «${m2.homeName}» — «${m2.awayName}» (${m2.hg}:${m2.ag}). Такие матчи формируют характер: кто-то теряет очки на выезде и потом вспоминает их в мае.`,
          "Итоги дня",
          { focusComp: m2.comp, focusFixtureId: m2.id }
        );
      }
      push(
        mor,
        `С точки зрения рынка линия на эти матчи двигалась очень нервно: многие грузили на фаворитов, а в итоге снова сработала дисциплина в обороне и стандарты.`,
        "Тренды линии"
      );
      push(
        e2,
        `Да, статистика подтверждает: в плотном календаре побеждают те клубы, у которых скамейка не проседает после 60-й минуты.`,
        "Статистика"
      );
      push(
        host,
        `Хороший заход, коллеги. И буквально через минуту заглянем в таблицы РПЛ и Первой лиги — там плотность такая, что одна ошибка меняет сразу три строчки.`,
        "Переход к таблице"
      );
      push(
        e0,
        `Особенно на верхних этажах таблицы — там никто не хочет отпускать конкурентов даже на расстояние одной победы.`,
        "Таблица РПЛ"
      );
      push(
        e4,
        `А внизу таблицы вообще начинается футбол на выживание, где каждая ничья на вес золота!`,
        "Борьба за выживание"
      );
      push(
        host,
        `Вот прямо сейчас с таблиц и начнём второй блок нашего «Ночного разбора»!`,
        "Переход"
      );
    }

    if (actIndex === 1) {
      push(
        host,
        `Открываем таблицу РПЛ на экране студии. ${top1 ? `На вершине сейчас «${top1.name}» — ${top1.pts} очк. после ${top1.p} игр` : "Гонка за первое место в самом разгаре"}${top2 ? `, следом дышит в спину «${top2.name}» (${top2.pts} очк.)` : ""}${top3 ? ` и «${top3.name}» (${top3.pts} очк.)` : ""}.`,
        "Таблица РПЛ",
        { focusComp: "rpl", focusTeamId: top1?.id, focusTeamName: top1?.name }
      );
      if (top1 && top2) {
        const gap = Math.abs(Number(top1.pts || 0) - Number(top2.pts || 0));
        push(
          e1,
          `Разница между «${top1.name}» и «${top2.name}» всего ${gap} очк. По статистике забитых и пропущенных («${top1.name}»: ${top1.gf}:${top1.ga}, «${top2.name}»: ${top2.gf}:${top2.ga}) у лидера чуть лучше баланс в переходных фазах.`,
          "Разбор лидеров",
          { focusComp: "rpl", focusTeamId: top1.id, focusTeamName: top1.name }
        );
        push(
          e0,
          `Но я бы не списывал «${top2.name}»! По качеству игры в позиционной атаке и глубине состава они способны пройти длинную серию без потерь.`,
          "Споры о титуле",
          { focusComp: "rpl", focusTeamId: top2.id, focusTeamName: top2.name }
        );
      }
      if (top3) {
        push(
          e4,
          `Вы оба говорите про первую двойку, а «${top3.name}» тем временем тихо собирает очки и уже набрал ${top3.pts}. Как бы они не оказались третьим лишним, который в конце обойдёт обоих!`,
          "Претенденты",
          { focusComp: "rpl", focusTeamId: top3.id, focusTeamName: top3.name }
        );
      }
      if (snap.rplLeaders[3] && snap.rplLeaders[4]) {
        push(
          e2,
          `Середина верхней шестёрки тоже кипит: «${snap.rplLeaders[3].name}» (${snap.rplLeaders[3].pts} очк.) и «${snap.rplLeaders[4].name}» (${snap.rplLeaders[4].pts} очк.) играют с перепадами, но в одном отдельно взятом матче способны обыграть любого гранда.`,
          "Плотная группа",
          { focusComp: "rpl" }
        );
      }
      if (bot0 && bot1) {
        push(
          host,
          `Посмотрим на нижнюю часть таблицы РПЛ: в зоне риска идут «${bot0.name}» (${bot0.pts} очк.) и «${bot1.name}» (${bot1.pts} очк.). Что там решает судьбу прописки?`,
          "Зона вылета",
          { focusComp: "rpl", focusTeamId: bot1.id, focusTeamName: bot1.name }
        );
        push(
          e2,
          `Там сейчас решает психология и стандарты. Когда команды внизу зажимаются, они перестают выходить из обороны через короткий пас — всё сводится к длинным передачам и подборам.`,
          "Тактика аутсайдеров",
          { focusComp: "rpl" }
        );
        push(
          mor,
          `Кстати, именно в матчах команд из нижней четвёрки я чаще всего ловлю повышенную жёсткость, жёлтые карточки и аккуратные ставки на тотал меньше.`,
          "Статистика низа"
        );
      }

      push(
        host,
        `Теперь спускаемся на этаж ниже — в Первую лигу (ФНЛ). ${fnl0 ? `Здесь тон задаёт «${fnl0.name}» (${fnl0.pts} очк.)` : "В ФНЛ кипит борьба за прямой выход"}${fnl1 ? `, рядом «${fnl1.name}» с ${fnl1.pts} очк.` : ""}. Насколько высок уровень футбола в Первой лиге в этом сезоне?`,
        "Первая лига (ФНЛ)",
        { focusComp: "fnl", focusTeamId: fnl0?.id, focusTeamName: fnl0?.name }
      );
      push(
        e1,
        `В ФНЛ сейчас сумасшедшая конкуренция за прямые путёвки и стыки. Перелёты, разные часовые пояса, плотный график — выдерживают только те, кто системно готов физически.`,
        "ФНЛ",
        { focusComp: "fnl" }
      );
      if (fnlDone) {
        push(
          e0,
          `Посмотрите хотя бы на матч ФНЛ «${fnlDone.homeName}» — «${fnlDone.awayName}» (${fnlDone.hg}:${fnlDone.ag}). Никто там номер на поле не отбывает — кость в кость до 95-й минуты!`,
          "Матч ФНЛ",
          { focusComp: "fnl", focusFixtureId: fnlDone.id }
        );
      }
      push(
        e4,
        `И главное отличие ФНЛ: там разрыв между третьим и десятым местом часто сокращается за пару туров. Одна домашняя победа — и ты уже стучишься в стыки РПЛ!`,
        "Плотность ФНЛ",
        { focusComp: "fnl" }
      );
      if (cupDone) {
        push(
          host,
          `Добавим сюда и Кубок России: в игре «${cupDone.homeName}» — «${cupDone.awayName}» (${cupDone.hg}:${cupDone.ag}) тренеры проверили ближайший резерв, и молодёжь выглядела очень дерзко.`,
          "Кубок России",
          { focusComp: "cup", focusFixtureId: cupDone.id }
        );
      } else {
        push(
          host,
          `И конечно Кубок России с его двойной сеткой — Путь РПЛ и Путь регионов делают турнир непредсказуемым, давая шанс клубам из низших дивизионов.`,
          "Кубок России",
          { focusComp: "cup" }
        );
      }
      push(
        e2,
        `Кубок вообще отличная лакмусовая бумажка для глубины состава: сразу видно, кто реально тянет уровень основы, а кому ещё нужно время.`,
        "Кубок России",
        { focusComp: "cup" }
      );
      push(
        e1,
        `Согласен, плюс дополнительная мотивация в виде кубковых премиальных и шанса сыграть в Лужниках в Суперфинале заряжает даже середняков.`,
        "Мотивация в Кубке"
      );
      push(
        mor,
        `А для аналитиков Кубок — отдельный ребус: ротация 4–5 человек стартового состава моментально меняет линию за час до свистка.`,
        "Ротация и котировки"
      );
      push(
        host,
        `Зафиксировали расклад по турнирам. А сейчас давайте разберём конкретных людей — кто из футболистов и тренеров делает разницу в эти дни.`,
        "Переход к игрокам"
      );
    }

    if (actIndex === 2) {
      push(
        host,
        `Третий блок — персональный фокус на игроках, статистике и тренерских решениях. ${s0 ? `В гонке бомбардиров сейчас лидирует ${s0.name} («${s0.teamName}», ${s0.goals} г. + ${s0.assists} п., ср. оценка ${s0.rating})` : "Бомбардирская гонка набирает ход"}. За счёт чего такая стабильность?`,
        "Бомбардиры",
        { focusComp: s0?.comp || "rpl", focusPlayerId: s0?.id, focusPlayerName: s0?.name, focusTeamId: s0?.teamId, focusTeamName: s0?.teamName }
      );
      if (s0) {
        push(
          e0,
          `По ${s0.name} видно главное качество классного игрока: он не выключается после потерь и открывается именно в те полуфланги, куда защитники боятся выдёргиваться.`,
          "Разбор игрока",
          { focusPlayerId: s0.id, focusPlayerName: s0.name, focusTeamId: s0.teamId, focusTeamName: s0.teamName }
        );
      }
      if (s1) {
        push(
          e1,
          `Не забывайте и про ${s1.name} из «${s1.teamName}»: ${s1.goals} голов и ${s1.assists} передач при рейтинге ${s1.rating}. По вкладу в опасные атаки у ворот соперника это один из самых полезных футболистов лиги.`,
          "Гонка лидеров",
          { focusPlayerId: s1.id, focusPlayerName: s1.name, focusTeamId: s1.teamId, focusTeamName: s1.teamName }
        );
      }
      if (s2) {
        push(
          e2,
          `Мне ещё очень нравится форма ${s2.name} («${s2.teamName}», ${s2.goals}+${s2.assists}). Когда он в тонусе, вся атака команды работает на другой скорости.`,
          "Форма игроков",
          { focusPlayerId: s2.id, focusPlayerName: s2.name, focusTeamId: s2.teamId, focusTeamName: s2.teamName }
        );
      }
      if (fnlStar) {
        push(
          host,
          `А в Первой лиге кто сейчас ближе всех к переходу на уровень РПЛ? В цифрах ярче других выделяется ${fnlStar.name} («${fnlStar.teamName}», ${fnlStar.goals} г., ${fnlStar.assists} асс.).`,
          "Звёзды ФНЛ",
          { focusComp: "fnl", focusPlayerId: fnlStar.id, focusPlayerName: fnlStar.name, focusTeamId: fnlStar.teamId, focusTeamName: fnlStar.teamName }
        );
        push(
          e2,
          `${fnlStar.name} реально перерастает уровень дивизиона. Если «${fnlStar.teamName}» не выйдет наверх сам, за ним уже зимой или летом придут клубы из середины РПЛ.`,
          "Прогресс игрока",
          { focusComp: "fnl", focusPlayerName: fnlStar.name }
        );
      }
      push(
        e4,
        `Я бы поспорил с восторгами! Сколько мы видели ребят, которые разрывали Первую лигу, а в РПЛ натыкались на плотную персональную опеку и пропадали на полсезона.`,
        "Скепсис и дебаты"
      );
      push(
        e0,
        `Тут многое зависит от тренера и системы, в которую человек попадает. В правильной роли даже игрок с не самыми выдающимися данными расцветает на глазах.`,
        "Роль тренера"
      );
      if (top1) {
        const cTop = ctx.getCoachForTeam(top1.id);
        push(
          e1,
          `Показательный пример — работа штаба «${top1.name}»${cTop?.name ? ` во главе с ${cTop.name}` : ""}. Видно чёткую структуру прессинга: крайние защитники не бегут вперёд вдвоём без страховки опорника.`,
          "Тактический разбор",
          { focusTeamId: top1.id, focusTeamName: top1.name }
        );
      }
      push(
        mor,
        `Ещё один важный статистический маркер: количество очков, набранных в последних 15 минутах матчей. Физическая готовность на дистанции решает половину исходов!`,
        "Статистика концовок"
      );
      push(
        e2,
        `А также жёлтые карточки и дисквалификации. Лидеры, висящие на трёх предупреждениях, перед сложным выездом действуют чуть аккуратнее в стыках.`,
        "Дисциплина"
      );
      push(
        e4,
        `И давайте отдадим должное вратарям: в последних турах сразу несколько киперов вытащили мёртвые мячи с линии ворот, буквально принеся командам по +2 очка в копилку.`,
        "Вратари"
      );
      push(
        e0,
        `Без надёжного вратаря вообще невозможно бороться за медали — защита играет в два раза спокойнее, когда знает, что за спиной стена.`,
        "Психология"
      );
      push(
        host,
        `Абсолютно! Психологическая уверенность вратаря передаётся всей пятёрке обороны. Кстати, о кадрах — на трансферном рынке и вокруг сборной тоже кипят разговоры.`,
        "Переход к инсайдам"
      );
      push(
        e1,
        `Причём в кулуарах сейчас обсуждают не только внутренние переходы, но и редкие точечные сигналы от зарубежных скаутов.`,
        "Рынок"
      );
      push(
        host,
        `Вот к этим инсайдам и переходим в четвёртом блоке!`,
        "Переход"
      );
    }

    if (actIndex === 3) {
      push(
        host,
        `Четвёртый блок «Ночного разбора»: трансферный рынок, зарубежный спрос и расклады перед играми Сборной России. Что говорят источники?`,
        "Инсайды и трансферы"
      );
      if (snap.transfers.length) {
        const tr = snap.transfers[0];
        push(
          e1,
          `Сделка «${tr.fromName}» → «${tr.toName}» по ${tr.playerName} (${tr.fee}) до сих пор активно обсуждается в футбольном сообществе. По-моему, обе стороны получили то, что искали.`,
          "Трансферы",
          { focusPlayerName: tr.playerName }
        );
      } else {
        push(
          e1,
          `Клубы РПЛ сейчас предельно аккуратно считают бюджеты: вместо громких случайных покупок всё больше ставят на точечное усиление проблемных позиций и своих воспитанников.`,
          "Рынок РПЛ"
        );
      }

      if (snap.foreignOffers.length) {
        const fo = snap.foreignOffers[0];
        push(
          e0,
          `Обратите внимание на зарубежный интерес к нашим ребятам — например, история вокруг ${fo.playerName} («${fo.fromTeamName}») и клуба «${fo.foreignClub}»${fo.foreignCountry ? ` (${fo.foreignCountry})` : ""}.`,
          "Зарубежные предложения",
          { focusPlayerName: fo.playerName }
        );
      }
      push(
        e2,
        `Причём по ФНЛ картина максимально реалистичная: в Первую лигу топ-клубы Европы никогда не приходят — туда могут заглянуть лишь скромные команды или представители слабых лиг, да и таких предложений по сезону единицы.`,
        "ФНЛ и зарубежный рынок",
        { focusComp: "fnl" }
      );
      push(
        e4,
        `И это абсолютно логично! Игроку ФНЛ сначала нужно проявить себя на уровне РПЛ или вытащить клуб наверх, чтобы привлечь внимание серьёзных европейских лиг.`,
        "Реализм рынка",
        { focusComp: "fnl" }
      );
      push(
        mor,
        `С финансовой точки зрения клубы ФНЛ тоже стали умнее: развивают академию, выездную логистику и бонусные контракты, чтобы не раздувать зарплатную ведомость.`,
        "Экономика клубов"
      );

      const ntNext = snap.nationalMainNext[0];
      push(
        host,
        `Переключаемся на национальную команду! ${ntNext ? `Впереди у Сборной России матч против «${ntNext.opponent}» (${ntNext.date}, ${ntNext.stadium || ntNext.city || ""}).` : `Сейчас в расширенном списке главной сборной ${snap.nationalMainCount || 30} кандидатов, а в молодёжке U21 — ${snap.nationalU21Count || 24} игрока.`}`,
        "Сборная России",
        { focusComp: "national" }
      );
      push(
        e0,
        `Для главной сборной такие сборы — это шанс обкатать связки в центре поля и проверить новичков, которые ярко провели последний месяц в РПЛ.`,
        "Сборная России",
        { focusComp: "national" }
      );
      if (s0) {
        push(
          e1,
          `Думаю, ${s0.name} при текущей статистике (${s0.goals} голов, рейтинг ${s0.rating}) просто обязан получать твёрдое место в заявке сборной и игровое время в старте.`,
          "Кандидаты в сборную",
          { focusComp: "national", focusPlayerName: s0.name }
        );
      }
      push(
        e2,
        `А молодёжная сборная U21 — это вообще главный трамплин на ближайшие два года. Ребята оттуда уже стучатся в стартовые составы клубов Премьер-Лиги.`,
        "Сборная U21",
        { focusComp: "national_u21" }
      );
      push(
        e4,
        `Главное, чтобы на матчах сборной не было «чемоданного настроения» — зритель сразу чувствует, когда команда бьётся за страну, а не просто отбывает товарищескую повинность.`,
        "Настрой сборной",
        { focusComp: "national" }
      );
      push(
        e0,
        `Согласен на сто процентов: полные трибуны в городах России и выездные матчи требуют максимальной самоотдачи с первой минуты.`,
        "Болельщики и сборная"
      );
      push(
        mor,
        `В играх сборной часто работает тренд на активность после перерыва — свежесть замен решает исход во втором тайме.`,
        "Тренды сборной"
      );
      push(
        host,
        `Отличные наблюдения. И вот теперь мы подходим к самому азартному разделу нашего ночного эфира — конкретным прогнозам, коэффициентам и ставкам экспертов!`,
        "Переход к ставкам"
      );
      push(
        mor,
        `Мои графики и коэффициенты уже на экране — готов спорить с любым в этой студии!`,
        "Анонс ставок"
      );
    }

    if (actIndex === 4) {
      push(
        host,
        `Пятый блок — «Ставки и пари экспертов»! У нас на столе ближайшие матчи календаря и официальная линия котировок. ${mor.shortName}, слово тебе первому!`,
        "Ставки экспертов"
      );
      if (bets.length) {
        bets.forEach((b, idx) => {
          const exProf = EXPERT_MAP.get(b.expertId) || experts[idx % experts.length];
          const oppProf = experts[(idx + 2) % experts.length];
          push(
            host,
            `Матч #${idx + 1}: «${b.homeName}» — «${b.awayName}» (${b.compLabel}, ${b.matchDate} в ${b.matchTime}). ${exProf.shortName}, какой твой выбор?`,
            "Линия и ставка",
            { focusComp: b.comp, focusFixtureId: b.fixtureId, focusTeamId: b.homeId, focusTeamName: b.homeName, betId: b.id }
          );
          push(
            exProf,
            `Я беру ставку «${b.pickLabel}» за коэффициент ${b.odd.toFixed(2)} (сумма ${b.stake} ₽). Почему так: ${b.rationale} Вижу в этом варианте отличный баланс риска и логики!`,
            "Ставка эксперта",
            { focusComp: b.comp, focusFixtureId: b.fixtureId, betId: b.id }
          );
          push(
            oppProf,
            idx % 2 === 0
              ? `Смело за ${b.odd.toFixed(2)}, но не забывай, как плотно умеет закрываться «${b.awayName}» на выезде. Первый гол здесь может полностью перевернуть сценарий.`
              : `А мне этот вариант нравится! Если «${b.homeName}» с первых минут включит высокий прессинг, твоя ставка «${b.pickLabel}» может доехать ещё до 70-й минуты.`,
            "Обсуждение ставки",
            { focusComp: b.comp, focusFixtureId: b.fixtureId, betId: b.id }
          );
        });
      } else {
        push(
          mor,
          `Календарь ждёт публикации новых туров, поэтому сегодня мы фиксируем аналитические ориентиры: в первых турах после пауз чаще всего играют «тотал меньше 2.5» и ничейные первые таймы.`,
          "Рынок и тренды"
        );
      }

      if (up0) {
        push(
          e1,
          `По матчу «${up0.homeName}» — «${up0.awayName}» добавлю чисто тактический штрих: котировки на П1 (${up0.odds.odd1}) против П2 (${up0.odds.odd2}) показывают осторожность букмекеров, но домашнее поле тут весит немало.`,
          "Анализ коэффициентов",
          { focusComp: up0.comp, focusFixtureId: up0.id }
        );
      }
      if (up1) {
        push(
          e2,
          `А в паре «${up1.homeName}» — «${up1.awayName}» обратите внимание на линию тотала (ТБ 2.5 — ${up1.odds.oddOver25}, ТМ 2.5 — ${up1.odds.oddUnder25}). Статистика забитых мячей намекает на живой, открытый футбол.`,
          "Анализ тоталов",
          { focusComp: up1.comp, focusFixtureId: up1.id }
        );
      }
      if (up2 || upFnl) {
        const tgt = upFnl || up2;
        push(
          e4,
          `Любителям надёжных двойных шансов стоит присмотреться к встрече «${tgt.homeName}» — «${tgt.awayName}»: 1Х за ${tgt.odds.odd1X} выглядит максимально прагматично.`,
          "Двойной шанс",
          { focusComp: tgt.comp, focusFixtureId: tgt.id }
        );
      }
      push(
        mor,
        `Все ставки записаны в протокол студии! Завтра ровно в 00:01 МСК мы без всяких оправданий проверим, у кого купон позеленел, а кто отдал очки банку.`,
        "Фиксация ставок"
      );
      push(
        host,
        `Купоны приняты и зафиксированы в рейтинге экспертов. Переходим к заключительному акту: ожидания от сезона и ночной блиц!`,
        "Переход к финалу"
      );
    }

    if (actIndex === 5) {
      push(
        host,
        `Финальный шестой блок! Вопрос к каждому эксперту в формате блица: главные ожидания от ближайшей недели и главный прогноз на концовку сезона ${snap.season}?`,
        "Ожидания и блиц"
      );
      if (top1 && top2) {
        push(
          e0,
          `Я жду, что разрыв между «${top1.name}» и «${top2.name}» продержится до самого финиша, а судьба золота решится в очной дуэли или в последнем туре. Интрига в этом сезоне живая!`,
          "Чемпионская гонка",
          { focusComp: "rpl", focusTeamId: top1.id, focusTeamName: top1.name }
        );
      }
      if (s0) {
        push(
          e1,
          `Мой личный прогноз: ${s0.name} удержит планку и заберёт звание лучшего бомбардира, если избежит микротравм и дисквалификаций.`,
          "Прогноз на бомбардира",
          { focusPlayerId: s0.id, focusPlayerName: s0.name }
        );
      }
      if (fnl0) {
        push(
          e2,
          `По ФНЛ скажу твёрдо: «${fnl0.name}» сейчас самый сбалансированный клуб лиги по организации игры и точно должен забирать прямую путёвку в элиту.`,
          "Прогноз на ФНЛ",
          { focusComp: "fnl", focusTeamId: fnl0.id, focusTeamName: fnl0.name }
        );
      }
      push(
        e4,
        `А я жду громкой сенсации в Кубке России — минимум один клуб из Первой лиги или Пути регионов дойдёт до поздних стадий и попортит кровь грандам РПЛ!`,
        "Прогноз на Кубок",
        { focusComp: "cup" }
      );
      push(
        mor,
        `Моё ожидание простое: пусть в следующих турах будет больше смелого атакующего футбола и голов после 80-й минуты — и зрителям кайф, и наши ставки на «Обе забьют» зайдут!`,
        "Ожидания"
      );
      push(
        e0,
        `Плюс ждём ярких матчей от наших клубов, честного судейства без лишних пауз VAR и новых молодых фамилий из академий.`,
        "Блиц"
      );
      push(
        e1,
        `И главное — берегите игроков от травм в плотном графике, потому что лучшие матчи всегда получаются в оптимальных составах.`,
        "Блиц"
      );
      push(
        e2,
        `Тренеры сейчас под колоссальным давлением, но именно в такие месяцы рождаются сильные тактические команды.`,
        "Блиц"
      );
      push(
        e4,
        `Споров у нас сегодня было море, и это здорово — значит, наш футбол никого не оставляет равнодушным даже глубокой ночью!`,
        "Итог эфира"
      );
      push(
        mor,
        `Всем удачных прогнозов и красивых голов — завтра увидимся и сверим статистику нашего банковского зачёта.`,
        "Закрытие"
      );
      push(
        host,
        `На этом наш сегодняшний выпуск «Ночного разбора» на «Матч ТВ» подходит к концу. Более десяти минут живой аналитики, цифр, споров и ставок — всё это остаётся в архиве выпуска.`,
        "Закрытие эфира"
      );
      push(
        host,
        `Спасибо ${e0.shortName}, ${e1.shortName}, ${e2.shortName}, ${mor.shortName} и ${e4.shortName} за блестящий эфир, а вам, друзья, — за то, что были с нами! До встречи завтра ровно в 00:01 по Москве!`,
        "Закрытие эфира"
      );
    }

    return out;
  }

  function calibrateAndAssembleShow(
    rawActsLines: any[][],
    host: MatchTvExpertProfile,
    experts: MatchTvExpertProfile[],
    cast: MatchTvExpertProfile[],
    snap: ReturnType<typeof collectStudioSnapshot>,
    bets: MatchTvExpertBet[],
    settledPrevSummary: MatchTvEpisode["settledPrevSummary"],
    rng: () => number,
    generatedBy: "ai" | "hybrid" | "engine",
    episodeId: string,
    episodeNumber: number,
    dateStr: string,
    airStartedAt: number
  ): MatchTvEpisode {
    // Гарантируем, что каждая реплика валидна, и добиваем плотность, чтобы суммарная длительность
    // попала строго в 10–15 минут (630–870 сек, цель ~760 сек = 12 мин 40 сек).
    const actsCopy = rawActsLines.map((arr) => [...arr]);
    const validCastIds = new Set(cast.map((c) => c.id));

    const fillerLinesByAct = (actIdx: number): Array<{ speakerId: string; text: string; topicTag: string }> => {
      const top1 = snap.rplLeaders[0]?.name || "лидер РПЛ";
      const top2 = snap.rplLeaders[1]?.name || "главный преследователь";
      const fnl1 = snap.fnlLeaders[0]?.name || "лидер Первой лиги";
      const sc0 = snap.topScorers[0]?.name || "лучший бомбардир";
      const e0 = experts[0], e1 = experts[1], e2 = experts[2], mor = experts[3], e4 = experts[4];
      const byAct: Record<number, Array<{ speakerId: string; text: string; topicTag: string }>> = {
        0: [
          { speakerId: e1.id, text: `Ещё одна важная деталь игрового дня: интенсивность прессинга в первых таймах заметно выросла по сравнению со стартом сезона, команды меньше катают мяч поперёк поля.`, topicTag: "Темп лиги" },
          { speakerId: e4.id, text: `И зритель это чувствует: когда мяч не застревает в центре поля, даже нулевая ничья смотрится на одном дыхании.`, topicTag: "Зрелищность" },
          { speakerId: host.id, text: `К тому же цена каждой осечки сейчас выросла вдвое — потерянные очки осенью и весной аукаются на финише.`, topicTag: "Интрига" },
        ],
        1: [
          { speakerId: e2.id, text: `По цифрам обороны в РПЛ виден тренд: команды из верхней пятёрки допускают у своих ворот заметно меньше ударов из пределов штрафной.`, topicTag: "Статистика обороны" },
          { speakerId: e0.id, text: `А в середине таблицы разрыв между 7-м и 12-м местом буквально пара побед — одно удачное окно, и ты уже претендуешь на верхнюю половину.`, topicTag: "Таблица РПЛ" },
          { speakerId: e1.id, text: `В ФНЛ «${fnl1}» тоже держит марку именно за счёт дисциплины дома — на своём стадионе очки отдают крайне редко.`, topicTag: "ФНЛ дома" },
        ],
        2: [
          { speakerId: e0.id, text: `Если разбирать игру «${top1}» и «${top2}» в атаке, то ключевое отличие — скорость принятия решения в финальной трети, когда защитники ещё не успели сесть в линию.`, topicTag: "Атака лидеров" },
          { speakerId: mor.id, text: `Кстати, по индивидуальным тоталам ${sc0} входит в топ-3 игроков, на чьи голы публика ставит чаще всего в этом сезоне.`, topicTag: "Игрок в тренде" },
          { speakerId: e4.id, text: `Главное, чтобы молодые ребята не ловили звёздную болезнь после двух удачных туров — стабильность важнее одного яркого хайлайта.`, topicTag: "Психология" },
        ],
        3: [
          { speakerId: e1.id, text: `Отмечу работу селекционных отделов: сейчас клубы гораздо внимательнее изучают характер игрока перед подписанием, чтобы не ломать атмосферу в раздевалке.`, topicTag: "Селекция" },
          { speakerId: e2.id, text: `В национальной команде тренерский штаб тоже держит руку на пульсе — смотрят не только грандов, но и тех, кто стабильно играет в регионах.`, topicTag: "Сборная" },
          { speakerId: host.id, text: `И конкуренция за каждую позицию в заявке сборной от этого только острее.`, topicTag: "Сборная" },
        ],
        4: [
          { speakerId: mor.id, text: `Напомню правило дистанции: не стоит гнаться за экспрессом из пяти событий, гораздо надёжнее одиночные ставки с холодным расчётом и понятной мотивацией.`, topicTag: "Управление банком" },
          { speakerId: e4.id, text: `Но иногда интуиция бывшего игрока чувствует апсет раньше любой математической модели — я за смелые решения!`, topicTag: "Споры о ставках" },
          { speakerId: e0.id, text: `Самое главное — учитывать составы за час до стартового свистка, потому что одна неожиданная травма на разминке меняет весь расклад.`, topicTag: "Предматч" },
        ],
        5: [
          { speakerId: e1.id, text: `Ждём от предстоящего уик-энда качественных газонов, минимум судейских скандалов и максимум футбола, который захочется пересматривать.`, topicTag: "Ожидания" },
          { speakerId: e2.id, text: `Поддерживаю — пусть всё решается на футбольном поле, а цифры в таблице лишь честно отражают проделанную работу.`, topicTag: "Итоги" },
        ],
      };
      return byAct[actIdx] || [];
    };

    // Первый проход — соберём все реплики и посмотрим длительность
    const calcTotalDuration = () => {
      let tot = 0;
      for (const arr of actsCopy) {
        for (const item of arr) tot += estimateReplicaSec(item.text);
      }
      return tot;
    };

    // Если меньше ~650 сек (менее 10 мин 50 сек), добавляем осмысленные студийные реплики из пула
    let totalSec = calcTotalDuration();
    let safety = 0;
    while (totalSec < TARGET_MIN_SEC + 35 && safety < 24) {
      const actIdx = safety % 6;
      const fillers = fillerLinesByAct(actIdx);
      const picked = fillers[Math.floor(safety / 6) % fillers.length];
      if (picked && !actsCopy[actIdx].some((x) => x.text === picked.text)) {
        // Вставляем перед последней фразой акта
        const pos = Math.max(1, actsCopy[actIdx].length - 1);
        actsCopy[actIdx].splice(pos, 0, { ...picked });
      } else {
        // Добавляем живую короткую дискуссионную реплику по контексту
        const exA = experts[safety % experts.length];
        const exB = experts[(safety + 2) % experts.length];
        const topClub = snap.rplLeaders[safety % Math.max(1, snap.rplLeaders.length)]?.name || "фаворита";
        const synthText =
          safety % 2 === 0
            ? `${exB.shortName}, ты прав по структуре, но посмотри на календарь «${topClub}» в ближайших турах: там три сложных матча подряд, где скамейка станет решающим фактором.`
            : `Поддержу ${exA.shortName}: именно на таком отрезке сезона проявляется класс игроков, которые умеют дожимать соперника на морально-волевых качествах.`;
        const pos = Math.max(1, actsCopy[actIdx].length - 1);
        actsCopy[actIdx].splice(pos, 0, { speakerId: exA.id, text: synthText, topicTag: "Дискуссия в студии" });
      }
      totalSec = calcTotalDuration();
      safety++;
    }

    // Теперь собираем плоский список реплик с точными таймингами
    const flatLines: MatchTvShowLine[] = [];
    const actsMeta: MatchTvShowAct[] = [];
    let cursorSec = 0;
    let lineIdx = 0;

    for (let aIdx = 0; aIdx < 6; aIdx++) {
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
          betId: raw.betId,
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

    // Если суммарное время всё ещё < TARGET_MIN_SEC или > TARGET_MAX_SEC, мягко масштабируем durationSec внутри [5..13] сек
    if (cursorSec < TARGET_MIN_SEC || cursorSec > TARGET_MAX_SEC) {
      const target = cursorSec < TARGET_MIN_SEC ? Math.max(TARGET_MIN_SEC + 45, 720) : Math.min(TARGET_MAX_SEC - 20, 840);
      const scale = target / Math.max(1, cursorSec);
      let c = 0;
      for (const ln of flatLines) {
        const newDur = Math.max(5, Math.min(13, Math.round(ln.durationSec * scale)));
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

    const title = SHOW_TITLES[episodeNumber % SHOW_TITLES.length];
    const highlights: string[] = [];
    if (snap.rplLeaders[0]) highlights.push(`Лидер РПЛ: ${snap.rplLeaders[0].name} (${snap.rplLeaders[0].pts} очк.)`);
    if (snap.fnlLeaders[0]) highlights.push(`Лидер ФНЛ: ${snap.fnlLeaders[0].name} (${snap.fnlLeaders[0].pts} очк.)`);
    if (snap.topScorers[0]) highlights.push(`Бомбардир: ${snap.topScorers[0].name} (${snap.topScorers[0].goals} г.)`);
    if (bets.length) highlights.push(`Ставки экспертов: ${bets.length} купон(а) с коэф. до ${Math.max(...bets.map((b) => b.odd)).toFixed(2)}`);

    return {
      id: episodeId,
      episodeNumber,
      dateStr,
      dateLabelRu: ctx.ruDateStr(dateStr),
      season: snap.season,
      title,
      subtitle: `Выпуск №${episodeNumber} · ${ctx.ruDateStr(dateStr)} · 00:01 МСК · ${flatLines.length} реплик (${Math.floor(cursorSec / 60)} мин ${String(cursorSec % 60).padStart(2, "0")} сек)`,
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
      bets,
      settledPrevSummary,
      highlights,
      snapshotMeta: {
        doneMatchesCount: snap.doneMatches.length,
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
    bets: MatchTvExpertBet[],
    settledPrev: MatchTvEpisode["settledPrevSummary"]
  ): Promise<any[] | null> {
    const aDef = ACT_DEFS[actIndex];
    const castProfiles = [host, ...experts]
      .map((p) => `- ${p.id} (${p.name}, ${p.badge}): ${p.specialty}. Стиль ставок: ${p.bettingStyle}`)
      .join("\n");

    let contextData = "";
    if (actIndex === 0) {
      contextData = JSON.stringify({
        dateStr: snap.dateStr,
        settledPrevBets: settledPrev.slice(0, 5),
        recentMatches: snap.doneMatches.slice(0, 6),
      });
    } else if (actIndex === 1) {
      contextData = JSON.stringify({
        rplTop: snap.rplLeaders,
        rplBottom: snap.rplBottom,
        fnlTop: snap.fnlLeaders,
        cupAndFnlDone: snap.doneMatches.filter((m) => m.comp === "fnl" || m.comp === "cup").slice(0, 4),
      });
    } else if (actIndex === 2) {
      contextData = JSON.stringify({
        topScorers: snap.topScorers,
        rplStars: snap.topRplStars,
        fnlStars: snap.topFnlStars,
        rplTopTeams: snap.rplLeaders.slice(0, 4),
      });
    } else if (actIndex === 3) {
      contextData = JSON.stringify({
        transfers: snap.transfers,
        foreignOffers: snap.foreignOffers,
        nationalMainTitle: snap.nationalMainTitle,
        nationalMainNext: snap.nationalMainNext,
        nationalU21Next: snap.nationalU21Next,
        ruleNote: "В ФНЛ зарубежные топ-клубы не приходят — только редкие скромные клубы и слабые лиги.",
      });
    } else if (actIndex === 4) {
      contextData = JSON.stringify({
        studioBets: bets.map((b) => ({
          id: b.id,
          expertId: b.expertId,
          expertName: b.expertName,
          match: `${b.homeName} — ${b.awayName}`,
          comp: b.compLabel,
          pick: b.pickLabel,
          odd: b.odd,
          stake: b.stake,
          rationale: b.rationale,
        })),
        upcoming: snap.upcomingMatches.slice(0, 6),
      });
    } else {
      contextData = JSON.stringify({
        season: snap.season,
        rplLeaders: snap.rplLeaders.slice(0, 3),
        fnlLeaders: snap.fnlLeaders.slice(0, 3),
        topScorer: snap.topScorers[0],
        upcomingCount: snap.upcomingMatches.length,
      });
    }

    const sys = `Ты — сценарист ночной футбольной аналитической телепрограммы «Ночной разбор» на российском телеканале «Матч ТВ» (выход в 00:01 МСК).
Пиши живым разговорным русским языком, как настоящие российские футбольные эксперты в телестудии: с аргументами, спорами, перебивками, цифрами из таблицы и статистики, юмором и уважением к реальным фактам из переданного JSON.
НИКОГДА не выдумывай несуществующие матчи, голы или счета, опирайся на предоставленные данные. Отвечай строго в JSON.`;

    const prompt = `Напиши сценарий Блока ${actIndex + 1}/6: «${aDef.title}» (${aDef.subtitle}).
Участники в студии (используй ТОЛЬКО их speakerId):
${castProfiles}

Данные реального сезона:
${contextData}

Требования:
- Верни JSON-объект вида { "lines": [ { "speakerId": "...", "text": "...", "topicTag": "...", "betId": "..." } ] }.
- Ровно 17–19 содержательных реплик в этом блоке (каждая 16–32 слова, живая студийная речь, споры экспертов друг с другом по именам).
- Ведущий (${host.id}) открывает и направляет дискуссию, эксперты активно спорят, приводят статистику, оценивают игроков, клубы, турниры и ставки.
${actIndex === 4 ? "- Обязательно обсуди КАЖДУЮ ставку из studioBets с указанием точного коэффициента и betId!" : ""}`;

    try {
      const parsed = await ctx.llmJSON(sys, prompt, {
        json: true,
        task: `matchtv_show_act_${actIndex + 1}`,
        max: 4800,
      });
      const lines = Array.isArray(parsed?.lines) ? parsed.lines : Array.isArray(parsed) ? parsed : null;
      if (!lines || lines.length < 10) return null;
      const validIds = new Set([host.id, ...experts.map((e) => e.id)]);
      return lines
        .filter((l: any) => l && typeof l.text === "string" && l.text.trim().length > 10)
        .map((l: any, idx: number) => ({
          speakerId: validIds.has(String(l.speakerId)) ? String(l.speakerId) : idx === 0 ? host.id : experts[idx % experts.length].id,
          text: String(l.text).trim(),
          topicTag: String(l.topicTag || aDef.title).slice(0, 60),
          betId: l.betId ? String(l.betId) : undefined,
        }));
    } catch {
      return null;
    }
  }

  async function renderShowPosterPng(episode: MatchTvEpisode): Promise<Buffer | undefined> {
    if (!ctx.renderSvgToPngBuffer) return undefined;
    const min = Math.floor(episode.durationSec / 60);
    const sec = episode.durationSec % 60;
    const castStr = episode.cast.map((c) => c.shortName).join(" · ");
    const betsLines = episode.bets.slice(0, 4).map((b, i) => {
      const y = 398 + i * 44;
      return `
        <rect x="64" y="${y}" width="1072" height="36" rx="8" fill="#162133" stroke="#26354d" stroke-width="1"/>
        <text x="82" y="${y + 23}" fill="#fbbf24" font-size="16" font-weight="700" font-family="Liberation Sans">${ctx.esc(b.expertName)}:</text>
        <text x="235" y="${y + 23}" fill="#f1f5f9" font-size="16" font-weight="600" font-family="Liberation Sans">${ctx.esc(b.homeName)} — ${ctx.esc(b.awayName)} · ${ctx.esc(b.pickLabel)}</text>
        <text x="1116" y="${y + 23}" text-anchor="end" fill="#4ade80" font-size="16" font-weight="700" font-family="JetBrains Mono">кф ${b.odd.toFixed(2)}</text>
      `;
    }).join("");

    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#070c17"/>
      <stop offset="55%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#2a0a12"/>
    </linearGradient>
    <linearGradient id="redBar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#dc2626"/>
      <stop offset="100%" stop-color="#991b1b"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="675" fill="url(#bg)"/>
  <circle cx="1050" cy="120" r="240" fill="#dc2626" opacity="0.09"/>
  <circle cx="160" cy="590" r="220" fill="#16a34a" opacity="0.07"/>
  <rect x="64" y="48" width="166" height="40" rx="8" fill="url(#redBar)"/>
  <text x="147" y="75" text-anchor="middle" fill="#ffffff" font-size="19" font-weight="800" font-family="Liberation Sans">МАТЧ ТВ · 00:01</text>
  <rect x="246" y="48" width="210" height="40" rx="8" fill="#1e293b" stroke="#334155"/>
  <text x="351" y="74" text-anchor="middle" fill="#f8fafc" font-size="16" font-weight="700" font-family="Liberation Sans">ВЫПУСК №${episode.episodeNumber}</text>
  <text x="1136" y="75" text-anchor="end" fill="#cbd5e1" font-size="18" font-weight="600" font-family="Liberation Sans">${ctx.esc(episode.dateLabelRu)}</text>

  <text x="64" y="152" fill="#ffffff" font-size="44" font-weight="800" font-family="Liberation Sans">НОЧНОЙ РАЗБОР</text>
  <text x="64" y="192" fill="#94a3b8" font-size="22" font-weight="600" font-family="Liberation Sans">Аналитика РПЛ, ФНЛ, Кубка и Сборной · Игроки · Ставки экспертов</text>

  <rect x="64" y="220" width="1072" height="58" rx="10" fill="#111b2e" stroke="#24324b"/>
  <text x="86" y="255" fill="#e2e8f0" font-size="18" font-weight="600" font-family="Liberation Sans">В студии: ${ctx.esc(castStr)}</text>

  <rect x="64" y="294" width="340" height="68" rx="10" fill="#111b2e" stroke="#dc2626" stroke-width="1.5"/>
  <text x="86" y="324" fill="#fca5a5" font-size="14" font-weight="700" font-family="Liberation Sans">ХРОНОМЕТРАЖ ЭФИРА</text>
  <text x="86" y="349" fill="#ffffff" font-size="22" font-weight="800" font-family="JetBrains Mono">${min} мин ${String(sec).padStart(2, "0")} сек</text>

  <rect x="424" y="294" width="340" height="68" rx="10" fill="#111b2e" stroke="#24324b"/>
  <text x="446" y="324" fill="#93c5fd" font-size="14" font-weight="700" font-family="Liberation Sans">ДИСКУССИЯ В СТУДИИ</text>
  <text x="446" y="349" fill="#ffffff" font-size="22" font-weight="800" font-family="JetBrains Mono">${episode.replicaCount} реплик · 6 блоков</text>

  <rect x="784" y="294" width="352" height="68" rx="10" fill="#111b2e" stroke="#24324b"/>
  <text x="806" y="324" fill="#fde047" font-size="14" font-weight="700" font-family="Liberation Sans">СТАВКИ НА ДЕНЬ</text>
  <text x="806" y="349" fill="#ffffff" font-size="22" font-weight="800" font-family="JetBrains Mono">${episode.bets.length} прогноз(а) экспертов</text>

  ${betsLines}

  <text x="64" y="625" fill="#94a3b8" font-size="17" font-weight="600" font-family="Liberation Sans">Смотрите прямую текстовую трансляцию студии на сайте во вкладке «📺 Матч ТВ»</text>
</svg>`;

    return await ctx.renderSvgToPngBuffer(svg, 1800);
  }

  function buildActTelegramHtml(episode: MatchTvEpisode, actIndex: number): string {
    const act = episode.acts[actIndex];
    const lines = episode.lines.filter((l) => l.actIndex === actIndex);
    const out: string[] = [
      `📺 <b>МАТЧ ТВ · «НОЧНОЙ РАЗБОР» (Выпуск №${episode.episodeNumber})</b>`,
      `🎬 <b>Блок ${actIndex + 1}/6: ${ctx.esc(act?.title || "")}</b>`,
      "",
    ];
    // Отбираем самые острые и емкие реплики блока для аккуратного поста в Telegram (укладываемся в ~2800 символов)
    const step = lines.length > 10 ? 2 : 1;
    for (let i = 0; i < lines.length; i += step) {
      const ln = lines[i];
      out.push(`🎙 <b>${ctx.esc(ln.speakerName)}:</b> «${ctx.esc(ln.text)}»`);
    }
    if (actIndex === 4 && episode.bets.length) {
      out.push("", `💰 <b>Ставки студии:</b>`);
      for (const b of episode.bets) {
        out.push(`• <b>${ctx.esc(b.expertName)}:</b> ${ctx.esc(b.homeName)} — ${ctx.esc(b.awayName)} → <b>${ctx.esc(b.pickLabel)}</b> (кф ${b.odd.toFixed(2)}, ${b.stake} ₽)`);
      }
    }
    const siteUrl = String(ctx.getDb()?.settings?.siteUrl || "").trim().replace(/\/+$/, "");
    if (siteUrl) {
      out.push("", `🔴 Полный эфир (${episode.replicaCount} реплик, ${Math.floor(episode.durationSec / 60)} мин): ${ctx.esc(siteUrl)}/#/tv`);
    }
    return out.join("\n").trim();
  }

  function scheduleTelegramPacedBroadcast(episode: MatchTvEpisode, posterBuffer?: Buffer) {
    if (process.env.NODE_ENV === "test") return;
    if (ctx.isTelegramNightlyShowEnabled && !ctx.isTelegramNightlyShowEnabled()) return;
    if (!ctx.deliverShowToTelegram) return;

    for (const t of activeTelegramTimers) clearTimeout(t);
    activeTelegramTimers = [];

    const introLines = [
      `🔴 <b>В ЭФИРЕ «МАТЧ ТВ» · 00:01 МСК</b>`,
      `📺 <b>${ctx.esc(episode.title)}</b> (Выпуск №${episode.episodeNumber})`,
      `⏱ Длительность: <b>${Math.floor(episode.durationSec / 60)} мин ${String(episode.durationSec % 60).padStart(2, "0")} сек</b> · <b>${episode.replicaCount} реплик</b> в 6 блоках`,
      `🎙 В студии: ${ctx.esc(episode.cast.map((c) => c.name).join(", "))}`,
      "",
      ...(episode.highlights || []).map((h) => `• ${ctx.esc(h)}`),
    ];
    const siteUrl = String(ctx.getDb()?.settings?.siteUrl || "").trim().replace(/\/+$/, "");
    if (siteUrl) introLines.push("", `▶️ Смотреть прямой эфир (все ${episode.replicaCount} реплик): ${ctx.esc(siteUrl)}/#/tv`);
    const introHtml = introLines.join("\n").trim();

    // Стартовый анонс + постер сразу
    void ctx.deliverShowToTelegram({
      episode,
      posterBuffer,
      kind: "nightly_show_intro",
      textHtml: introHtml,
      captionHtml: introHtml,
    });

    // 6 блоков распределяются по реальному хронометражу шоу (10–15 минут)
    for (let aIdx = 0; aIdx < episode.acts.length; aIdx++) {
      const act = episode.acts[aIdx];
      const delayMs = aIdx === 0 ? 12_000 : Math.max(25_000, Math.round(act.startSec * 1000));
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
    publishTelegram?: boolean;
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

      // Сначала подводим итоги ставок из прошлых выпусков
      const settledPrevSummary = settlePendingBets();

      const snap = collectStudioSnapshot(dateStr);
      const { host, experts, cast } = buildDailyPanelCast(dateStr + (opts?.force ? `::${Date.now()}` : ""));
      const episodeNumber = (store.episodes[0]?.episodeNumber || 0) + 1;
      const episodeId = `mtv_${dateStr.replace(/-/g, "")}_${episodeNumber}`;
      const rng = makeRng(`ep::${episodeId}`);

      const bets = buildEpisodeBets(episodeId, dateStr, experts, snap);

      const useAi = opts?.useAi !== false && ctx.hasLlmKeys();
      let aiActsCount = 0;
      const actsRawLines: any[][] = [];

      if (useAi) {
        try {
          await ctx.runWithAiCtx(7, async () => {
            for (let aIdx = 0; aIdx < 6; aIdx++) {
              const aiRes = await generateActWithAi(aIdx, host, experts, snap, bets, settledPrevSummary);
              if (aiRes && aiRes.length >= 12) {
                actsRawLines[aIdx] = aiRes;
                aiActsCount++;
              } else {
                actsRawLines[aIdx] = buildDeterministicActLines(aIdx, host, experts, snap, bets, settledPrevSummary, rng);
              }
            }
          });
        } catch {
          for (let aIdx = 0; aIdx < 6; aIdx++) {
            if (!actsRawLines[aIdx]) {
              actsRawLines[aIdx] = buildDeterministicActLines(aIdx, host, experts, snap, bets, settledPrevSummary, rng);
            }
          }
        }
      } else {
        for (let aIdx = 0; aIdx < 6; aIdx++) {
          actsRawLines[aIdx] = buildDeterministicActLines(aIdx, host, experts, snap, bets, settledPrevSummary, rng);
        }
      }

      const generatedBy: MatchTvEpisode["generatedBy"] =
        aiActsCount === 6 ? "ai" : aiActsCount > 0 ? "hybrid" : "engine";

      const airStartedAt = opts?.airLive === false ? 0 : Date.now();
      const episode = calibrateAndAssembleShow(
        actsRawLines,
        host,
        experts,
        cast,
        snap,
        bets,
        settledPrevSummary,
        rng,
        generatedBy,
        episodeId,
        episodeNumber,
        dateStr,
        airStartedAt
      );

      // Удаляем старый выпуск за эту дату при принудительной перегенерации
      store.episodes = [episode, ...store.episodes.filter((x) => x.dateStr !== dateStr)].slice(0, 20);
      rebuildExpertStats();
      ctx.save();

      if (opts?.publishTelegram) {
        const poster = await renderShowPosterPng(episode).catch(() => undefined);
        scheduleTelegramPacedBroadcast(episode, poster);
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

  async function runDaily0001Show(dateStr?: string, force = false): Promise<{ ok: boolean; episode?: MatchTvEpisode; skipped?: boolean }> {
    const msk = ctx.nowMskParts();
    const targetDate = dateStr || msk.dateStr;
    const store = ensureStore();
    if (!force && store.lastAutoAirDate === targetDate && store.episodes.some((e) => e.dateStr === targetDate)) {
      return { ok: true, skipped: true };
    }
    store.lastAutoAirDate = targetDate;
    ctx.save();

    const episode = await generateEpisode({
      dateStr: targetDate,
      force,
      useAi: true,
      airLive: true,
      publishTelegram: true,
    });
    return { ok: true, episode };
  }

  function getLiveStateSummary() {
    const store = ensureStore();
    const latest = store.episodes[0] || null;
    if (!latest) {
      return {
        active: false,
        hasEpisode: false,
      };
    }
    const now = Date.now();
    const started = Number(latest.airStartedAt || 0);
    const elapsedSec = started > 0 ? Math.max(0, Math.floor((now - started) / 1000)) : latest.durationSec;
    const isLive = started > 0 && elapsedSec < latest.durationSec;
    const curLine = isLive
      ? latest.lines.find((l) => elapsedSec >= l.startSec && elapsedSec < l.endSec) || latest.lines[latest.lines.length - 1]
      : null;

    return {
      active: isLive,
      hasEpisode: true,
      episodeId: latest.id,
      episodeNumber: latest.episodeNumber,
      title: latest.title,
      dateStr: latest.dateStr,
      dateLabelRu: latest.dateLabelRu,
      airStartedAt: latest.airStartedAt,
      durationSec: latest.durationSec,
      replicaCount: latest.replicaCount,
      elapsedSec: isLive ? elapsedSec : latest.durationSec,
      currentSpeaker: curLine?.speakerName || null,
      currentActTitle: curLine?.actTitle || null,
      betsCount: latest.bets?.length || 0,
    };
  }

  async function buildTelegramPreviewPackage(dateStr?: string) {
    const store = ensureStore();
    const targetDate = dateStr || ctx.nowMskParts().dateStr;
    let ep = store.episodes.find((e) => e.dateStr === targetDate) || store.episodes[0];
    if (!ep) {
      ep = await generateEpisode({ dateStr: targetDate, useAi: false, airLive: false, publishTelegram: false });
    }
    const posterBuffer = (await renderShowPosterPng(ep).catch(() => undefined)) || Buffer.alloc(0);
    const html = [
      `📺 <b>МАТЧ ТВ · «НОЧНОЙ РАЗБОР» (Выпуск №${ep.episodeNumber} · 00:01 МСК)</b>`,
      `⏱ Длительность: <b>${Math.floor(ep.durationSec / 60)} мин ${String(ep.durationSec % 60).padStart(2, "0")} сек</b> · <b>${ep.replicaCount} реплик</b> (~${ep.avgSecPerReplica} сек/реплика)`,
      `🎙 В студии: ${ctx.esc(ep.cast.map((c) => c.name).join(", "))}`,
      "",
      buildActTelegramHtml(ep, 4),
    ].join("\n");
    return {
      title: `${ep.title} (Выпуск №${ep.episodeNumber})`,
      subtitle: `${ep.dateLabelRu} · ${ep.replicaCount} реплик · ${Math.floor(ep.durationSec / 60)} мин ${String(ep.durationSec % 60).padStart(2, "0")} сек`,
      text: html,
      caption: `🔴 <b>МАТЧ ТВ · 00:01 МСК · «НОЧНОЙ РАЗБОР» №${ep.episodeNumber}</b> (${ep.replicaCount} реплик, ${Math.floor(ep.durationSec / 60)} мин)`,
      photoBuffer: posterBuffer,
      episode: ep,
    };
  }

  function nextMidnightCountdownSec(): number {
    const now = new Date();
    const mskNow = new Date(now.getTime() + 3 * 3600_000);
    const next = new Date(mskNow);
    next.setUTCHours(0, 1, 0, 0);
    if (next.getTime() <= mskNow.getTime()) {
      next.setUTCDate(next.getUTCDate() + 1);
    }
    return Math.max(0, Math.round((next.getTime() - mskNow.getTime()) / 1000));
  }

  function registerRoutes(app: Express) {
    app.get("/api/tv/current", (_req: Request, res: Response) => {
      settlePendingBets();
      const store = ensureStore();
      const latest = store.episodes[0] || null;
      const archiveMeta = store.episodes.map((ep) => ({
        id: ep.id,
        episodeNumber: ep.episodeNumber,
        dateStr: ep.dateStr,
        dateLabelRu: ep.dateLabelRu,
        title: ep.title,
        durationSec: ep.durationSec,
        replicaCount: ep.replicaCount,
        avgSecPerReplica: ep.avgSecPerReplica,
        betsCount: ep.bets?.length || 0,
        generatedBy: ep.generatedBy,
        airStartedAt: ep.airStartedAt,
      }));
      const leaderboard = Object.values(store.expertStats || {}).sort(
        (a: any, b: any) => b.net - a.net || b.won - a.won || b.totalBets - a.totalBets
      );
      res.json({
        ok: 1,
        serverNow: Date.now(),
        mskNow: ctx.nowMskParts(),
        nextBroadcastInSec: nextMidnightCountdownSec(),
        liveState: getLiveStateSummary(),
        episode: latest,
        archiveMeta,
        expertLeaderboard: leaderboard,
        expertsCatalog: MATCHTV_EXPERTS,
      });
    });

    app.get("/api/tv/episodes/:id", (req: Request, res: Response) => {
      settlePendingBets();
      const store = ensureStore();
      const ep = store.episodes.find((x) => x.id === req.params.id);
      if (!ep) return ctx.fail(res, "Выпуск телепрограммы не найден", 404);
      res.json({ ok: 1, serverNow: Date.now(), episode: ep });
    });

    app.post("/api/admin/tv/generate", ctx.admin, async (req: Request, res: Response) => {
      try {
        const useAi = req.body?.useAi !== false;
        const airLive = req.body?.airLive !== false;
        const publishTelegram = Boolean(req.body?.publishTelegram);
        const dateStr = typeof req.body?.dateStr === "string" && /^\d{4}-\d{2}-\d{2}$/.test(req.body.dateStr)
          ? req.body.dateStr
          : ctx.nowMskParts().dateStr;

        const ep = await generateEpisode({
          dateStr,
          force: true,
          useAi,
          airLive,
          publishTelegram,
        });
        res.json({
          ok: 1,
          episode: ep,
          message: `Выпуск №${ep.episodeNumber} («${ep.title}») сформирован: ${ep.replicaCount} реплик, хронометраж ${Math.floor(ep.durationSec / 60)} мин ${String(ep.durationSec % 60).padStart(2, "0")} сек!`,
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
      // Перемещаем в топ текущего эфира
      store.episodes = [ep, ...store.episodes.filter((x) => x.id !== ep.id)];
      ctx.save();
      res.json({
        ok: 1,
        episode: ep,
        message: `Прямой повтор выпуска №${ep.episodeNumber} запущен в эфире Матч ТВ (${Math.floor(ep.durationSec / 60)} мин ${String(ep.durationSec % 60).padStart(2, "0")} сек)!`,
      });
    });
  }

  return {
    registerRoutes,
    generateEpisode,
    runDaily0001Show,
    getLiveStateSummary,
    buildTelegramPreviewPackage,
    settlePendingBets,
  };
}
