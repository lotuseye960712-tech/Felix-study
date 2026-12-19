import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Calendar as CalendarIcon,
  BookOpen,
  Sparkles,
  BarChart3,
  Clock,
  CheckCircle2,
  Circle,
  Play,
  Pause,
  RotateCcw,
  Plus,
  Trash2,
  Edit3,
  Copy,
  ArrowUp,
  ArrowDown,
  Star,
  Coffee,
  Moon,
  Sun,
  Award,
  Settings,
  ChevronLeft,
  ChevronRight,
  SkipForward,
  Search,
  Smartphone,
  Heart,
  X,
  Info
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid
} from 'recharts';

// ==========================================
// 1. 預設常數與 SKZOO 8 位成員資料
// ==========================================
const SKZOO_MEMBERS = [
  {
    id: 'wolfchan',
    name: 'Wolf Chan',
    member: '方燦',
    emoji: '🐺',
    color: '#4B6584',
    bgLight: '#EBF0F5',
    border: '#A5B8CE',
    role: '溫柔隊長狼',
    quotes: [
      '「鄭荷，你今天已經做得非常好了！慢慢來，我在這裡陪你。」',
      '「不管進度如何，記得深呼吸，喝口水再繼續吧！You got this!」',
      '「每完成一項小任務，都是朝 116 學測邁進的大步！」',
      '「累了就靠在我身邊休息一下吧，我永遠為你加油。」'
    ],
    giftQuotes: {
      cocoa: '「熱可可剛泡好，趁熱喝，暖暖心再讀書！」',
      tent: '「進來小帳篷裡躲一下吧，這裡是專屬你的安心小天地。」',
      book: '「翻開這本筆記，你累積的知識一定會成為你的力量。」',
      picnic: '「等考完試，我們一起去草地上野餐好好放鬆！」',
      musicbox: '「聽著這首輕柔的旋律，讓緊繃的肩膀放鬆下來吧。」',
      lamp: '「星空燈點亮了，你比夜空裡的星星還要閃耀喔。」',
      trophy: '「不管結果如何，努力堅持到這裡的你，早就拿到金牌了！」'
    }
  },
  {
    id: 'leebit',
    name: 'Leebit',
    member: 'Lee Know',
    emoji: '🐰',
    color: '#E88B9C',
    bgLight: '#FDF0F2',
    border: '#F2C1CB',
    role: '傲嬌暖心兔',
    quotes: [
      '「哼，這題寫對了嘛，不愧是我選中的夥伴。」',
      '「該休息的時候不休息的話，我可是會念你的喔。」',
      '「116 學測沒什麼好怕的，一點一點把錯題吃掉就好！」',
      '「做得不錯，給你一個兔兔專屬的鼓勵拍拍。」'
    ],
    giftQuotes: {
      cocoa: '「多加了棉花糖的熱可可，快喝吧，別客氣。」',
      tent: '「帳篷搭好了，裡面很舒服，偷懶五分鐘也行。」',
      book: '「這些重點我幫你盯著了，再複習一次一定記住。」',
      picnic: '「野餐墊鋪好了，今天陽光剛剛好，放鬆一下吧。」',
      musicbox: '「安靜聽完這首曲子，腦袋就會變得很清楚喔。」',
      lamp: '「星星亮起來了，跟你剛剛拿到的獎勵一樣漂亮。」',
      trophy: '「這座獎盃是專屬鄭荷的，繼續保持這份帥氣！」'
    }
  },
  {
    id: 'dwaekki',
    name: 'DWAEKKI',
    member: '彰彬',
    emoji: '🐷',
    color: '#D96B83',
    bgLight: '#FCEEF1',
    border: '#EBB1BE',
    role: '熱血能量豬兔',
    quotes: [
      '「衝啊鄭荷！今天的專注力簡直滿分，超級厲害！」',
      '「讀書就像健身，每一分鐘的堅持都會變成實力！」',
      '「不要害怕錯題，發現弱點代表你又變強了！」',
      '「今天辛苦了！你是最棒的，繼續保持這股氣勢！」'
    ],
    giftQuotes: {
      cocoa: '「喝完這杯能量滿滿的熱可可，繼續衝刺吧！」',
      tent: '「在帳篷裡好好充電，待會又是滿血狀態！」',
      book: '「翻開魔法書，讓知識肌肉一起成長吧！」',
      picnic: '「野餐時間到！偶爾補充美食與陽光超重要！」',
      musicbox: '「聽點音樂轉換心情，節奏抓對了讀書超順！」',
      lamp: '「這盞星空燈像你的潛力一樣，無限發光！」',
      trophy: '「冠軍就是你！116 學測一定會順利過關！」'
    }
  },
  {
    id: 'jiniret',
    name: 'Jiniret',
    member: '鉉辰',
    emoji: '🥟',
    color: '#D4A359',
    bgLight: '#FAF5EC',
    border: '#E9D2AF',
    role: '優雅浪漫雪貂',
    quotes: [
      '「你專注讀書的樣子，真的像一幅很美的畫呢。」',
      '「慢慢整理思緒，把今天的學習變成屬於你的節奏。」',
      '「累了就看看窗外吧，微風和我都陪在你身邊。」',
      '「每一顆星星都記錄了你的努力，真的很值得驕傲。」'
    ],
    giftQuotes: {
      cocoa: '「這杯熱可可的香氣很溫柔，很適合今天的下午。」',
      tent: '「在小帳篷裡點亮暖黃的光，寫字都會變得很浪漫。」',
      book: '「字寫得真好看，這些筆記都是你的藝術品。」',
      picnic: '「鋪上野餐墊，在微風裡讓心靈休息一會兒吧。」',
      musicbox: '「聽著音樂盒的旋律，所有煩惱都會輕輕飄走。」',
      lamp: '「一整片星空送給你，祝你今晚做個好夢。」',
      trophy: '「這份榮耀完全屬於努力閃耀的鄭荷。」'
    }
  },
  {
    id: 'hanquokka',
    name: 'HAN QUOKKA',
    member: 'HAN',
    emoji: '🐿️',
    color: '#B57B52',
    bgLight: '#F7EFE8',
    border: '#DEC0AA',
    role: '開朗短尾矮袋鼠',
    quotes: [
      '「哇！你剛剛也太專注了吧！快給自己一個大大的讚！」',
      '「臉頰鼓起來深呼吸～呼～一切都會非常順利的！」',
      '「遇到不會的題目沒關係，我們笑一笑再想辦法解決！」',
      '「鄭荷是最強的！今天的你超級閃閃發亮！」'
    ],
    giftQuotes: {
      cocoa: '「咕嚕咕嚕喝掉熱可可，超級幸福對吧！」',
      tent: '「小帳篷是我們的秘密基地，累了就躲進來放空！」',
      book: '「哇這本魔法書感覺寫滿了你會考滿分的秘密！」',
      picnic: '「草地野餐耶！好想帶好多小點心跟你分享！」',
      musicbox: '「這旋律好治癒喔，跟著我一起輕輕哼歌吧！」',
      lamp: '「哇～整間房間都變成星空了，好夢幻啊！」',
      trophy: '「頒發最認真大獎給鄭荷！啪啪啪啪！」'
    }
  },
  {
    id: 'bbokari',
    name: 'BbokAri',
    member: 'Felix',
    emoji: '🐥',
    color: '#E5B23A',
    bgLight: '#FEF8E7',
    border: '#F5DB9A',
    role: '陽光治癒小雞',
    quotes: [
      '「鄭荷～今天也辛苦你囉！給你一個大大的陽光擁抱！」',
      '「你真的很棒喔，不要給自己太大的壓力，我都在這裡。」',
      '「一點一滴慢慢累積，你已經比昨天的自己更進步了！」',
      '「記得吃飯、喝水、伸伸懶腰，我最希望你開開心心的。」'
    ],
    giftQuotes: {
      cocoa: '「暖暖的熱可可就像我的擁抱一樣，喝完就不累囉！」',
      tent: '「帳篷裡軟綿綿的，像小雞窩一樣舒服吧！」',
      book: '「你翻開書本的每一刻，都在為未來的自己加油呢。」',
      picnic: '「一起在陽光下野餐吧，希望你的心情像天氣一樣晴朗。」',
      musicbox: '「輕輕的音樂陪你讀書，心裡會覺得暖暖的。」',
      lamp: '「把滿滿的星星送給你，你永遠是我的小太陽。」',
      trophy: '「鄭荷最棒了！這座獎盃代表我所有的驕傲與祝福。」'
    }
  },
  {
    id: 'puppym',
    name: 'PuppyM',
    member: '昇玟',
    emoji: '🐶',
    color: '#5C9CE6',
    bgLight: '#EDF4FD',
    border: '#B1CFF4',
    role: '真誠穩重小狗',
    quotes: [
      '「今天的計畫完成得很踏實呢，我一直在旁邊看著喔。」',
      '「不用急，按照你自己的步調穩穩前進就對了。」',
      '「哪怕今天只完成了幾題，也是很棒的累積，我為你拍拍手。」',
      '「116 學測倒數中，別忘了我會一直陪你到最後一天！」'
    ],
    giftQuotes: {
      cocoa: '「喝杯熱可可暖暖胃，接下來再一起加油吧。」',
      tent: '「在小帳篷裡休息十分鐘，定好鬧鐘我幫你叫起床。」',
      book: '「這本筆記整理得很有條理，複習起來一定很有效率。」',
      picnic: '「偶爾出去吹吹風、野餐一下，回來會更專注喔。」',
      musicbox: '「平靜的旋律最能讓人安心了，好好享受這段時間。」',
      lamp: '「夜深了，開著星空燈安心整理今天的心情吧。」',
      trophy: '「實至名歸的獎盃！你的堅持我看得最清楚。」'
    }
  },
  {
    id: 'foxiny',
    name: 'FoxI.Ny',
    member: 'I.N',
    emoji: '🦊',
    color: '#5BB58B',
    bgLight: '#EDF8F2',
    border: '#ADE0C8',
    role: '清新元氣沙漠狐',
    quotes: [
      '「鄭荷加油！你剛剛認真的樣子超級帥氣！」',
      '「休息一下也沒關係，我會乖乖坐在這裡等你回來。」',
      '「又多拿到 5 顆星星啦！我們離解鎖新禮物又更近了！」',
      '「今天也順利度過囉，給自己一個大大的微笑吧！」'
    ],
    giftQuotes: {
      cocoa: '「甜甜的熱可可送給你，辛苦讀書的獎勵！」',
      tent: '「快進來帳篷玩～這裡超級安靜又舒服！」',
      book: '「一起把這些知識點記起來，考試一定沒問題！」',
      picnic: '「在綠油油的草地上野餐，心情都跟著亮起來了！」',
      musicbox: '「聽完這個音樂盒，感覺整個人都充飽電了。」',
      lamp: '「哇！星空燈一打開，整個房間都好溫馨！」',
      trophy: '「鄭荷太厲害了！我也要向你學習這份毅力！」'
    }
  }
];

