/* ═══════════════════════════════════════════
   DATA — 陳逸辰 Portfolio
   ═══════════════════════════════════════════ */

/* ── 作品資料 ── */
const WORKS_DATA = {

  art: [
    {
      images: [
        'https://picsum.photos/id/1015/800/600',
        'https://picsum.photos/id/1018/800/600',
        'https://picsum.photos/id/1020/800/500'
      ],
      title: '山巒晨曦',
      tags: ['風景', '攝影'],
      desc: '以晨曦光影捕捉山巒層疊的靜謐之美，透過不同時段的自然光線變化，呈現大地從沉睡到甦醒的過渡瞬間。'
    },
    {
      images: [
        'https://picsum.photos/id/1040/600/900',
        'https://picsum.photos/id/1025/600/800',
        'https://picsum.photos/id/1074/600/900'
      ],
      title: '光影肖像',
      tags: ['人像', '光影'],
      desc: '探索自然光與人物情緒的交融，以側光、逆光等手法勾勒出人物內在的情感層次與性格特質。'
    },
    {
      images: [
        'https://picsum.photos/id/1069/800/600',
        'https://picsum.photos/id/1067/800/500'
      ],
      title: '城市脈絡',
      tags: ['建築', '文化'],
      desc: '記錄城市紋理中的設計語彙，從街角轉彎到天際線輪廓，觀察建築與人文環境的對話關係。'
    },
    {
      images: [
        'https://picsum.photos/id/1080/600/600',
        'https://picsum.photos/id/1079/600/700',
        'https://picsum.photos/id/1060/600/800',
        'https://picsum.photos/id/1057/600/600'
      ],
      title: '抽象構成',
      tags: ['插畫', '抽象'],
      desc: '透過色彩與形體的解構重組，在二維平面上創造出具有空間張力的視覺語言，挑戰觀者的感知邊界。'
    },
    {
      images: [
        'https://picsum.photos/id/110/800/700',
        'https://picsum.photos/id/106/800/600',
        'https://picsum.photos/id/1036/700/900'
      ],
      title: '自然紋理',
      tags: ['風景', '光影'],
      desc: '微距視角下的自然細節，從葉脈走向到水面波紋，捕捉肉眼容易忽略的精微之美。'
    },
  ],

  marketing: [],
  video: [],
  ecommerce: [],
  temple: [],
  digital: []
};

/* ── 分類資訊 ── */
const CATEGORY_INFO = {
  art:       { title: '藝術實踐', subtitle: 'Art Practice',              tagline: '人文美學｜文化底蘊' },
  marketing: { title: '行銷宣傳', subtitle: 'Marketing & Game Ads',      tagline: '遊戲廣告｜視覺張力' },
  video:     { title: '影音相關', subtitle: 'Video & Motion',            tagline: '動態感官｜敘事影像' },
  ecommerce: { title: '電商相關', subtitle: 'E-Commerce & Branding',     tagline: '商業敘事｜品牌轉化' },
  temple:    { title: '宮廟傳統', subtitle: 'Temple & Folk Heritage',    tagline: '民俗底蘊｜文化傳承' },
  digital:   { title: '流程專業', subtitle: 'Digital Lab & AI Research', tagline: '數位實驗｜AI研究' }
};

/* ── 畫廊側邊標籤 ── */
const GALLERY_LABELS = [
  { id: 'art',       label: '01 Graphic',   zh: '藝術實踐' },
  { id: 'marketing', label: '02 Marketing', zh: '行銷宣傳' },
  { id: 'video',     label: '03 Motion',    zh: '影音相關' },
  { id: 'ecommerce', label: '04 Commerce',  zh: '電商相關' },
  { id: 'temple',    label: '05 Heritage',  zh: '宮廟傳統' },
  { id: 'digital',   label: '06 Digital',   zh: '流程專業' },
];

/* ── 工具軍火庫 ── */
const TOOLS_DATA = [
  { name: 'Photoshop',        abbr: 'Ps',  category: '視覺核心', icon: 'image/Tools/Ps.png' },
  { name: 'Illustrator',      abbr: 'Ai',  category: '視覺核心', icon: 'image/Tools/Ai.png' },
  { name: 'InDesign',         abbr: 'Id',  category: '視覺核心', icon: 'image/Tools/Id.png' },
  { name: 'Premiere Pro',     abbr: 'Pr',  category: '動態敘事' },
  { name: 'After Effects',    abbr: 'Ae',  category: '動態敘事' },
  { name: 'CapCut',           abbr: 'Cc',  category: '動態敘事' },
  { name: 'Figma',            abbr: 'Fi',  category: '流程賦能' },
  { name: 'Midjourney',       abbr: 'Mj',  category: '流程賦能' },
  { name: 'Stable Diffusion', abbr: 'Sd',  category: '流程賦能' },
  { name: 'ComfyUI',          abbr: 'Cu',  category: '流程賦能' },
  { name: 'ChatGPT',          abbr: 'Gp',  category: '流程賦能' },
];

/* ── 工作經歷時間軸 ── */
const TIMELINE_DATA = [
  {
    chapter: 1,
    title: '藝術人文的築基',
    company: '朱銘美術館',
    period: '',
    desc: '在文化場域中磨練視覺傳達的敏銳度。此階段專注於「文化轉譯」，將深層內涵轉化為具藝術質感的設計語彙。',
    skills: ['視覺傳達', '文化轉譯', '藝術設計']
  },
  {
    chapter: 2,
    title: '品牌行銷與市場感知',
    company: "Ann'S 女鞋",
    period: '',
    desc: '進入節奏快速的零售領域，探索視覺如何與消費者心理產生連結。透過精準的影像修圖與排版，強化品牌吸引力。',
    skills: ['品牌行銷', '影像修圖', '排版設計', '消費者心理']
  },
  {
    chapter: 3,
    title: '多樣化空間與情境美學',
    company: '鼎鈺集團',
    period: '',
    desc: '負責大型連鎖集團的視覺整合，從環境佈置、燈箱設計到節慶企劃。在截然不同的行業屬性中，展現極強的設計適應力與執行深度。',
    skills: ['視覺整合', '環境佈置', '燈箱設計', '節慶企劃', '跨產業']
  },
  {
    chapter: 4,
    title: '數位張力與娛樂設計',
    company: '侍達遊戲藝術',
    period: '',
    desc: '致力於數位娛樂領域的視覺開發，專注於色彩心理與光影氛圍的營造。透過具備張力的構圖，直接驅動用戶的情緒回饋。',
    skills: ['遊戲視覺', '色彩心理', '光影氛圍', '情緒設計']
  }
];

/* ── 個人自傳 ── */
const BIO_TEXT = `開放、多元、不設界限。

我如玻璃般透明，卻擁有折射的能力——

將每一份獨特的需求，轉化為多重維度的視覺光譜。`;