const GIFTS = [
  { id: 'cocoa', name: '溫熱可可', emoji: '☕', cost: 0, desc: '剛進自習室就能享用的暖心飲品' },
  { id: 'tent', name: '奶油小帳篷', emoji: '⛺', cost: 10, desc: '專屬鄭荷的安心閱讀小基地' },
  { id: 'book', name: '閃亮魔法書', emoji: '📖', cost: 20, desc: '記錄著所有努力與重點的寶典' },
  { id: 'picnic', name: '草地野餐墊', emoji: '🧺', cost: 35, desc: '放鬆身心、曬曬太陽的好夥伴' },
  { id: 'musicbox', name: '治癒音樂盒', emoji: '🎵', cost: 50, desc: '播放輕柔旋律，撫平備考焦慮' },
  { id: 'lamp', name: '夢幻星空燈', emoji: '🌌', cost: 70, desc: '在夜晚為自習室點亮溫柔星光' },
  { id: 'trophy', name: '學測必勝獎盃', emoji: '🏆', cost: 100, desc: '屬於堅持不懈的你的最高榮耀' }
];

const DEFAULT_SUBJECTS = [
  { id: 'sub-chi', name: '國文', color: '#E88B9C', bg: '#FDF0F2' },
  { id: 'sub-eng', name: '英文', color: '#5C9CE6', bg: '#EDF4FD' },
  { id: 'sub-sci', name: '自然', color: '#5BB58B', bg: '#EDF8F2' },
  { id: 'sub-math', name: '數學', color: '#D4A359', bg: '#FAF5EC' }
];

const TASK_TYPES = ['必做', '選做', '練習', '複習', '模考'];

const getTodayStr = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getOffsetDateStr = (offsetDays) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const createDefaultTasksForDate = (dateStr) => [
  {
    id: `t-${dateStr}-1`,
    date: dateStr,
    title: '國寫知性題審題與段落練習',
    subjectId: 'sub-chi',
    type: '必做',
    startTime: '08:30',
    endTime: '09:30',
    plannedMinutes: 60,
    actualMinutes: 0,
    completed: false,
    skipped: false
  },
  {
    id: `t-${dateStr}-2`,
    date: dateStr,
    title: '英文高頻單字 7000 複習 (Unit 12)',
    subjectId: 'sub-eng',
    type: '必做',
    startTime: '10:00',
    endTime: '10:45',
    plannedMinutes: 45,
    actualMinutes: 0,
    completed: false,
    skipped: false
  },
  {
    id: `t-${dateStr}-3`,
    date: dateStr,
    title: '數學 A 歷屆三角函數錯題訂正',
    subjectId: 'sub-math',
    type: '必做',
    startTime: '14:00',
    endTime: '15:30',
    plannedMinutes: 90,
    actualMinutes: 0,
    completed: false,
    skipped: false
  },
  {
    id: `t-${dateStr}-4`,
    date: dateStr,
    title: '自然科物理/化學圖表判讀補充',
    subjectId: 'sub-sci',
    type: '選做',
    startTime: '16:00',
    endTime: '16:40',
    plannedMinutes: 40,
    actualMinutes: 0,
    completed: false,
    skipped: false
  }
];

const INITIAL_STUDY_LOGS = [
  {
    id: 'log-1',
    date: getOffsetDateStr(-2),
    subjectId: 'sub-chi',
    content: '古文十五篇〈赤壁賦〉修辭與文意分析',
    keyPoints: '掌握「水與月」的變與不變對比，以及蘇軾從悲轉達觀的心理轉折。',
    mistakes: '「釃酒臨江」的字義誤選，需再記憶。',
    duration: 75,
    accuracy: 88,
    isMock: false
  },
  {
    id: 'log-2',
    date: getOffsetDateStr(-1),
    subjectId: 'sub-eng',
    content: '116 學測英文全真模擬考（第三回）',
    keyPoints: '閱讀測驗長篇文章抓主旨速度提升，作文架構完整。',
    mistakes: '克漏字轉折詞（however / therefore）語意判斷失誤 2 題。',
    duration: 100,
    accuracy: 84,
    isMock: true
  },
  {
    id: 'log-3',
    date: getOffsetDateStr(-3),
    subjectId: 'sub-math',
    content: '數 A 第二次聯合模擬考檢討',
    keyPoints: '向量內積與空間平面方程式計算熟練度增加。',
    mistakes: '多選題最後一題漏看「非負整數」條件。',
    duration: 120,
    accuracy: 76,
    isMock: true
  },
  {
    id: 'log-4',
    date: getTodayStr(),
    subjectId: 'sub-sci',
    content: '生物遺傳法則與化學平衡觀念複習',
    keyPoints: '勒沙特列原理對溫度與壓力的影響圖表判讀。',
    mistakes: '氣體莫耳數變化與總壓關係計算粗心。',
    duration: 60,
    accuracy: 90,
    isMock: true
  }
];

const INITIAL_RECENT_DAILY = [
  { day: '12/12', minutes: 180 },
  { day: '12/13', minutes: 210 },
  { day: '12/14', minutes: 150 },
  { day: '12/15', minutes: 240 },
  { day: '12/16', minutes: 195 },
  { day: '12/17', minutes: 220 },
  { day: '12/18', minutes: 60 }
];

// 工具函式：安全讀取 localStorage
const loadState = (key, fallback) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
};

// 工具函式：計算距離考試天數
const getDaysUntil = (targetDateStr) => {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(targetDateStr + 'T00:00:00');
  const diff = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
  return diff;
};

// ==========================================
// 2. 主應用程式元件
// ==========================================
export default function App() {
  const todayStr = getTodayStr();

  // --- 核心狀態（自動與 localStorage 同步）---
  const [activeTab, setActiveTab] = useState('today');
  const [userName, setUserName] = useState(() => loadState('skzoo_userName', '鄭荷'));
  const [examName, setExamName] = useState(() => loadState('skzoo_examName', '116學測'));
  const [examDate, setExamDate] = useState(() => loadState('skzoo_examDate', '2027-01-22'));
  const [studyMode, setStudyMode] = useState(() => loadState('skzoo_studyMode', 'normal')); // normal, light, rest
  const [stars, setStars] = useState(() => loadState('skzoo_stars', 25)); // 初始給 25 顆星星方便體驗解鎖禮物
  const [activeCompanionId, setActiveCompanionId] = useState(() => loadState('skzoo_companion', 'wolfchan'));
  const [showAllMembers, setShowAllMembers] = useState(false);

  const [subjects, setSubjects] = useState(() => loadState('skzoo_subjects', DEFAULT_SUBJECTS));
  const [tasks, setTasks] = useState(() =>
    loadState('skzoo_tasks', [
      ...createDefaultTasksForDate(todayStr),
      {
        id: 't-yesterday-1',
        date: getOffsetDateStr(-1),
        title: '英文模擬考全真演練',
        subjectId: 'sub-eng',
        type: '模考',
        startTime: '13:00',
        endTime: '14:40',
        plannedMinutes: 100,
        actualMinutes: 100,
        completed: true,
        skipped: false
      }
    ])
  );
  const [studyLogs, setStudyLogs] = useState(() => loadState('skzoo_logs', INITIAL_STUDY_LOGS));

  // --- 專注計時器狀態 ---
  const [runningTaskId, setRunningTaskId] = useState(null);
  const [taskSeconds, setTaskSeconds] = useState({}); // { [taskId]: elapsedSeconds }

  // --- 獨立休閒計時器狀態 ---
  const [breakDurationMin, setBreakDurationMin] = useState(15);
  const [breakSecondsLeft, setBreakSecondsLeft] = useState(15 * 60);
  const [breakRunning, setBreakRunning] = useState(false);

  // --- 日曆視圖狀態 ---
  const [calendarView, setCalendarView] = useState('month'); // month, week, timeline
  const [selectedDate, setSelectedDate] = useState(todayStr);
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [copySourceDate, setCopySourceDate] = useState(getOffsetDateStr(-1));

  // --- 學習中心狀態 ---
  const [selectedSubjectId, setSelectedSubjectId] = useState('sub-chi');
  const [logSearch, setLogSearch] = useState('');

  // --- 彈窗與提示訊息狀態 ---
  const [toast, setToast] = useState(null);
  const [celebrationModal, setCelebrationModal] = useState(null);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [pwaModalOpen, setPwaModalOpen] = useState(false);
  const [taskModal, setTaskModal] = useState({ open: false, mode: 'add', task: null });
  const [logModal, setLogModal] = useState({ open: false, mode: 'add', log: null });
  const [subjectModalOpen, setSubjectModalOpen] = useState(false);

  // --- 同步 localStorage ---
  useEffect(() => { localStorage.setItem('skzoo_userName', JSON.stringify(userName)); }, [userName]);
  useEffect(() => { localStorage.setItem('skzoo_examName', JSON.stringify(examName)); }, [examName]);
  useEffect(() => { localStorage.setItem('skzoo_examDate', JSON.stringify(examDate)); }, [examDate]);
  useEffect(() => { localStorage.setItem('skzoo_studyMode', JSON.stringify(studyMode)); }, [studyMode]);
  useEffect(() => { localStorage.setItem('skzoo_stars', JSON.stringify(stars)); }, [stars]);
  useEffect(() => { localStorage.setItem('skzoo_companion', JSON.stringify(activeCompanionId)); }, [activeCompanionId]);
  useEffect(() => { localStorage.setItem('skzoo_subjects', JSON.stringify(subjects)); }, [subjects]);
  useEffect(() => { localStorage.setItem('skzoo_tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('skzoo_logs', JSON.stringify(studyLogs)); }, [studyLogs]);

  // --- 任務計時器 Effect ---
  useEffect(() => {
    if (!runningTaskId) return;
    const timer = setInterval(() => {
      setTaskSeconds((prev) => ({
        ...prev,
        [runningTaskId]: (prev[runningTaskId] || 0) + 1
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, [runningTaskId]);

  // --- 休閒時間倒數 Effect ---
  useEffect(() => {
    if (!breakRunning) return;
    const timer = setInterval(() => {
      setBreakSecondsLeft((prev) => {
        if (prev <= 1) {
          setBreakRunning(false);
          showToast('休閒時間結束囉！準備好的話再回來繼續，SKZOO 都在等你～', '☕');
          return breakDurationMin * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [breakRunning, breakDurationMin]);

  // 顯示輕量提示
  const showToast = (message, emoji = '✨') => {
    setToast({ message, emoji });
    setTimeout(() => setToast(null), 3500);
  };

  // 取得目前陪伴夥伴
  const activeCompanion = useMemo(
    () => SKZOO_MEMBERS.find((m) => m.id === activeCompanionId) || SKZOO_MEMBERS[0],
    [activeCompanionId]
  );

  // 取得科目資訊輔助函式
  const getSubjectById = (id) =>
    subjects.find((s) => s.id === id) || { id: 'default', name: '其他', color: '#9CA3AF', bg: '#F3F4F6' };

  // 格式化秒數 mm:ss
  const formatSeconds = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // 格式化日期與星期
  const formattedTodayHeader = useMemo(() => {
    const d = new Date();
    const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    return `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日・${weekdays[d.getDay()]}`;
  }, []);

  const daysUntilExam = getDaysUntil(examDate);

  // --- 今日任務與進度統計 ---
  const todayTasks = useMemo(() => tasks.filter((t) => t.date === todayStr), [tasks, todayStr]);
  const requiredTodayTasks = todayTasks.filter((t) => t.type === '必做');
  const completedRequiredToday = requiredTodayTasks.filter((t) => t.completed);
  const todayProgressPercent =
    requiredTodayTasks.length > 0
      ? Math.round((completedRequiredToday.length / requiredTodayTasks.length) * 100)
      : 0;

  const totalPlannedTodayMin = todayTasks.reduce((sum, t) => sum + (Number(t.plannedMinutes) || 0), 0);
  const totalActualTodayMin = todayTasks.reduce((sum, t) => {
    const liveMin = Math.floor((taskSeconds[t.id] || 0) / 60);
    return sum + (Number(t.actualMinutes) || 0) + (t.completed ? 0 : liveMin);
  }, 0);

  // --- 模式氛圍設定 ---
  const modeConfig = {
    normal: {
      label: '正常模式',
      desc: '穩穩按照計畫推進，保持剛好的專注度！',
      bgClass: 'bg-[#FAF7F2]',
      badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
      icon: Sun
    },
    light: {
      label: '輕鬆模式',
      desc: '今天不用勉強自己，先從最喜歡的小任務開始吧。',
      bgClass: 'bg-[#F4F8F5]',
      badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      icon: Coffee
    },
    rest: {
      label: '休息模式',
      desc: '好好充電也是一種進步，SKZOO 會一直溫柔陪著你。',
      bgClass: 'bg-[#F5F3F9]',
      badgeClass: 'bg-purple-100 text-purple-800 border-purple-200',
      icon: Moon
    }
  };
  const currentMode = modeConfig[studyMode];

  // ==========================================
  // 3. 任務操作邏輯
  // ==========================================
  const handleToggleTimer = (taskId) => {
    if (runningTaskId === taskId) {
      setRunningTaskId(null);
    } else {
      setRunningTaskId(taskId);
      showToast(`${activeCompanion.name} 陪你一起開始專注計時！`, activeCompanion.emoji);
    }
  };

  const handleCompleteTask = (task) => {
    if (task.completed) return;
    if (runningTaskId === task.id) setRunningTaskId(null);

    const elapsedMin = Math.max(1, Math.round((taskSeconds[task.id] || 0) / 60));
    const addedMin = taskSeconds[task.id] ? elapsedMin : task.plannedMinutes;

    setTasks((prev) =>
      prev.map((t) =>
        t.id === task.id
          ? { ...t, completed: true, skipped: false, actualMinutes: (t.actualMinutes || 0) + addedMin }
          : t
      )
    );

    // 獲得 5 顆星星（零懲罰機制）
    setStars((s) => s + 5);
    const quote = activeCompanion.quotes[Math.floor(Math.random() * activeCompanion.quotes.length)];
    setCelebrationModal({
      taskTitle: task.title,
      companion: activeCompanion,
      quote
    });
  };

  const handleSkipTask = (taskId) => {
    if (runningTaskId === taskId) setRunningTaskId(null);
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, skipped: !t.skipped, completed: false } : t))
    );
    showToast('已跳過選做任務，完全不影響必做完成率喔！', '💛');
  };

  const handleSaveTask = (taskData) => {
    if (taskModal.mode === 'add') {
      const newTask = {
        ...taskData,
        id: `t-${Date.now()}`,
        completed: false,
        skipped: false,
        actualMinutes: 0
      };
      setTasks((prev) => [...prev, newTask]);
      showToast('已新增學習任務！', '📝');
    } else {
      setTasks((prev) => prev.map((t) => (t.id === taskData.id ? { ...t, ...taskData } : t)));
      showToast('已更新學習任務！', '✅');
    }
    setTaskModal({ open: false, mode: 'add', task: null });
  };

  const handleDeleteTask = (taskId) => {
    if (runningTaskId === taskId) setRunningTaskId(null);
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    showToast('已刪除任務', '🗑️');
  };

  const handleMoveTask = (dateStr, taskId, direction) => {
    setTasks((prev) => {
      const sameDate = prev.filter((t) => t.date === dateStr);
      const others = prev.filter((t) => t.date !== dateStr);
      const idx = sameDate.findIndex((t) => t.id === taskId);
      if (idx === -1) return prev;
      const newIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (newIdx < 0 || newIdx >= sameDate.length) return prev;
      const updated = [...sameDate];
      [updated[idx], updated[newIdx]] = [updated[newIdx], updated[idx]];
      return [...others, ...updated];
    });
  };

  const handleCopyPlan = (sourceDate, targetDate) => {
    const sourceTasks = tasks.filter((t) => t.date === sourceDate);
    if (sourceTasks.length === 0) {
      showToast('來源日期沒有任務可以複製喔！', 'ℹ️');
      return;
    }
    const copied = sourceTasks.map((t, i) => ({
      ...t,
      id: `t-${targetDate}-${Date.now()}-${i}`,
      date: targetDate,
      completed: false,
      skipped: false,
      actualMinutes: 0
    }));
    setTasks((prev) => [...prev, ...copied]);
    showToast(`已從 ${sourceDate} 複製 ${copied.length} 項任務至 ${targetDate}！`, '📋');
  };

  const handleResetDefaultPlan = (dateStr) => {
    const others = tasks.filter((t) => t.date !== dateStr);
    const defaults = createDefaultTasksForDate(dateStr);
    setTasks([...others, ...defaults]);
    showToast(`已恢復 ${dateStr} 的預設學測備考計畫！`, '🔄');
  };

  // ==========================================
  // 4. 數據統計計算
  // ==========================================
  const analyticsData = useMemo(() => {
    const totalTaskMin = tasks.reduce((acc, t) => acc + (Number(t.actualMinutes) || 0), 0);
    const totalLogMin = studyLogs.reduce((acc, l) => acc + (Number(l.duration) || 0), 0);
    const totalStudyHours = ((totalTaskMin + totalLogMin) / 60).toFixed(1);

    const allRequired = tasks.filter((t) => t.type === '必做');
    const allRequiredDone = allRequired.filter((t) => t.completed).length;
    const overallRequiredRate =
      allRequired.length > 0 ? Math.round((allRequiredDone / allRequired.length) * 100) : 0;

    const allOptional = tasks.filter((t) => t.type === '選做');
    const optDone = allOptional.filter((t) => t.completed).length;
    const optSkipped = allOptional.filter((t) => t.skipped).length;

    // 各科目時間佔比
    const subjectTimeMap = {};
    subjects.forEach((s) => {
      subjectTimeMap[s.id] = { name: s.name, value: 0, color: s.color };
    });
    tasks.forEach((t) => {
      if (subjectTimeMap[t.subjectId]) {
        subjectTimeMap[t.subjectId].value += Number(t.actualMinutes) || 0;
      }
    });
    studyLogs.forEach((l) => {
      if (subjectTimeMap[l.subjectId]) {
        subjectTimeMap[l.subjectId].value += Number(l.duration) || 0;
      }
    });
    const pieData = Object.values(subjectTimeMap).filter((item) => item.value > 0);

    // 模擬考正確率趨勢
    const mockTrend = studyLogs
      .filter((l) => l.isMock && l.accuracy !== null && l.accuracy !== undefined)
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((l) => ({
        date: l.date.slice(5),
        accuracy: Number(l.accuracy),
        subject: getSubjectById(l.subjectId).name
      }));

    return {
      totalStudyHours,
      overallRequiredRate,
      allRequiredDone,
      allRequiredTotal: allRequired.length,
      optDone,
      optSkipped,
      pieData,
      mockTrend,
      dailyBarData: INITIAL_RECENT_DAILY.map((d, idx) =>
        idx === INITIAL_RECENT_DAILY.length - 1
          ? { ...d, minutes: Math.max(d.minutes, totalActualTodayMin) }
          : d
      )
    };
  }, [tasks, studyLogs, subjects, totalActualTodayMin]);

  // ==========================================
  // 5. 日曆渲染輔助
  // ==========================================
  const monthDays = useMemo(() => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      const mStr = String(month + 1).padStart(2, '0');
      const dStr = String(d).padStart(2, '0');
      cells.push(`${year}-${mStr}-${dStr}`);
    }
    return cells;
  }, [calendarMonth]);

  const weekDates = useMemo(() => {
    const base = new Date(selectedDate + 'T00:00:00');
    const day = base.getDay();
    const start = new Date(base);
    start.setDate(base.getDate() - day);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    });
  }, [selectedDate]);

  const selectedDateTasks = useMemo(
    () => tasks.filter((t) => t.date === selectedDate),
    [tasks, selectedDate]
  );

  // ==========================================
  // 6. 介面元件渲染
  // ==========================================
  const navItems = [
    { id: 'today', label: '今日首頁', short: '01', icon: Sun },
    { id: 'calendar', label: '學習日曆', short: '02', icon: CalendarIcon },
    { id: 'hub', label: '學習中心', short: '03', icon: BookOpen },
    { id: 'skzoo', label: 'SKZOO陪伴', short: '04', icon: Heart },
    { id: 'stats', label: '數據統計', short: '05', icon: BarChart3 }
  ];

  return (
    <div className={`min-h-screen ${currentMode.bgClass} text-[#4A403A] transition-colors duration-500 pb-24 md:pb-8`}>
      {/* 頂部導覽列 */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-[#EFE8DE] px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl shadow-sm border"
              style={{ backgroundColor: activeCompanion.bgLight, borderColor: activeCompanion.border }}
            >
              {activeCompanion.emoji}
            </div>
            <div>
              <h1 className="font-bold text-base sm:text-lg tracking-tight text-[#3E352F] flex items-center gap-1.5">
                SKZOO 自習室
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#F5EBE0] text-[#8C6D51]">
                  PWA
                </span>
              </h1>
              <p className="text-xs text-[#8C7B70] hidden sm:block">
                陪 {userName} 一起溫柔前進，備戰 {examName}
              </p>
            </div>
          </div>

          {/* 桌面版分頁導覽 */}
          <nav className="hidden md:flex items-center gap-1 bg-[#F5EFE6] p-1 rounded-2xl">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? 'bg-white text-[#3E352F] shadow-sm'
                      : 'text-[#8C7B70] hover:text-[#3E352F]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* 右側工具按鈕 */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('skzoo')}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FFF6DC] border border-[#F5DB9A] text-[#B8860B] text-sm font-bold hover:scale-105 transition"
              title="累計獲得星星"
            >
              <Star className="w-4 h-4 fill-[#F4C430] text-[#F4C430]" />
              <span>{stars}</span>
            </button>
            <button
              onClick={() => setPwaModalOpen(true)}
              className="p-2 rounded-xl bg-white border border-[#EAE0D5] text-[#7A6B60] hover:bg-[#FAF5EE] transition"
              title="安裝 PWA App"
            >
              <Smartphone className="w-4 h-4" />
            </button>
            <button
              onClick={() => setSettingsModalOpen(true)}
              className="p-2 rounded-xl bg-white border border-[#EAE0D5] text-[#7A6B60] hover:bg-[#FAF5EE] transition"
              title="個人設定"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* 主要內容區 */}
      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        {/* =======================================
            01｜今日首頁
        ======================================= */}
        {activeTab === 'today' && (
          <div className="space-y-6">
            {/* 歡迎與考試倒數橫幅 */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-[#EFE8DE] shadow-sm flex flex-col justify-between gap-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm text-[#8C7B70] font-medium">{formattedTodayHeader}</p>
                    <h2 className="text-2xl sm:text-3xl font-bold text-[#3E352F] mt-1">
                      你好呀，{userName}！
                    </h2>
                    <p className="text-sm text-[#7A6B60] mt-1.5 flex items-center gap-1.5">
                      <span>{activeCompanion.emoji}</span>
                      <span>{activeCompanion.name}：{currentMode.desc}</span>
                    </p>
                  </div>

                  {/* 模式切換器 */}
                  <div className="flex items-center gap-1 bg-[#F7F2EB] p-1 rounded-2xl">
                    {Object.entries(modeConfig).map(([key, cfg]) => {
                      const Icon = cfg.icon;
                      const isActive = studyMode === key;
                      return (
                        <button
                          key={key}
                          onClick={() => {
                            setStudyMode(key);
                            showToast(`已切換至「${cfg.label}」`, key === 'rest' ? '🌙' : key === 'light' ? '🍵' : '☀️');
                          }}
                          className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                            isActive ? 'bg-white shadow-sm text-[#3E352F]' : 'text-[#8C7B70] hover:text-[#3E352F]'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span className="hidden sm:inline">{cfg.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 每日必做進度條 */}
                <div className="bg-[#FAF6F0] rounded-2xl p-4 border border-[#F0E7DB]">
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="font-semibold text-[#5A4D44]">
                      今日必做任務進度（選做跳過不計入）
                    </span>
                    <span className="font-bold text-[#B57B52]">
                      {completedRequiredToday.length} / {requiredTodayTasks.length} 項 ({todayProgressPercent}%)
                    </span>
                  </div>
                  <div className="w-full h-3.5 bg-[#EAE0D5] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${todayProgressPercent}%`,
                        backgroundColor: activeCompanion.color
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* 116 學測倒數卡片 */}
              <div
                className="rounded-3xl p-6 border shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden"
                style={{ backgroundColor: activeCompanion.bgLight, borderColor: activeCompanion.border }}
              >
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/80 text-[#5A4D44] mb-2">
                  距離 {examName}（{examDate}）
                </span>
                <div className="text-5xl font-black tracking-tight my-1" style={{ color: activeCompanion.color }}>
                  {daysUntilExam > 0 ? daysUntilExam : 0}
                  <span className="text-xl font-bold ml-1">天</span>
                </div>
                <p className="text-xs text-[#6E6057] mt-2">
                  每天踏實完成一點點，你已經超棒了！
                </p>
                <button
                  onClick={() => setSettingsModalOpen(true)}
                  className="mt-3 text-xs underline text-[#7A6B60] hover:text-[#3E352F]"
                >
                  調整考試目標與日期
                </button>
              </div>
            </div>

            {/* 時間統計與休閒計時器 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-3xl p-5 border border-[#EFE8DE] shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EDF4FD] text-[#5C9CE6] flex items-center justify-center">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-[#8C7B70]">今日預計學習時間</p>
                  <p className="text-xl font-bold text-[#3E352F]">
                    {totalPlannedTodayMin} <span className="text-sm font-normal">分鐘</span>
                  </p>
                  <p className="text-[11px] text-[#9E8E83]">約 {(totalPlannedTodayMin / 60).toFixed(1)} 小時</p>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-[#EFE8DE] shadow-sm flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EDF8F2] text-[#5BB58B] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-[#8C7B70]">今日實際學習時間</p>
                  <p className="text-xl font-bold text-[#3E352F]">
                    {totalActualTodayMin} <span className="text-sm font-normal">分鐘</span>
                  </p>
                  <p className="text-[11px] text-[#9E8E83]">約 {(totalActualTodayMin / 60).toFixed(1)} 小時</p>
                </div>
              </div>

              {/* 獨立休閒時間設定與計時器 */}
              <div className="bg-white rounded-3xl p-5 border border-[#EFE8DE] shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#8C7B70] flex items-center gap-1">
                    <Coffee className="w-3.5 h-3.5 text-[#D4A359]" /> 休閒充電計時器
                  </span>
                  <div className="flex items-center gap-1">
                    {[5, 15, 25].map((m) => (
                      <button
                        key={m}
                        onClick={() => {
                          setBreakRunning(false);
                          setBreakDurationMin(m);
                          setBreakSecondsLeft(m * 60);
                        }}
                        className={`px-2 py-0.5 rounded-lg text-[11px] font-medium ${
                          breakDurationMin === m
                            ? 'bg-[#FAF0E1] text-[#B57B52]'
                            : 'text-[#9E8E83] hover:bg-[#F5EFE6]'
                        }`}
                      >
                        {m}分
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-2xl font-mono font-bold text-[#3E352F]">
                    {formatSeconds(breakSecondsLeft)}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setBreakRunning(!breakRunning)}
                      className="px-3 py-1.5 rounded-xl bg-[#B57B52] text-white text-xs font-medium flex items-center gap-1 hover:opacity-90"
                    >
                      {breakRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      {breakRunning ? '暫停' : '休息'}
                    </button>
                    <button
                      onClick={() => {
                        setBreakRunning(false);
                        setBreakSecondsLeft(breakDurationMin * 60);
                      }}
                      className="p-1.5 rounded-xl bg-[#F5EFE6] text-[#7A6B60] hover:bg-[#EAE0D5]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 今日任務清單 */}
            <div className="bg-white rounded-3xl p-6 border border-[#EFE8DE] shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <h3 className="text-lg font-bold text-[#3E352F]">今日學習任務清單</h3>
                  <p className="text-xs text-[#8C7B70] mt-0.5">每完成一項任務自動獲得 5 顆星星 ⭐</p>
                </div>
                <button
                  onClick={() =>
                    setTaskModal({
                      open: true,
                      mode: 'add',
                      task: {
                        date: todayStr,
                        title: '',
                        subjectId: subjects[0]?.id || 'sub-chi',
                        type: '必做',
                        startTime: '19:00',
                        endTime: '20:00',
                        plannedMinutes: 60
                      }
                    })
                  }
                  className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#3E352F] text-white text-sm font-medium hover:opacity-90 transition"
                >
                  <Plus className="w-4 h-4" /> 新增任務
                </button>
              </div>

              {todayTasks.length === 0 ? (
                <div className="text-center py-12 bg-[#FAF6F0] rounded-2xl border border-dashed border-[#DFD3C3]">
                  <p className="text-3xl mb-2">{activeCompanion.emoji}</p>
                  <p className="text-sm text-[#7A6B60]">今天還沒有排定任務喔，點擊右上方新增或恢復預設吧！</p>
                  <button
                    onClick={() => handleResetDefaultPlan(todayStr)}
                    className="mt-3 px-4 py-1.5 rounded-xl bg-white border border-[#DFD3C3] text-xs font-medium text-[#5A4D44]"
                  >
                    載入預設學測計畫
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {todayTasks.map((task) => {
                    const subj = getSubjectById(task.subjectId);
                    const isRunning = runningTaskId === task.id;
                    const elapsed = taskSeconds[task.id] || 0;
                    const isOptional = task.type === '選做';
                    return (
                      <div
                        key={task.id}
                        className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                          task.completed
                            ? 'bg-[#F8FAF8] border-[#D4E6D9] opacity-80'
                            : task.skipped
                            ? 'bg-[#F7F6F5] border-[#E5E2DF] opacity-65'
                            : isRunning
                            ? 'bg-[#FFFDF8] border-[#E9D2AF] shadow-md'
                            : 'bg-[#FCF9F5] border-[#EFE8DE] hover:border-[#DFD3C3]'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <button
                            onClick={() => handleCompleteTask(task)}
                            disabled={task.completed}
                            className="mt-0.5 text-[#B57B52] hover:scale-110 transition"
                            title="完成打卡"
                          >
                            {task.completed ? (
                              <CheckCircle2 className="w-6 h-6 text-[#5BB58B]" />
                            ) : (
                              <Circle className="w-6 h-6 text-[#CBBBA9]" />
                            )}
                          </button>
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span
                                className="text-[11px] font-bold px-2.5 py-0.5 rounded-full"
                                style={{ backgroundColor: subj.bg, color: subj.color }}
                              >
                                {subj.name}
                              </span>
                              <span
                                className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${
                                  task.type === '必做'
                                    ? 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3]'
                                    : task.type === '選做'
                                    ? 'bg-[#F0F9FF] text-[#0369A1] border-[#BAE6FD]'
                                    : 'bg-[#F5EFE6] text-[#7A6B60] border-[#E6DACB]'
                                }`}
                              >
                                {task.type}
                              </span>
                              <span className="text-xs text-[#8C7B70] font-mono">
                                {task.startTime} - {task.endTime} ({task.plannedMinutes}分)
                              </span>
                              {task.skipped && (
                                <span className="text-[11px] text-[#8C7B70] bg-[#EAE6E1] px-2 py-0.5 rounded-full">
                                  已跳過
                                </span>
                              )}
                            </div>
                            <h4
                              className={`font-semibold text-sm sm:text-base ${
                                task.completed || task.skipped
                                  ? 'line-through text-[#8C7B70]'
                                  : 'text-[#3E352F]'
                              }`}
                            >
                              {task.title}
                            </h4>
                            {(elapsed > 0 || task.actualMinutes > 0) && (
                              <p className="text-xs text-[#B57B52] mt-1 font-mono">
                                專注計時：{formatSeconds(elapsed)}
                                {task.actualMinutes > 0 ? `（已紀錄 ${task.actualMinutes} 分鐘）` : ''}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* 操作按鈕 */}
                        {!task.completed && (
                          <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                            {!task.skipped && (
                              <>
                                <button
                                  onClick={() => handleToggleTimer(task.id)}
                                  className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                                    isRunning
                                      ? 'bg-[#E5B23A] text-white'
                                      : 'bg-white border border-[#DFD3C3] text-[#5A4D44] hover:bg-[#FAF0E1]'
                                  }`}
                                >
                                  {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                  {isRunning ? '暫停' : elapsed > 0 ? '繼續' : '開始'}
                                </button>
                                <button
                                  onClick={() => handleCompleteTask(task)}
                                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#5BB58B] text-white text-xs font-semibold hover:opacity-90 transition"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5" /> 打卡 +5⭐
                                </button>
                              </>
                            )}
                            {isOptional && (
                              <button
                                onClick={() => handleSkipTask(task.id)}
                                className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[#F0ECE6] text-[#7A6B60] text-xs font-medium hover:bg-[#E5DFD6]"
                              >
                                <SkipForward className="w-3.5 h-3.5" />
                                {task.skipped ? '恢復' : '跳過'}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* =======================================
            02｜學習日曆
        ======================================= */}
        {activeTab === 'calendar' && (
          <div className="space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-[#EFE8DE] shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1))
                    }
                    className="p-2 rounded-xl bg-[#F5EFE6] hover:bg-[#EAE0D5]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <h2 className="text-lg font-bold text-[#3E352F] min-w-[120px] text-center">
                    {calendarMonth.getFullYear()} 年 {calendarMonth.getMonth() + 1} 月
                  </h2>
                  <button
                    onClick={() =>
                      setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1))
                    }
                    className="p-2 rounded-xl bg-[#F5EFE6] hover:bg-[#EAE0D5]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* 視圖切換 */}
                <div className="flex items-center gap-1 bg-[#F5EFE6] p-1 rounded-2xl">
                  {[
                    { id: 'month', label: '月曆' },
                    { id: 'week', label: '週視圖' },
                    { id: 'timeline', label: '每日時間軸' }
                  ].map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setCalendarView(v.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                        calendarView === v.id ? 'bg-white text-[#3E352F] shadow-sm' : 'text-[#8C7B70]'
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 月曆視圖 */}
              {calendarView === 'month' && (
                <div>
                  <div className="grid grid-cols-7 text-center text-xs font-semibold text-[#8C7B70] mb-2">
                    {['日', '一', '二', '三', '四', '五', '六'].map((w) => (
                      <div key={w} className="py-1">{w}</div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1.5">
                    {monthDays.map((dateStr, idx) => {
                      if (!dateStr) return <div key={`empty-${idx}`} className="h-16 sm:h-20" />;
                      const dayTasks = tasks.filter((t) => t.date === dateStr);
                      const isExam = dateStr === examDate;
                      const isSelected = dateStr === selectedDate;
                      const isToday = dateStr === todayStr;
                      return (
                        <button
                          key={dateStr}
                          onClick={() => setSelectedDate(dateStr)}
                          className={`h-16 sm:h-20 rounded-2xl p-1.5 border text-left flex flex-col justify-between transition ${
                            isSelected
                              ? 'border-[#B57B52] bg-[#FAF0E1] shadow-sm'
                              : isExam
                              ? 'border-[#E88B9C] bg-[#FDF0F2]'
                              : 'border-[#F0E7DB] bg-[#FCF9F5] hover:bg-[#F5EFE6]'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span
                              className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center ${
                                isToday ? 'bg-[#3E352F] text-white' : 'text-[#5A4D44]'
                              }`}
                            >
                              {Number(dateStr.slice(8))}
                            </span>
                            {isExam && (
                              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-[#E88B9C] text-white">
                                學測
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {dayTasks.slice(0, 4).map((t) => (
                              <span
                                key={t.id}
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: getSubjectById(t.subjectId).color }}
                                title={t.title}
                              />
                            ))}
                            {dayTasks.length > 4 && (
                              <span className="text-[9px] text-[#8C7B70]">+{dayTasks.length - 4}</span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 週視圖 */}
              {calendarView === 'week' && (
                <div className="grid grid-cols-1 sm:grid-cols-7 gap-2">
                  {weekDates.map((dateStr) => {
                    const dayTasks = tasks.filter((t) => t.date === dateStr);
                    const isSelected = dateStr === selectedDate;
                    const isExam = dateStr === examDate;
                    return (
                      <div
                        key={dateStr}
                        onClick={() => setSelectedDate(dateStr)}
                        className={`p-3 rounded-2xl border cursor-pointer min-h-[140px] ${
                          isSelected
                            ? 'border-[#B57B52] bg-[#FAF0E1]'
                            : 'border-[#EFE8DE] bg-[#FCF9F5]'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-[#3E352F]">{dateStr.slice(5)}</span>
                          {isExam && (
                            <span className="text-[9px] bg-[#E88B9C] text-white px-1.5 py-0.5 rounded-full">
                              考試日
                            </span>
                          )}
                        </div>
                        <div className="space-y-1.5">
                          {dayTasks.map((t) => (
                            <div
                              key={t.id}
                              className="text-[11px] p-1.5 rounded-lg bg-white border border-[#EAE0D5] truncate"
                              style={{ borderLeft: `3px solid ${getSubjectById(t.subjectId).color}` }}
                            >
                              {t.title}
                            </div>
                          ))}
                          {dayTasks.length === 0 && (
                            <p className="text-[11px] text-[#B8AAA0]">無排定任務</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* 每日時間軸 */}
              {calendarView === 'timeline' && (
                <div className="space-y-3">
                  {selectedDateTasks.length === 0 ? (
                    <p className="text-sm text-[#8C7B70] text-center py-8">此日期尚無時間軸任務</p>
                  ) : (
                    [...selectedDateTasks]
                      .sort((a, b) => a.startTime.localeCompare(b.startTime))
                      .map((t) => {
                        const subj = getSubjectById(t.subjectId);
                        return (
                          <div key={t.id} className="flex items-stretch gap-4">
                            <div className="w-20 text-right text-xs font-mono text-[#8C7B70] pt-3">
                              <div>{t.startTime}</div>
                              <div className="text-[10px] opacity-70">{t.endTime}</div>
                            </div>
                            <div
                              className="flex-1 p-3.5 rounded-2xl bg-[#FCF9F5] border border-[#EFE8DE]"
                              style={{ borderLeft: `4px solid ${subj.color}` }}
                            >
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-xs font-bold" style={{ color: subj.color }}>
                                  {subj.name}
                                </span>
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-[#EAE0D5]">
                                  {t.type}
                                </span>
                              </div>
                              <p className="text-sm font-semibold text-[#3E352F]">{t.title}</p>
                            </div>
                          </div>
                        );
                      })
                  )}
                </div>
              )}
            </div>

            {/* 選定日期的任務管理面板 */}
            <div className="bg-white rounded-3xl p-6 border border-[#EFE8DE] shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-[#3E352F] flex items-center gap-2">
                    {selectedDate} 學習安排
                    {selectedDate === examDate && (
                      <span className="text-xs bg-[#E88B9C] text-white px-2.5 py-0.5 rounded-full">
                        🎯 {examName}
                      </span>
                    )}
                  </h3>
                  <p className="text-xs text-[#8C7B70]">可自由新增、修改、刪除、排序或複製其他日期計畫</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() =>
                      setTaskModal({
                        open: true,
                        mode: 'add',
                        task: {
                          date: selectedDate,
                          title: '',
                          subjectId: subjects[0]?.id || 'sub-chi',
                          type: '必做',
                          startTime: '09:00',
                          endTime: '10:00',
                          plannedMinutes: 60
                        }
                      })
                    }
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#3E352F] text-white text-xs font-semibold"
                  >
                    <Plus className="w-3.5 h-3.5" /> 新增任務
                  </button>
                  <button
                    onClick={() => handleResetDefaultPlan(selectedDate)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#F5EFE6] text-[#5A4D44] text-xs font-medium hover:bg-[#EAE0D5]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> 恢復當日預設
                  </button>
                </div>
              </div>

              {/* 複製其他日期計畫列 */}
              <div className="flex flex-wrap items-center gap-2 bg-[#FAF6F0] p-3 rounded-2xl border border-[#EFE8DE]">
                <Copy className="w-4 h-4 text-[#B57B52]" />
                <span className="text-xs text-[#5A4D44] font-medium">複製其他日期計畫到此日：</span>
                <input
                  type="date"
                  value={copySourceDate}
                  onChange={(e) => setCopySourceDate(e.target.value)}
                  className="text-xs px-2.5 py-1 rounded-xl border border-[#DFD3C3] bg-white"
                />
                <button
                  onClick={() => handleCopyPlan(copySourceDate, selectedDate)}
                  className="px-3 py-1 rounded-xl bg-[#B57B52] text-white text-xs font-semibold hover:opacity-90"
                >
                  一鍵複製
                </button>
              </div>

              {/* 任務清單與上下排序 */}
              <div className="space-y-2.5">
                {selectedDateTasks.map((t, idx) => {
                  const subj = getSubjectById(t.subjectId);
                  return (
                    <div
                      key={t.id}
                      className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FCF9F5] border border-[#EFE8DE]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex flex-col gap-0.5">
                          <button
                            onClick={() => handleMoveTask(selectedDate, t.id, 'up')}
                            disabled={idx === 0}
                            className="p-0.5 text-[#8C7B70] disabled:opacity-30 hover:text-[#3E352F]"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleMoveTask(selectedDate, t.id, 'down')}
                            disabled={idx === selectedDateTasks.length - 1}
                            className="p-0.5 text-[#8C7B70] disabled:opacity-30 hover:text-[#3E352F]"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span
                              className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                              style={{ backgroundColor: subj.bg, color: subj.color }}
                            >
                              {subj.name}
                            </span>
                            <span className="text-[11px] font-mono text-[#8C7B70]">
                              {t.startTime}-{t.endTime}
                            </span>
                            <span className="text-[10px] bg-white border border-[#EAE0D5] px-1.5 py-0.5 rounded-full">
                              {t.type}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-[#3E352F] mt-0.5">{t.title}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => setTaskModal({ open: true, mode: 'edit', task: t })}
                          className="p-2 rounded-xl bg-white border border-[#EAE0D5] text-[#5A4D44] hover:bg-[#FAF0E1]"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteTask(t.id)}
                          className="p-2 rounded-xl bg-white border border-[#EAE0D5] text-[#E88B9C] hover:bg-[#FDF0F2]"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
                {selectedDateTasks.length === 0 && (
                  <p className="text-center text-sm text-[#9E8E83] py-6">此日期目前沒有任務。</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* =======================================
            03｜學習中心
        ======================================= */}
        {activeTab === 'hub' && (
          <div className="space-y-6">
            {/* 科目分頁列 */}
            <div className="bg-white rounded-3xl p-5 border border-[#EFE8DE] shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h2 className="text-lg font-bold text-[#3E352F]">科目學習檔案</h2>
                <button
                  onClick={() => setSubjectModalOpen(true)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#F5EFE6] text-[#5A4D44] text-xs font-semibold hover:bg-[#EAE0D5]"
                >
                  <Plus className="w-3.5 h-3.5" /> 自訂新增科目
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {subjects.map((subj) => {
                  const active = selectedSubjectId === subj.id;
                  return (
                    <button
                      key={subj.id}
                      onClick={() => setSelectedSubjectId(subj.id)}
                      className={`px-4 py-2 rounded-2xl text-sm font-bold border transition ${
                        active ? 'shadow-sm scale-105' : 'opacity-75 hover:opacity-100'
                      }`}
                      style={{
                        backgroundColor: active ? subj.bg : '#FAF6F0',
                        color: active ? subj.color : '#6E6057',
                        borderColor: active ? subj.color : '#EAE0D5'
                      }}
                    >
                      {subj.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 搜尋與新增紀錄 */}
            <div className="bg-white rounded-3xl p-6 border border-[#EFE8DE] shadow-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="relative flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-[#9E8E83] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={logSearch}
                    onChange={(e) => setLogSearch(e.target.value)}
                    placeholder="搜尋學習內容、知識點或錯題..."
                    className="w-full pl-9 pr-4 py-2 rounded-2xl bg-[#FAF6F0] border border-[#EAE0D5] text-sm focus:outline-none focus:border-[#B57B52]"
                  />
                </div>
                <button
                  onClick={() =>
                    setLogModal({
                      open: true,
                      mode: 'add',
                      log: {
                        date: todayStr,
                        subjectId: selectedSubjectId,
                        content: '',
                        keyPoints: '',
                        mistakes: '',
                        duration: 60,
                        accuracy: 85,
                        isMock: false
                      }
                    })
                  }
                  className="flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-[#3E352F] text-white text-sm font-medium hover:opacity-90"
                >
                  <Plus className="w-4 h-4" /> 新增學習紀錄
                </button>
              </div>

              {/* 紀錄列表 */}
              <div className="space-y-4">
                {studyLogs
                  .filter(
                    (l) =>
                      l.subjectId === selectedSubjectId &&
                      (l.content.includes(logSearch) ||
                        l.keyPoints.includes(logSearch) ||
                        l.mistakes.includes(logSearch))
                  )
                  .sort((a, b) => b.date.localeCompare(a.date))
                  .map((log) => {
                    const subj = getSubjectById(log.subjectId);
                    return (
                      <div
                        key={log.id}
                        className="p-5 rounded-2xl bg-[#FCF9F5] border border-[#EFE8DE] space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-mono font-bold text-[#8C7B70]">{log.date}</span>
                            <span
                              className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                              style={{ backgroundColor: subj.bg, color: subj.color }}
                            >
                              {subj.name}
                            </span>
                            {log.isMock && (
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FFF1F2] text-[#BE123C]">
                                模擬考
                              </span>
                            )}
                            <span className="text-xs text-[#7A6B60] bg-white px-2.5 py-0.5 rounded-full border border-[#EAE0D5]">
                              ⏱ {log.duration} 分鐘
                            </span>
                            <span className="text-xs text-[#5BB58B] font-bold bg-[#EDF8F2] px-2.5 py-0.5 rounded-full">
                              正確率 {log.accuracy}%
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => setLogModal({ open: true, mode: 'edit', log })}
                              className="p-1.5 rounded-lg bg-white border border-[#EAE0D5] text-[#5A4D44]"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => {
                                setStudyLogs((prev) => prev.filter((item) => item.id !== log.id));
                                showToast('已刪除學習紀錄', '🗑️');
                              }}
                              className="p-1.5 rounded-lg bg-white border border-[#EAE0D5] text-[#E88B9C]"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <h4 className="font-bold text-[#3E352F] text-base">{log.content}</h4>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                          <div className="bg-white p-3 rounded-xl border border-[#EAE0D5]">
                            <p className="font-bold text-[#5BB58B] mb-1">💡 重要知識點</p>
                            <p className="text-[#5A4D44] leading-relaxed">{log.keyPoints || '尚未填寫'}</p>
                          </div>
                          <div className="bg-white p-3 rounded-xl border border-[#EAE0D5]">
                            <p className="font-bold text-[#E88B9C] mb-1">📌 錯題與待加強</p>
                            <p className="text-[#5A4D44] leading-relaxed">{log.mistakes || '尚未填寫'}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        )}

        {/* =======================================
            04｜SKZOO 寵物陪伴室
        ======================================= */}
        {activeTab === 'skzoo' && (
          <div className="space-y-6">
            {/* 自習室主舞台 */}
            <div
              className="rounded-3xl p-6 sm:p-8 border shadow-sm transition-all duration-500 relative overflow-hidden"
              style={{ backgroundColor: activeCompanion.bgLight, borderColor: activeCompanion.border }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <h2 className="text-xl font-bold text-[#3E352F]">SKZOO 自習陪伴室</h2>
                  <p className="text-xs text-[#6E6057] mt-0.5">
                    無懲罰純鼓勵空間！每完成 1 項任務獲得 5 顆星星 ⭐
                  </p>
                </div>
                <button
                  onClick={() => setShowAllMembers(!showAllMembers)}
                  className="px-4 py-2 rounded-2xl bg-white/90 border border-[#DFD3C3] text-xs font-bold text-[#3E352F] shadow-sm hover:scale-105 transition"
                >
                  {showAllMembers ? '切換回單獨陪伴' : '切換全員 8 隻同框 ✨'}
                </button>
              </div>

              {showAllMembers ? (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {SKZOO_MEMBERS.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => {
                        setActiveCompanionId(m.id);
                        setShowAllMembers(false);
                        const q = m.quotes[Math.floor(Math.random() * m.quotes.length)];
                        showToast(`${m.name}：${q}`, m.emoji);
                      }}
                      className="bg-white/90 rounded-2xl p-4 border-2 transition hover:-translate-y-1 flex flex-col items-center text-center shadow-sm"
                      style={{ borderColor: m.id === activeCompanionId ? m.color : 'transparent' }}
                    >
                      <span className="text-4xl mb-2 animate-bounce">{m.emoji}</span>
                      <span className="font-bold text-sm" style={{ color: m.color }}>
                        {m.name}
                      </span>
                      <span className="text-[11px] text-[#7A6B60]">{m.member}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 py-4">
                  <button
                    onClick={() => {
                      const q =
                        activeCompanion.quotes[
                          Math.floor(Math.random() * activeCompanion.quotes.length)
                        ];
                      showToast(`${activeCompanion.name}：${q}`, activeCompanion.emoji);
                    }}
                    className="w-36 h-36 rounded-full bg-white shadow-lg border-4 flex items-center justify-center text-7xl hover:scale-110 active:scale-95 transition cursor-pointer"
                    style={{ borderColor: activeCompanion.color }}
                    title="點我互動拿鼓勵！"
                  >
                    {activeCompanion.emoji}
                  </button>
                  <div className="max-w-md bg-white/90 rounded-3xl p-5 border border-white shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-bold text-lg" style={{ color: activeCompanion.color }}>
                        {activeCompanion.name}
                      </span>
                      <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#F5EFE6] text-[#7A6B60]">
                        {activeCompanion.member}｜{activeCompanion.role}
                      </span>
                    </div>
                    <p className="text-sm text-[#4A403A] leading-relaxed">
                      {activeCompanion.quotes[0]}
                    </p>
                    <p className="text-[11px] text-[#8C7B70] mt-3">
                      💡 點擊 {activeCompanion.name} 或下方已解鎖的禮物，就能聽聽專屬鼓勵話語！
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* 8 位成員切換列 */}
            <div className="bg-white rounded-3xl p-6 border border-[#EFE8DE] shadow-sm">
              <h3 className="text-base font-bold text-[#3E352F] mb-3">選擇你的主要陪伴夥伴（全員 8 隻）</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {SKZOO_MEMBERS.map((m) => {
                  const active = m.id === activeCompanionId;
                  return (
                    <button
                      key={m.id}
                      onClick={() => {
                        setActiveCompanionId(m.id);
                        setShowAllMembers(false);
                        showToast(`已切換成 ${m.name} (${m.member}) 陪你讀書！`, m.emoji);
                      }}
                      className={`p-3 rounded-2xl border-2 flex items-center gap-3 transition text-left ${
                        active ? 'shadow-sm scale-[1.02]' : 'opacity-80 hover:opacity-100'
                      }`}
                      style={{
                        backgroundColor: m.bgLight,
                        borderColor: active ? m.color : 'transparent'
                      }}
                    >
                      <span className="text-3xl">{m.emoji}</span>
                      <div>
                        <p className="font-bold text-xs sm:text-sm" style={{ color: m.color }}>
                          {m.name}
                        </p>
                        <p className="text-[11px] text-[#7A6B60]">{m.member}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 星星解鎖互動禮物區 */}
            <div className="bg-white rounded-3xl p-6 border border-[#EFE8DE] shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-[#3E352F]">互動禮物陳列架</h3>
                  <p className="text-xs text-[#8C7B70]">累計星星自動解鎖，點擊禮物即可與 {activeCompanion.name} 互動</p>
                </div>
                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFF6DC] border border-[#F5DB9A] text-[#B8860B] font-bold text-sm">
                  <Star className="w-4 h-4 fill-[#F4C430] text-[#F4C430]" />
                  {stars} 顆星星
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {GIFTS.map((gift) => {
                  const unlocked = stars >= gift.cost;
                  return (
                    <button
                      key={gift.id}
                      onClick={() => {
                        if (!unlocked) {
                          showToast(`再累積 ${gift.cost - stars} 顆星星就能解鎖「${gift.name}」囉！加油！`, '🔒');
                          return;
                        }
                        const msg =
                          activeCompanion.giftQuotes[gift.id] || activeCompanion.quotes[0];
                        showToast(`${activeCompanion.name}：${msg}`, gift.emoji);
                      }}
                      className={`p-4 rounded-2xl border text-center transition flex flex-col items-center justify-between gap-2 ${
                        unlocked
                          ? 'bg-[#FCF9F5] border-[#E6DACB] hover:border-[#B57B52] hover:-translate-y-0.5 cursor-pointer'
                          : 'bg-[#F5F4F2] border-[#E6E4E1] opacity-60'
                      }`}
                    >
                      <span className="text-4xl">{unlocked ? gift.emoji : '🔒'}</span>
                      <div>
                        <p className="font-bold text-sm text-[#3E352F]">{gift.name}</p>
                        <p className="text-[11px] text-[#8C7B70] mt-0.5">{gift.desc}</p>
                      </div>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          unlocked
                            ? 'bg-[#EDF8F2] text-[#5BB58B]'
                            : 'bg-[#EAE0D5] text-[#7A6B60]'
                        }`}
                      >
                        {unlocked ? '已解鎖・點擊互動' : `需要 ${gift.cost} ⭐`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* =======================================
            05｜數據統計
        ======================================= */}
        {activeTab === 'stats' && (
          <div className="space-y-6">
            {/* 總覽指標卡片 */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-3xl p-5 border border-[#EFE8DE] shadow-sm">
                <p className="text-xs text-[#8C7B70]">累計學習總時長</p>
                <p className="text-2xl font-black text-[#3E352F] mt-1">
                  {analyticsData.totalStudyHours} <span className="text-sm font-normal">小時</span>
                </p>
              </div>
              <div className="bg-white rounded-3xl p-5 border border-[#EFE8DE] shadow-sm">
                <p className="text-xs text-[#8C7B70]">累計獲得星星</p>
                <p className="text-2xl font-black text-[#D4A359] mt-1">
                  {stars} <span className="text-sm font-normal">顆</span>
                </p>
              </div>
              <div className="bg-white rounded-3xl p-5 border border-[#EFE8DE] shadow-sm">
                <p className="text-xs text-[#8C7B70]">必做任務完成率</p>
                <p className="text-2xl font-black text-[#5BB58B] mt-1">
                  {analyticsData.overallRequiredRate}%
                </p>
                <p className="text-[11px] text-[#9E8E83]">
                  完成 {analyticsData.allRequiredDone} / {analyticsData.allRequiredTotal} 項
                </p>
              </div>
              <div className="bg-white rounded-3xl p-5 border border-[#EFE8DE] shadow-sm">
                <p className="text-xs text-[#8C7B70]">選做任務狀態</p>
                <p className="text-xl font-black text-[#5C9CE6] mt-1">
                  完成 {analyticsData.optDone}・跳過 {analyticsData.optSkipped}
                </p>
                <p className="text-[11px] text-[#9E8E83]">距離 {examName} 剩 {daysUntilExam} 天</p>
              </div>
            </div>

            {/* 圖表區 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 各科目學習時間佔比 */}
              <div className="bg-white rounded-3xl p-6 border border-[#EFE8DE] shadow-sm">
                <h3 className="text-base font-bold text-[#3E352F] mb-4">各科目學習時間佔比（分鐘）</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={analyticsData.pieData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        innerRadius={45}
                        paddingAngle={4}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {analyticsData.pieData.map((entry, idx) => (
                          <Cell key={`cell-${idx}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* 近 7 日學習紀錄 */}
              <div className="bg-white rounded-3xl p-6 border border-[#EFE8DE] shadow-sm">
                <h3 className="text-base font-bold text-[#3E352F] mb-4">每日學習紀錄（近 7 日分鐘數）</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={analyticsData.dailyBarData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#EFE8DE" />
                      <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#8C7B70' }} />
                      <YAxis tick={{ fontSize: 12, fill: '#8C7B70' }} />
                      <Tooltip />
                      <Bar dataKey="minutes" fill="#B57B52" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* 模擬考試正確率變化趨勢 */}
            <div className="bg-white rounded-3xl p-6 border border-[#EFE8DE] shadow-sm">
              <h3 className="text-base font-bold text-[#3E352F] mb-4">模擬考試正確率變化趨勢 (%)</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={analyticsData.mockTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#EFE8DE" />
                    <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#8C7B70' }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#8C7B70' }} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="accuracy"
                      stroke="#E88B9C"
                      strokeWidth={3}
                      dot={{ r: 5, fill: '#E88B9C' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* 手機版底部導覽列 */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#EFE8DE] px-2 py-2 flex justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition ${
                active ? 'text-[#B57B52] bg-[#FAF0E1]' : 'text-[#8C7B70]'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-bold">{item.label.slice(0, 4)}</span>
            </button>
          );
        })}
      </nav>

      {/* Toast 提示訊息 */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#3E352F] text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2 text-sm max-w-[90vw] animate-bounce">
          <span className="text-lg">{toast.emoji}</span>
          <span>{toast.message}</span>
        </div>
      )}

      {/* 完成打卡慶祝彈窗 */}
      {celebrationModal && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full text-center shadow-2xl border border-[#EFE8DE]">
            <div className="text-6xl mb-3 animate-bounce">{celebrationModal.companion.emoji}</div>
            <h3 className="text-xl font-black text-[#3E352F]">任務完成！+5 ⭐</h3>
            <p className="text-xs text-[#8C7B70] mt-1">已完成：「{celebrationModal.taskTitle}」</p>
            <div
              className="mt-4 p-4 rounded-2xl text-sm text-[#4A403A]"
              style={{ backgroundColor: celebrationModal.companion.bgLight }}
            >
              <p className="font-bold text-xs mb-1" style={{ color: celebrationModal.companion.color }}>
                {celebrationModal.companion.name} ({celebrationModal.companion.member})
              </p>
              <p>{celebrationModal.quote}</p>
            </div>
            <button
              onClick={() => setCelebrationModal(null)}
              className="mt-5 w-full py-2.5 rounded-2xl bg-[#3E352F] text-white font-bold text-sm"
            >
              開心收下星星！
            </button>
          </div>
        </div>
      )}

      {/* 個人設定彈窗 */}
      {settingsModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-[#3E352F]">個人與考試設定</h3>
              <button onClick={() => setSettingsModalOpen(false)} className="p-1 text-[#8C7B70]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <label className="block text-xs font-bold text-[#7A6B60] mb-1">使用者暱稱</label>
                <input
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#DFD3C3]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#7A6B60] mb-1">考試倒數名稱</label>
                <input
                  value={examName}
                  onChange={(e) => setExamName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#DFD3C3]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#7A6B60] mb-1">目標考試日期</label>
                <input
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-[#DFD3C3]"
                />
              </div>
            </div>
            <button
              onClick={() => {
                setSettingsModalOpen(false);
                showToast('設定已自動儲存！', '✅');
              }}
              className="w-full py-2.5 rounded-2xl bg-[#3E352F] text-white font-bold text-sm"
            >
              完成並儲存
            </button>
          </div>
        </div>
      )}

      {/* PWA 安裝說明彈窗 */}
      {pwaModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-lg text-[#3E352F] flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-[#B57B52]" /> 安裝到主畫面 (PWA)
              </h3>
              <button onClick={() => setPwaModalOpen(false)} className="p-1 text-[#8C7B70]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-sm text-[#5A4D44] space-y-2 leading-relaxed">
              <p>本網站所有學習資料皆透過 <strong>localStorage 自動離線儲存</strong>，重新整理也不會遺失。</p>
              <div className="bg-[#FAF6F0] p-3 rounded-2xl text-xs space-y-1.5">
                <p><strong>🍎 iPhone / iPad (Safari)：</strong>點擊底部「分享」圖示 → 選擇「加入主畫面」。</p>
                <p><strong>🤖 Android (Chrome)：</strong>點擊右上角「⋮」→ 選擇「加到主畫面」或「安裝應用程式」。</p>
              </div>
            </div>
            <button
              onClick={() => setPwaModalOpen(false)}
              className="w-full py-2.5 rounded-2xl bg-[#3E352F] text-white font-bold text-sm"
            >
              知道了
            </button>
          </div>
        </div>
      )}

      {/* 新增/編輯任務彈窗 */}
      {taskModal.open && (
        <TaskFormModal
          mode={taskModal.mode}
          initialTask={taskModal.task}
          subjects={subjects}
          onClose={() => setTaskModal({ open: false, mode: 'add', task: null })}
          onSave={handleSaveTask}
        />
      )}

      {/* 新增/編輯學習紀錄彈窗 */}
      {logModal.open && (
        <LogFormModal
          mode={logModal.mode}
          initialLog={logModal.log}
          subjects={subjects}
          onClose={() => setLogModal({ open: false, mode: 'add', log: null })}
          onSave={(logData) => {
            if (logModal.mode === 'add') {
              setStudyLogs((prev) => [{ ...logData, id: `log-${Date.now()}` }, ...prev]);
              showToast('已新增學習紀錄！', '📚');
            } else {
              setStudyLogs((prev) => prev.map((l) => (l.id === logData.id ? logData : l)));
              showToast('已更新學習紀錄！', '✅');
            }
            setLogModal({ open: false, mode: 'add', log: null });
          }}
        />
      )}

      {/* 自訂新增科目彈窗 */}
      {subjectModalOpen && (
        <SubjectFormModal
          onClose={() => setSubjectModalOpen(false)}
          onSave={(newSub) => {
            setSubjects((prev) => [...prev, newSub]);
            setSelectedSubjectId(newSub.id);
            setSubjectModalOpen(false);
            showToast(`已新增科目「${newSub.name}」！`, '🎨');
          }}
        />
      )}
    </div>
  );
}

// ==========================================
// 子元件：表單彈窗
// ==========================================
function TaskFormModal({ mode, initialTask, subjects, onClose, onSave }) {
  const [form, setForm] = useState(initialTask);

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-lg text-[#3E352F]">
            {mode === 'add' ? '新增學習任務' : '編輯學習任務'}
          </h3>
          <button onClick={onClose} className="p-1 text-[#8C7B70]">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-3 text-sm">
          <div>
            <label className="block text-xs font-bold text-[#7A6B60] mb-1">任務名稱</label>
            <input
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="例如：英文閱讀測驗 2 篇"
              className="w-full px-3 py-2 rounded-xl border border-[#DFD3C3]"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#7A6B60] mb-1">科目</label>
              <select
                value={form.subjectId}
                onChange={(e) => setForm({ ...form, subjectId: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#DFD3C3] bg-white"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#7A6B60] mb-1">類型</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#DFD3C3] bg-white"
              >
                {TASK_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-xs font-bold text-[#7A6B60] mb-1">開始</label>
              <input
                type="time"
                value={form.startTime}
                onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                className="w-full px-2 py-2 rounded-xl border border-[#DFD3C3]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#7A6B60] mb-1">結束</label>
              <input
                type="time"
                value={form.endTime}
                onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                className="w-full px-2 py-2 rounded-xl border border-[#DFD3C3]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#7A6B60] mb-1">預計(分)</label>
              <input
                type="number"
                value={form.plannedMinutes}
                onChange={(e) => setForm({ ...form, plannedMinutes: Number(e.target.value) })}
                className="w-full px-2 py-2 rounded-xl border border-[#DFD3C3]"
              />
            </div>
          </div>
        </div>
        <button
          onClick={() => {
            if (!form.title.trim()) return;
            onSave(form);
          }}
          className="w-full py-2.5 rounded-2xl bg-[#3E352F] text-white font-bold text-sm"
        >
          儲存任務
        </button>
      </div>
    </div>
  );
}

function LogFormModal({ mode, initialLog, subjects, onClose, onSave }) {
  const [form, setForm] = useState(initialLog);

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 max-w-md w-full space-y-3 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-lg text-[#3E352F]">
            {mode === 'add' ? '新增學習紀錄' : '編輯學習紀錄'}
          </h3>
          <button onClick={onClose} className="p-1 text-[#8C7B70]">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="space-y-2.5 text-sm">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-bold text-[#7A6B60] mb-1">日期</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#DFD3C3]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#7A6B60] mb-1">科目</label>
              <select
                value={form.subjectId}
                onChange={(e) => setForm({ ...form, subjectId: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-[#DFD3C3] bg-white"
              >
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-[#7A6B60] mb-1">每日學習內容</label>
            <input
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder="例如：116 學測數學模擬考"
              className="w-full px-3 py-2 rounded-xl border border-[#DFD3C3]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#7A6B60] mb-1">重要知識點</label>
            <textarea
              rows={2}
              value={form.keyPoints}
              onChange={(e) => setForm({ ...form, keyPoints: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#DFD3C3]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#7A6B60] mb-1">錯題紀錄</label>
            <textarea
              rows={2}
              value={form.mistakes}
              onChange={(e) => setForm({ ...form, mistakes: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-[#DFD3C3]"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-bold text-[#7A6B60] mb-1">學習時長(分)</label>
              <input
                type="number"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl border border-[#DFD3C3]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#7A6B60] mb-1">正確率(%)</label>
              <input
                type="number"
                min={0}
                max={100}
                value={form.accuracy}
                onChange={(e) => setForm({ ...form, accuracy: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-xl border border-[#DFD3C3]"
              />
            </div>
          </div>
          <label className="flex items-center gap-2 text-xs text-[#5A4D44] pt-1">
            <input
              type="checkbox"
              checked={form.isMock}
              onChange={(e) => setForm({ ...form, isMock: e.target.checked })}
            />
            標記為「模擬考試」（會納入數據趨勢圖）
          </label>
        </div>
        <button
          onClick={() => {
            if (!form.content.trim()) return;
            onSave(form);
          }}
          className="w-full py-2.5 rounded-2xl bg-[#3E352F] text-white font-bold text-sm"
        >
          儲存紀錄
        </button>
      </div>
    </div>
  );
}

function SubjectFormModal({ onClose, onSave }) {
  const [name, setName] = useState('');
  const palette = [
    { color: '#E88B9C', bg: '#FDF0F2' },
    { color: '#5C9CE6', bg: '#EDF4FD' },
    { color: '#5BB58B', bg: '#EDF8F2' },
    { color: '#D4A359', bg: '#FAF5EC' },
    { color: '#9B87F5', bg: '#F2F0FE' },
    { color: '#B57B52', bg: '#F7EFE8' }
  ];
  const [picked, setPicked] = useState(palette[4]);

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-lg text-[#3E352F]">自訂新增學習科目</h3>
          <button onClick={onClose} className="p-1 text-[#8C7B70]">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div>
          <label className="block text-xs font-bold text-[#7A6B60] mb-1">科目名稱</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="例如：社會、地理、歷代文選"
            className="w-full px-3 py-2 rounded-xl border border-[#DFD3C3] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#7A6B60] mb-2">選擇科目代表色</label>
          <div className="flex items-center gap-2">
            {palette.map((p) => (
              <button
                key={p.color}
                onClick={() => setPicked(p)}
                className={`w-8 h-8 rounded-full border-2 transition ${
                  picked.color === p.color ? 'scale-110 border-[#3E352F]' : 'border-transparent'
                }`}
                style={{ backgroundColor: p.color }}
              />
            ))}
          </div>
        </div>
        <button
          onClick={() => {
            if (!name.trim()) return;
            onSave({ id: `sub-${Date.now()}`, name: name.trim(), color: picked.color, bg: picked.bg });
          }}
          className="w-full py-2.5 rounded-2xl bg-[#3E352F] text-white font-bold text-sm"
        >
          建立科目檔案
        </button>
      </div>
    </div>
  );
}