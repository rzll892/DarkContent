(() => {
  'use strict';

  const STORAGE_KEY = 'riz_studio_v2_6_fast';

  // PILIHAN DURASI LOOP VIDEO (5, 8, 10, 12, 15 DETIK)
  const DURATION_OPTIONS = [
    { value: 5, label: '5 Detik (Cepat)' },
    { value: 8, label: '8 Detik (Standar Reels/TikTok)' },
    { value: 10, label: '10 Detik (Santai)' },
    { value: 12, label: '12 Detik (Mendalam)' },
    { value: 15, label: '15 Detik (Full Story)' }
  ];

  // 1. 13 KONSEP ANIMASI LATAR
  const ENGINES = [
    {
      id: 'hollowScribble',
      name: 'Hollow House Scribble',
      desc: 'Arsir pensil kusut figur merenung lesu & kepala rumah meluruh'
    },
    {
      id: 'shatteredFacade',
      name: 'Shattered Facade Scribble',
      desc: 'Wajah retak bersketsa arsir yang perlahan pecah & hanyut'
    },
    {
      id: 'heavyBurden',
      name: 'Heavy Burden Scribble',
      desc: 'Sosok membungkuk menahan gumpalan arsir berat di punggung'
    },
    {
      id: 'dissolvingEcho',
      name: 'Dissolving Echo Scribble',
      desc: 'Figur menunduk dengan gema garis sketsa yang larut menjadi debu'
    },
    {
      id: 'pencilSketch',
      name: 'Broken Pencil Silhouette',
      desc: 'Sketsa pensil grafit menggambar figur abstrak & retakan sunyi'
    },
    {
      id: 'fractures',
      name: 'Kintsugi Fractures',
      desc: 'Pecahan bidang abstrak & garis retak bercahaya mendalam'
    },
    {
      id: 'threads',
      name: 'Unraveling Ink Threads',
      desc: 'Benang tinta arang kusut yang perlahan terurai halus'
    },
    {
      id: 'ripples',
      name: 'Lonely Rain Ripples',
      desc: 'Riak air hujan melingkar di permukaan gelap yang sunyi'
    },
    {
      id: 'bokeh',
      name: 'City Night Bokeh',
      desc: 'Lampu kota buram melayang & rintik kaca malam'
    },
    {
      id: 'aurora',
      name: 'Aurora Liquid Mesh',
      desc: 'Aliran cahaya sutra organik dalam loop mulus'
    },
    {
      id: 'starfield',
      name: 'Night Sky & Meteors',
      desc: 'Langit malam berbintang & lintasan meteor halus'
    },
    {
      id: 'waves',
      name: 'Audio-Reactive Waves',
      desc: 'Gelombang garis minimalis sinkron suara ambient'
    },
    {
      id: 'embers',
      name: 'Floating Dust & Embers',
      desc: 'Partikel debu cahaya hangat melayang pelan'
    }
  ];

  // 2. TEMA PALET WARNA (8 NUANSA)
  const THEMES = [
    {
      id: 'noir',
      name: 'Monochrome Noir',
      bgTop: '#060608',
      bgMid: '#111115',
      bgBottom: '#1c1c21',
      accent: '#f4f4f5',
      glow: 'rgba(244, 244, 245, 0.26)',
      secondaryGlow: 'rgba(161, 161, 170, 0.16)'
    },
    {
      id: 'midnight',
      name: 'Midnight Navy',
      bgTop: '#050a14',
      bgMid: '#0d1b36',
      bgBottom: '#15284c',
      accent: '#60a5fa',
      glow: 'rgba(96, 165, 250, 0.35)',
      secondaryGlow: 'rgba(56, 189, 248, 0.22)'
    },
    {
      id: 'maroon',
      name: 'Velvet Maroon',
      bgTop: '#100508',
      bgMid: '#260b13',
      bgBottom: '#3d121f',
      accent: '#fb7185',
      glow: 'rgba(251, 113, 133, 0.34)',
      secondaryGlow: 'rgba(244, 63, 94, 0.2)'
    },
    {
      id: 'gold',
      name: 'Obsidian Gold',
      bgTop: '#0b0906',
      bgMid: '#1c160d',
      bgBottom: '#2e2415',
      accent: '#facc15',
      glow: 'rgba(250, 204, 21, 0.32)',
      secondaryGlow: 'rgba(234, 179, 8, 0.18)'
    },
    {
      id: 'emerald',
      name: 'Deep Emerald',
      bgTop: '#040e0b',
      bgMid: '#09221a',
      bgBottom: '#10362a',
      accent: '#34d399',
      glow: 'rgba(52, 211, 153, 0.32)',
      secondaryGlow: 'rgba(16, 185, 129, 0.18)'
    },
    {
      id: 'indigo',
      name: 'Twilight Indigo',
      bgTop: '#080614',
      bgMid: '#151033',
      bgBottom: '#221a4f',
      accent: '#a78bfa',
      glow: 'rgba(167, 139, 250, 0.34)',
      secondaryGlow: 'rgba(139, 92, 246, 0.2)'
    },
    {
      id: 'sunset',
      name: 'Warm Dusk (Senja)',
      bgTop: '#120805',
      bgMid: '#29120b',
      bgBottom: '#421d11',
      accent: '#fb923c',
      glow: 'rgba(251, 146, 60, 0.34)',
      secondaryGlow: 'rgba(249, 115, 22, 0.2)'
    },
    {
      id: 'arctic',
      name: 'Arctic Slate',
      bgTop: '#060d12',
      bgMid: '#0f1f29',
      bgBottom: '#17303f',
      accent: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.32)',
      secondaryGlow: 'rgba(125, 211, 252, 0.18)'
    }
  ];

  // 3. PRESET STUDIO SIAP PAKAI
  const PRESETS = [
    {
      name: 'Hollow House Scribble',
      desc: 'Kepala Rumah Meluruh · Noir · 10 Detik',
      config: {
        engine: 'hollowScribble',
        theme: 'noir',
        loopDuration: 10,
        fontFamily: 'serif',
        textAlign: 'left',
        textPosX: 0,
        textPosY: 20,
        marginX: 12,
        letterSpacing: 0.5,
        blockGap: 22,
        textAnim: 'blurFocus',
        topKicker: 'RUANG KEPALA',
        mainQuote: 'Terlalu banyak hal yang *dipendam*, sampai rumah di dalam kepala terasa *kosong* dan berat.',
        subQuote: 'Istirahat sebentar, kamu tidak harus kuat setiap saat.'
      }
    },
    {
      name: 'Shattered Facade Scribble',
      desc: 'Wajah Retak Hanyut · Maroon · 10 Detik',
      config: {
        engine: 'shatteredFacade',
        theme: 'maroon',
        loopDuration: 10,
        fontFamily: 'serif',
        textAlign: 'left',
        textPosX: 0,
        textPosY: 20,
        marginX: 12,
        letterSpacing: 0.5,
        blockGap: 22,
        textAnim: 'blurFocus',
        topKicker: 'PECAHAN SUNYI',
        mainQuote: 'Tidak semua yang terlihat *tenang* sedang baik-baik saja di balik *arsirannya*.',
        subQuote: 'Boleh berhenti berpura-pura.'
      }
    },
    {
      name: 'Heavy Burden Scribble',
      desc: 'Beban Gumpalan Arsir · Noir · 10 Detik',
      config: {
        engine: 'heavyBurden',
        theme: 'noir',
        loopDuration: 10,
        fontFamily: 'sans',
        textAlign: 'left',
        textPosX: 0,
        textPosY: 20,
        marginX: 12,
        letterSpacing: 0,
        blockGap: 22,
        textAnim: 'fadeLine',
        topKicker: 'LANGKAH BERAT',
        mainQuote: 'Bahu yang *merosot* bukan tanda menyerah, hanya tanda kamu terlalu lama memikul *sendiri*.',
        subQuote: 'Turunkan sejenak bebannya.'
      }
    },
    {
      name: 'Dissolving Echo Scribble',
      desc: 'Gema Sketsa Larut · Midnight · 10 Detik',
      config: {
        engine: 'dissolvingEcho',
        theme: 'midnight',
        loopDuration: 10,
        fontFamily: 'serif',
        textAlign: 'left',
        textPosX: 0,
        textPosY: 20,
        marginX: 12,
        letterSpacing: 0.5,
        blockGap: 22,
        textAnim: 'blurFocus',
        topKicker: 'GEMA PIKIRAN',
        mainQuote: 'Ada suara yang berulang di kepala lalu pelan-pelan *larut* menjadi *debu*.',
        subQuote: 'Tarik napas pelan-pelan.'
      }
    },
    {
      name: 'Sketsa Pensil Sunyi',
      desc: 'Broken Pencil · Monochrome Noir · 8 Detik',
      config: {
        engine: 'pencilSketch',
        theme: 'noir',
        loopDuration: 8,
        fontFamily: 'serif',
        textAlign: 'left',
        textPosX: 0,
        textPosY: 24,
        marginX: 12,
        letterSpacing: 0.5,
        blockGap: 24,
        textAnim: 'blurFocus',
        topKicker: 'SKETSA RUANG DALAM',
        mainQuote: 'Di luar terlihat utuh, padahal di dalam ada bagian yang sedang belajar *pulih* diam-diam.',
        subQuote: 'Tidak apa-apa merasa lelah.'
      }
    },
    {
      name: 'Retakan Kintsugi Gold',
      desc: 'Kintsugi Fractures · Obsidian Gold · 8 Detik',
      config: {
        engine: 'fractures',
        theme: 'gold',
        loopDuration: 8,
        fontFamily: 'serif',
        textAlign: 'center',
        textPosX: 0,
        textPosY: 46,
        marginX: 11,
        letterSpacing: 0.5,
        blockGap: 26,
        textAnim: 'spotlight',
        topKicker: 'FRAGMEN',
        mainQuote: 'Yang pernah *patah* bukan berarti gagal, ia hanya sedang menemukan bentuk yang lebih *jujur*.',
        subQuote: 'Cahaya selalu masuk lewat celah.'
      }
    }
  ];

  // 4. GENERATOR HOOK & CAPTION (8 TOPIK SUASANA)
  const CONTENT_TOPICS = [
    {
      id: 'malam-pulih',
      label: 'Malam Tenang & Pulih',
      hooks: [
        'Terlalu banyak hal yang *dipendam*, sampai rumah di dalam kepala terasa *kosong* dan berat.',
        'Bahu yang *merosot* bukan tanda menyerah, hanya tanda kamu terlalu lama memikul *sendiri*.',
        'Di luar terlihat utuh, padahal di dalam ada bagian yang sedang belajar *pulih* diam-diam.'
      ],
      caption: 'Malam selalu jadi ruang paling jujur untuk beristirahat dari bisingnya hari.\n\nSimpan video ini kalau kamu juga sedang butuh jeda sebentar.\n\n#malamtenang #selfreminder #refleksidiri #tenang #storymalam #quotesmalam'
    },
    {
      id: 'hujan-pikiran',
      label: 'Hujan & Pikiran Penuh',
      hooks: [
        'Suara hujan malam ini seolah bilang: taruh dulu semua bebanmu *sebentar*.',
        'Di balik kaca yang berembun, ada banyak doa yang diam-diam *dilepaskan*.',
        'Hujan turun tanpa terburu-buru, begitu juga seharusnya caramu *pulih*.'
      ],
      caption: 'Dengarkan suara hujannya sebentar, biarkan isi kepala ikut mereda.\n\nTag seseorang yang suka suasana hujan malam.\n\n#hujanmalam #suarahujan #overthinking #aestheticvideo #galauestetik #fyp'
    },
    {
      id: 'perjalanan-pulang',
      label: 'Perjalanan Pulang & Proses',
      hooks: [
        'Lampu jalanan malam ini jadi saksi seberapa jauh kamu sudah *bertahan*.',
        'Pulang dalam keadaan lelah itu wajar, artinya kamu sedang *memperjuangkan* sesuatu.',
        'Tidak semua orang tahu prosesmu, cukup pastikan kamu tidak *menyerah*.'
      ],
      caption: 'Untuk kamu yang baru selesai berjuang hari ini—terima kasih sudah bertahan sejauh ini.\n\n#perjalananpulang #proseshidup #pejuangrupiah #motivasi #catatanmalam #reelsindonesia'
    },
    {
      id: 'waktu-sendiri',
      label: 'Menikmati Waktu Sendiri',
      hooks: [
        'Sendiri bukan berarti kesepian, kadang itu bentuk *kebebasan* paling tenang.',
        'Belajar nyaman dengan diri sendiri adalah fase *pendewasaan* yang paling sunyi.',
        'Tidak perlu selalu hadir di semua tempat, jaga *energimu* untuk hal yang tepat.'
      ],
      caption: 'Ada damai yang hanya bisa ditemukan saat kita duduk tenang bersama diri sendiri.\n\n#solitude #metime #pendewasaandiri #minimalistmood #aesthetic #quotesindonesia'
    },
    {
      id: 'kopi-sunyi',
      label: 'Kopi Malam & Ruang Sunyi',
      hooks: [
        'Secangkir kopi hangat dan ruang yang *sunyi* sering kali lebih mengerti daripada banyak kata.',
        'Jangan terburu-buru menghabiskan malam, nikmati setiap tegukan dan *prosesnya*.',
        'Di jam-jam sepi seperti ini, ide paling jernih biasanya *muncul*.'
      ],
      caption: 'Menikmati malam tanpa tergesa-gesa. Bagaimana harimu hari ini?\n\n#kopimalam #ruangsunyi #nightvibes #lofiindonesia #broll #cinematicmood'
    },
    {
      id: 'melepaskan',
      label: 'Melepaskan & Berdamai',
      hooks: [
        'Yang pernah *patah* bukan berarti gagal, ia hanya sedang menemukan bentuk yang lebih *jujur*.',
        'Tidak semua pertanyaan butuh jawaban; beberapa hanya butuh *keikhlasan*.',
        'Melepaskan bukan tanda kalah, tapi tanda kamu siap *melangkah*.'
      ],
      caption: 'Pelan-pelan belajar ikhlas atas apa yang tidak bisa kita ubah.\n\n#ikhlas #berdamai #healing #katakatabijak #malamhari #fypindonesia'
    },
    {
      id: 'fokus-diam',
      label: 'Fokus Tanpa Banyak Suara',
      hooks: [
        'Bekerja dalam *diam*, biarkan hasil yang nanti berbicara dengan tenang.',
        'Kurangi mengeluh, perbanyak fokus pada hal-hal yang bisa kamu *bangun*.',
        'Konsistensi kecil setiap malam jauh lebih kuat daripada semangat yang *sesaat*.'
      ],
      caption: 'Fokus perbaiki diri dalam diam. Sedikit demi sedikit tetap berarti.\n\n#fokus #mindset #selfimprovement #konsisten #nightgrind #reels'
    },
    {
      id: 'senja-awal',
      label: 'Senja & Awal Baru',
      hooks: [
        'Setiap senja mengingatkan bahwa penutupan yang *tenang* selalu mendahului pagi yang baru.',
        'Hari ini mungkin belum sempurna, tapi besok selalu membuka *kesempatan* baru.',
        'Terima kasih sudah melewati hari ini dengan versi *terbaikmu*.'
      ],
      caption: 'Menutup hari dengan rasa syukur, menyambut esok dengan hati yang lebih lapang.\n\n#senja #sunsetmood #awalbaru #bersyukur #aestheticvideo #quotes'
    }
  ];

  // DEFAULT STATE
  const DEFAULT_STATE = {
    aspectRatio: '9:16',
    loopDuration: 10,
    engine: 'hollowScribble',
    theme: 'noir',
    motionSpeed: 1.0,
    overlayDim: 24,
    enableAudio: false,
    audioVolume: 45,
    topKicker: 'RUANG KEPALA',
    mainQuote: 'Terlalu banyak hal yang *dipendam*, sampai rumah di dalam kepala terasa *kosong* dan berat.',
    subQuote: 'Istirahat sebentar, kamu tidak harus kuat setiap saat.',
    fontFamily: 'serif',
    textAlign: 'left',
    textAnim: 'blurFocus',
    fontSize: 40,
    textPosX: 0,
    textPosY: 20,
    marginX: 12,
    lineHeight: 1.48,
    letterSpacing: 0.5,
    blockGap: 22,
    watermarkText: '@riz.studio',
    showText: true,
    showDivider: true,
    showGlassCard: false,
    showGrain: true,
    loopFadeOut: true,
    showSafeZone: false,
    topicId: 'malam-pulih'
  };

  let state = loadState();

  // DOM REFERENCES
  const canvas = document.getElementById('studioCanvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  const canvasFrame = document.getElementById('canvasFrame');
  const previewMeta = document.getElementById('previewMeta');
  const safeZoneOverlay = document.getElementById('safeZoneOverlay');
  const snapGuideX = document.getElementById('snapGuideX');
  const recordStatus = document.getElementById('recordStatus');
  const recordProgress = document.getElementById('recordProgress');
  const recordLabel = document.getElementById('recordLabel');

  // DETERMINISTIC RANDOM GENERATOR
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildScribbleLooper(seed, rx, ry, cx, cy, pointsCount, chaos) {
    const rand = mulberry32(seed);
    const pts = [];
    let angle = rand() * Math.PI * 2;
    for (let i = 0; i < pointsCount; i++) {
      const t = i / pointsCount;
      angle += (0.55 + rand() * 0.95) * (rand() > 0.35 ? 1 : -0.6);
      const radScale = 0.25 + 0.75 * rand();
      const wobbleX = (rand() - 0.5) * chaos;
      const wobbleY = (rand() - 0.5) * chaos;
      const x = cx + Math.cos(angle) * rx * radScale + wobbleX;
      const y = cy + Math.sin(angle) * ry * radScale + wobbleY + Math.sin(t * Math.PI * 3) * 0.015;
      pts.push([x, y]);
    }
    return pts;
  }

  function buildCrossHatchLines(seed, xMin, yMin, xMax, yMax, count, angleRad) {
    const rand = mulberry32(seed);
    const lines = [];
    const cosA = Math.cos(angleRad);
    const sinA = Math.sin(angleRad);
    for (let i = 0; i < count; i++) {
      const cx = xMin + rand() * (xMax - xMin);
      const cy = yMin + rand() * (yMax - yMin);
      const halfLen = 0.018 + rand() * 0.042;
      lines.push([
        [cx - cosA * halfLen, cy - sinA * halfLen],
        [cx + cosA * halfLen, cy + sinA * halfLen]
      ]);
    }
    return lines;
  }

  // DATA GEOMETRI 1: HOLLOW HOUSE SCRIBBLE
  const HOLLOW_SCRIBBLE = (() => {
    const auraLoops = [
      buildScribbleLooper(101, 0.27, 0.21, 0.0, -0.17, 36, 0.045),
      buildScribbleLooper(202, 0.22, 0.17, 0.02, -0.15, 30, 0.04)
    ];

    const bodyLoops = [
      buildScribbleLooper(301, 0.18, 0.14, -0.02, 0.20, 46, 0.032),
      buildScribbleLooper(302, 0.15, 0.15, -0.02, 0.22, 42, 0.028),
      buildScribbleLooper(303, 0.055, 0.075, -0.015, 0.055, 32, 0.018),
      buildScribbleLooper(304, 0.045, 0.12, -0.155, 0.23, 28, 0.02),
      buildScribbleLooper(305, 0.045, 0.12, 0.125, 0.23, 28, 0.02)
    ];

    const bodyHatches = [
      ...buildCrossHatchLines(310, -0.16, 0.10, 0.12, 0.34, 48, 0.55),
      ...buildCrossHatchLines(311, -0.15, 0.11, 0.11, 0.33, 42, -0.65)
    ];

    const headLoops = [
      buildScribbleLooper(401, 0.115, 0.125, -0.02, -0.10, 44, 0.024),
      buildScribbleLooper(402, 0.085, 0.095, -0.03, -0.11, 36, 0.02)
    ];

    const houseStructure = [
      [[-0.17, -0.19], [-0.075, -0.265], [0.005, -0.205], [-0.17, -0.19]],
      [[-0.165, -0.185], [-0.072, -0.26], [0.008, -0.202], [-0.165, -0.185]],
      [[0.02, -0.215], [0.115, -0.285], [0.215, -0.195], [0.02, -0.215]],
      [[0.024, -0.21], [0.118, -0.28], [0.21, -0.192], [0.024, -0.21]],
      [[0.045, -0.205], [0.035, -0.045], [0.145, -0.025], [0.195, -0.195]],
      [[0.015, -0.21], [0.005, -0.08], [0.022, 0.02], [-0.005, 0.10]],
      [[0.065, -0.035], [0.068, 0.14]],
      [[0.082, -0.03], [0.080, 0.175]],
      [[0.042, -0.04], [0.045, 0.11]]
    ];

    const headHatches = [
      ...buildCrossHatchLines(410, -0.14, -0.24, 0.18, -0.19, 36, 0.45),
      ...buildCrossHatchLines(411, -0.11, -0.18, 0.15, -0.04, 45, -0.5),
      ...buildCrossHatchLines(412, -0.06, -0.16, 0.02, -0.06, 28, 0.85)
    ];

    return {
      auraLoops,
      bodyLoops,
      bodyHatches,
      headLoops,
      houseStructure,
      headHatches
    };
  })();

  // DATA GEOMETRI 2: SHATTERED FACADE SCRIBBLE
  const SHATTERED_FACADE = (() => {
    const faceLoops = [
      buildScribbleLooper(501, 0.15, 0.18, 0.0, -0.11, 50, 0.03),
      buildScribbleLooper(502, 0.17, 0.13, -0.01, 0.19, 44, 0.032)
    ];
    const cracks = [
      [[-0.08, -0.24], [-0.02, -0.14], [0.04, -0.08], [0.01, 0.03]],
      [[-0.02, -0.14], [-0.11, -0.09], [-0.15, -0.02]],
      [[0.04, -0.08], [0.13, -0.12], [0.17, -0.04]],
      [[0.01, 0.03], [-0.06, 0.12], [0.03, 0.24]]
    ];
    const shards = Array.from({ length: 12 }, (_, i) => {
      const rand = mulberry32(550 + i);
      return {
        x: (rand() - 0.5) * 0.34,
        y: -0.22 + rand() * 0.34,
        vx: (rand() - 0.5) * 0.16,
        vy: 0.12 + rand() * 0.24,
        rot: (rand() - 0.5) * 1.4,
        size: 0.032 + rand() * 0.038,
        phase: rand() * Math.PI * 2
      };
    });
    return { faceLoops, cracks, shards };
  })();

  // DATA GEOMETRI 3: HEAVY BURDEN SCRIBBLE
  const HEAVY_BURDEN = (() => {
    const burdenLoops = [
      buildScribbleLooper(601, 0.22, 0.15, -0.02, -0.16, 54, 0.05),
      buildScribbleLooper(602, 0.18, 0.12, -0.03, -0.17, 46, 0.042),
      buildScribbleLooper(603, 0.14, 0.10, -0.01, -0.15, 36, 0.038)
    ];
    const burdenHatches = buildCrossHatchLines(610, -0.19, -0.27, 0.16, -0.06, 55, 0.7);
    const hunchedBody = [
      [[-0.14, 0.25], [-0.09, 0.04], [0.04, -0.04], [0.15, 0.06], [0.13, 0.25]],
      [[-0.09, 0.04], [0.02, 0.13], [0.15, 0.06]],
      [[-0.02, -0.04], [-0.04, -0.11], [0.05, -0.10]]
    ];
    return { burdenLoops, burdenHatches, hunchedBody };
  })();

  // DATA GEOMETRI 4: DISSOLVING ECHO SCRIBBLE
  const DISSOLVING_ECHO = (() => {
    const headBase = buildScribbleLooper(701, 0.13, 0.15, 0.0, -0.10, 50, 0.026);
    const torsoBase = buildScribbleLooper(702, 0.17, 0.15, -0.01, 0.19, 46, 0.03);
    const echoHatches = buildCrossHatchLines(710, -0.15, -0.22, 0.15, 0.28, 52, -0.45);
    return { headBase, torsoBase, echoHatches };
  })();

  function sampleCubicBezier(p0, p1, p2, p3, steps) {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const mt = 1 - t;
      const x =
        mt * mt * mt * p0[0] +
        3 * mt * mt * t * p1[0] +
        3 * mt * t * t * p2[0] +
        t * t * t * p3[0];
      const y =
        mt * mt * mt * p0[1] +
        3 * mt * mt * t * p1[1] +
        3 * mt * t * t * p2[1] +
        t * t * t * p3[1];
      pts.push([x, y]);
    }
    return pts;
  }

  const SKETCH_STROKES = [
    {
      kind: 'guide',
      pts: Array.from({ length: 40 }, (_, i) => {
        const a = (i / 39) * Math.PI * 2 - Math.PI * 0.7;
        return [0.04 + Math.cos(a) * 0.072, -0.22 + Math.sin(a) * 0.078];
      })
    },
    {
      kind: 'primary',
      pts: sampleCubicBezier([0.02, -0.30], [-0.14, -0.24], [-0.24, -0.02], [-0.15, 0.24], 55)
    },
    {
      kind: 'primary',
      pts: sampleCubicBezier([-0.15, 0.24], [-0.01, 0.27], [0.15, -0.01], [0.22, 0.24], 50)
    },
    {
      kind: 'primary',
      pts: sampleCubicBezier([0.09, -0.20], [0.02, -0.10], [0.03, 0.04], [0.16, 0.09], 45)
    },
    {
      kind: 'gesture',
      pts: sampleCubicBezier([0.005, -0.29], [-0.16, -0.22], [-0.255, 0.00], [-0.165, 0.23], 50)
    },
    {
      kind: 'fracture',
      pts: [
        [0.01, -0.04],
        [0.05, -0.06],
        [0.08, -0.03],
        [0.14, -0.07],
        [0.19, -0.05],
        [0.26, -0.10]
      ]
    },
    {
      kind: 'fracture',
      pts: [
        [-0.08, -0.05],
        [-0.14, -0.09],
        [-0.18, -0.07],
        [-0.25, -0.13],
        [-0.31, -0.11]
      ]
    }
  ];

  // PARTICLE & GEOMETRY POOLS
  const pencilDustSeeds = Array.from({ length: 30 }, (_, i) => ({
    x: (((i * 47) % 100) / 100 - 0.5) * 0.72,
    y: (((i * 83) % 100) / 100 - 0.5) * 0.72,
    size: 1.4 + (i % 3) * 1.0,
    driftX: 0.04 + (i % 5) * 0.018,
    driftY: -0.05 - (i % 4) * 0.02,
    phase: (i * 1.13) % (Math.PI * 2),
    isAccent: i % 4 === 0
  }));

  const fractureShards = Array.from({ length: 14 }, (_, i) => {
    const a1 = (i / 14) * Math.PI * 2;
    const a2 = ((i + 0.85) / 14) * Math.PI * 2;
    const rInner = 0.03 + (i % 4) * 0.025;
    const rOuter = 0.24 + (i % 5) * 0.085;
    return {
      a1,
      a2,
      rInner,
      rOuter,
      pushDir: (a1 + a2) * 0.5,
      pushDist: 14 + (i % 5) * 9,
      phase: (i * 0.85) % (Math.PI * 2),
      highlight: i % 3 === 0
    };
  });

  const rippleSeeds = Array.from({ length: 6 }, (_, i) => ({
    x: 0.22 + ((i * 37) % 56) / 100,
    y: 0.42 + ((i * 53) % 44) / 100,
    offset: i / 6,
    maxR: 150 + (i % 4) * 55
  }));

  const bokehSeeds = Array.from({ length: 18 }, (_, i) => ({
    x: ((i * 73) % 100) / 100,
    y: ((i * 41) % 100) / 100,
    r: 35 + ((i * 29) % 110),
    speedX: ((i % 2 === 0 ? 1 : -1) * (0.2 + (i % 5) * 0.08)),
    speedY: -0.35 - (i % 6) * 0.1,
    phase: (i * 1.37) % (Math.PI * 2),
    alpha: 0.12 + (i % 5) * 0.05
  }));

  const rainStreakSeeds = Array.from({ length: 26 }, (_, i) => ({
    x: ((i * 53) % 100) / 100,
    y: ((i * 89) % 100) / 100,
    len: 45 + (i % 5) * 28,
    speed: 1.4 + (i % 4) * 0.45,
    alpha: 0.06 + (i % 3) * 0.03
  }));

  const starSeeds = Array.from({ length: 75 }, (_, i) => ({
    x: ((i * 97 + 13) % 1000) / 1000,
    y: ((i * 61 + 29) % 1000) / 1000,
    size: 1.1 + (i % 3) * 0.9,
    twinkleFreq: 1 + (i % 4),
    phase: (i * 0.91) % (Math.PI * 2)
  }));

  const emberSeeds = Array.from({ length: 36 }, (_, i) => ({
    x: ((i * 67 + 11) % 1000) / 1000,
    y: ((i * 43 + 19) % 1000) / 1000,
    size: 2.2 + (i % 5) * 1.4,
    swayAmp: 18 + (i % 4) * 12,
    freq: 1 + (i % 3),
    riseCycles: 1 + (i % 2),
    phase: (i * 1.17) % (Math.PI * 2),
    alpha: 0.25 + (i % 5) * 0.11
  }));

  // CACHED FILM GRAIN PATTERN
  const grainCanvas = document.createElement('canvas');
  grainCanvas.width = 256;
  grainCanvas.height = 256;
  const grainCtx = grainCanvas.getContext('2d');
  (function buildGrainPattern() {
    const img = grainCtx.createImageData(256, 256);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.floor(Math.random() * 255);
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = 14;
    }
    grainCtx.putImageData(img, 0, 0);
  })();
  const grainPattern = ctx.createPattern(grainCanvas, 'repeat');

  // WEB AUDIO ENGINE
  let audioCtx = null;
  let masterGain = null;
  let analyser = null;
  let freqData = null;
  let mediaDest = null;
  let audioInitialized = false;

  function initWebAudio() {
    if (audioInitialized) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = state.enableAudio ? (state.audioVolume / 100) * 0.45 : 0;

    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 128;
    freqData = new Uint8Array(analyser.frequencyBinCount);

    mediaDest = audioCtx.createMediaStreamDestination();

    const bufferSize = audioCtx.sampleRate * 3;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = output[i];
      output[i] *= 2.8;
    }

    const whiteNoise = audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 950;

    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const droneGain = audioCtx.createGain();
    osc1.type = 'sine';
    osc2.type = 'sine';
    osc1.frequency.value = 110;
    osc2.frequency.value = 164.81;
    droneGain.gain.value = 0.045;

    whiteNoise.connect(filter);
    filter.connect(masterGain);

    osc1.connect(droneGain);
    osc2.connect(droneGain);
    droneGain.connect(masterGain);

    masterGain.connect(analyser);
    analyser.connect(audioCtx.destination);
    masterGain.connect(mediaDest);

    whiteNoise.start(0);
    osc1.start(0);
    osc2.start(0);
    audioInitialized = true;
  }

  function syncAudioGain() {
    if (!audioInitialized || !masterGain || !audioCtx) return;
    if (audioCtx.state === 'suspended' && state.enableAudio) {
      audioCtx.resume();
    }
    const target = state.enableAudio ? (state.audioVolume / 100) * 0.45 : 0;
    masterGain.gain.setTargetAtTime(target, audioCtx.currentTime, 0.08);
  }

  function getAudioEnergy() {
    if (!audioInitialized || !analyser || !state.enableAudio) return 0;
    analyser.getByteFrequencyData(freqData);
    let sum = 0;
    for (let i = 0; i < 24; i++) sum += freqData[i];
    return sum / (24 * 255);
  }

  // NORMALISASI DURASI & PERSISTENCE
  function normalizeDuration(val) {
    const num = Number(val);
    const allowed = DURATION_OPTIONS.map((o) => o.value);
    if (allowed.includes(num)) return num;
    return 10;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const parsed = { ...DEFAULT_STATE, ...JSON.parse(raw) };
      parsed.loopDuration = normalizeDuration(parsed.loopDuration);
      return parsed;
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function initDurationDropdown() {
    const select = document.getElementById('loopDuration');
    if (!select) return;
    select.innerHTML = DURATION_OPTIONS.map(
      (opt) =>
        `<option value="${opt.value}" ${Number(state.loopDuration) === opt.value ? 'selected' : ''}>${opt.label}</option>`
    ).join('');
  }

  // UI INITIALIZATION
  function renderEngineCards() {
    const grid = document.getElementById('engineGrid');
    grid.innerHTML = ENGINES.map(
      (eng) => `
      <button type="button" class="engine-card ${state.engine === eng.id ? 'active' : ''}" data-engine="${eng.id}">
        <strong>${eng.name}</strong>
        <span>${eng.desc}</span>
      </button>
    `
    ).join('');

    grid.querySelectorAll('.engine-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.engine = btn.dataset.engine;
        saveState();
        renderEngineCards();
        updateMetaBadge();
        replayAnimation();
      });
    });
  }

  function renderThemeChips() {
    const grid = document.getElementById('themeGrid');
    grid.innerHTML = THEMES.map(
      (th) => `
      <button type="button" class="theme-chip ${state.theme === th.id ? 'active' : ''}" data-theme="${th.id}">
        <span class="theme-swatch" style="background: linear-gradient(135deg, ${th.bgBottom}, ${th.accent});"></span>
        <span>${th.name}</span>
      </button>
    `
    ).join('');

    grid.querySelectorAll('.theme-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.theme = btn.dataset.theme;
        saveState();
        renderThemeChips();
        updateMetaBadge();
      });
    });
  }

  function renderPresets() {
    const grid = document.getElementById('presetGrid');
    grid.innerHTML = PRESETS.map(
      (p, idx) => `
      <button type="button" class="preset-card" data-preset="${idx}">
        <strong>${p.name}</strong>
        <small>${p.desc}</small>
      </button>
    `
    ).join('');

    grid.querySelectorAll('.preset-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = PRESETS[Number(btn.dataset.preset)];
        if (!preset) return;
        state = { ...state, ...preset.config };
        state.loopDuration = normalizeDuration(state.loopDuration);
        saveState();
        syncInputsFromState();
        renderEngineCards();
        renderThemeChips();
        updateCanvasDimensions(false);
        updateMetaBadge();
        replayAnimation();
      });
    });
  }

  function initTopicGenerator() {
    const select = document.getElementById('topicSelect');
    select.innerHTML = CONTENT_TOPICS.map(
      (t) => `<option value="${t.id}" ${t.id === state.topicId ? 'selected' : ''}>${t.label}</option>`
    ).join('');

    const generatePackage = () => {
      const topic = CONTENT_TOPICS.find((t) => t.id === select.value) || CONTENT_TOPICS[0];
      state.topicId = topic.id;
      saveState();
      const hook = topic.hooks[Math.floor(Math.random() * topic.hooks.length)];
      document.getElementById('generatedHook').textContent = hook;
      document.getElementById('generatedCaption').value = topic.caption;
    };

    select.addEventListener('change', generatePackage);
    document.getElementById('btnNewCaption').addEventListener('click', generatePackage);

    document.getElementById('btnApplyHook').addEventListener('click', () => {
      const hookText = document.getElementById('generatedHook').textContent.trim();
      if (!hookText) return;
      state.mainQuote = hookText;
      document.getElementById('mainQuote').value = hookText;
      saveState();
      replayAnimation();
    });

    document.getElementById('btnCopyCaption').addEventListener('click', async () => {
      const captionEl = document.getElementById('generatedCaption');
      try {
        await navigator.clipboard.writeText(captionEl.value);
        const btn = document.getElementById('btnCopyCaption');
        const old = btn.textContent;
        btn.textContent = 'Tersalin!';
        setTimeout(() => (btn.textContent = old), 1500);
      } catch {
        captionEl.select();
        document.execCommand('copy');
      }
    });

    generatePackage();
  }

  // SMART SCALING: 720P RINGAN UNTUK PRATINJAU, 1080P FULL HD SAAT EKSPOR
  function updateCanvasDimensions(isExportMode = false) {
    canvasFrame.classList.remove('ratio-9-16', 'ratio-4-5', 'ratio-1-1');
    const baseW = isExportMode ? 1080 : 720;

    if (state.aspectRatio === '4:5') {
      canvas.width = baseW;
      canvas.height = Math.round(baseW * 1.25);
      canvasFrame.classList.add('ratio-4-5');
    } else if (state.aspectRatio === '1:1') {
      canvas.width = baseW;
      canvas.height = baseW;
      canvasFrame.classList.add('ratio-1-1');
    } else {
      canvas.width = baseW;
      canvas.height = Math.round((baseW * 16) / 9);
      canvasFrame.classList.add('ratio-9-16');
    }
  }

  function updateMetaBadge() {
    const eng = ENGINES.find((e) => e.id === state.engine)?.name || '';
    const th = THEMES.find((t) => t.id === state.theme)?.name || '';
    previewMeta.textContent = `${state.aspectRatio} · ${state.loopDuration}s · ${eng} · ${th}`;
  }

  function syncAlignButtons() {
    document.querySelectorAll('.align-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.align === state.textAlign);
    });
  }

  function syncInputsFromState() {
    document.getElementById('aspectRatio').value = state.aspectRatio;
    document.getElementById('loopDuration').value = String(normalizeDuration(state.loopDuration));
    document.getElementById('motionSpeed').value = state.motionSpeed;
    document.getElementById('motionSpeedVal').textContent = `${Number(state.motionSpeed).toFixed(1)}x`;
    document.getElementById('overlayDim').value = state.overlayDim;
    document.getElementById('overlayDimVal').textContent = `${state.overlayDim}%`;
    document.getElementById('enableAudio').checked = state.enableAudio;
    document.getElementById('audioVolume').value = state.audioVolume;
    document.getElementById('audioVolumeVal').textContent = `${state.audioVolume}%`;

    document.getElementById('topKicker').value = state.topKicker;
    document.getElementById('mainQuote').value = state.mainQuote;
    document.getElementById('subQuote').value = state.subQuote;
    document.getElementById('fontFamily').value = state.fontFamily;
    document.getElementById('textAnim').value = state.textAnim;
    syncAlignButtons();

    document.getElementById('textPosX').value = state.textPosX;
    document.getElementById('textPosXVal').textContent = `${state.textPosX > 0 ? '+' : ''}${state.textPosX}%`;
    document.getElementById('textPosY').value = state.textPosY;
    document.getElementById('textPosYVal').textContent = `${state.textPosY}%`;
    document.getElementById('marginX').value = state.marginX;
    document.getElementById('marginXVal').textContent = `${state.marginX}%`;

    document.getElementById('fontSize').value = state.fontSize;
    document.getElementById('fontSizeVal').textContent = `${state.fontSize}px`;
    document.getElementById('lineHeight').value = state.lineHeight;
    document.getElementById('lineHeightVal').textContent = `${Number(state.lineHeight).toFixed(2)}x`;
    document.getElementById('letterSpacing').value = state.letterSpacing;
    document.getElementById('letterSpacingVal').textContent = `${state.letterSpacing}px`;
    document.getElementById('blockGap').value = state.blockGap;
    document.getElementById('blockGapVal').textContent = `${state.blockGap}px`;

    document.getElementById('watermarkText').value = state.watermarkText;
    document.getElementById('showText').checked = state.showText;
    document.getElementById('showDivider').checked = state.showDivider;
    document.getElementById('showGlassCard').checked = state.showGlassCard;
    document.getElementById('showGrain').checked = state.showGrain;
    document.getElementById('loopFadeOut').checked = state.loopFadeOut;
    document.getElementById('showSafeZone').checked = state.showSafeZone;
    safeZoneOverlay.classList.toggle('hidden', !state.showSafeZone);
  }

  function bindEvents() {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.tab).classList.add('active');
      });
    });

    document.querySelectorAll('.align-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.textAlign = btn.dataset.align;
        syncAlignButtons();
        saveState();
      });
    });

    document.getElementById('btnCenterPos').addEventListener('click', () => {
      state.textPosX = 0;
      state.textPosY = 46;
      syncInputsFromState();
      saveState();
    });

    document.getElementById('aspectRatio').addEventListener('change', (e) => {
      state.aspectRatio = e.target.value;
      saveState();
      updateCanvasDimensions(false);
      updateMetaBadge();
    });

    document.getElementById('loopDuration').addEventListener('change', (e) => {
      state.loopDuration = normalizeDuration(e.target.value);
      saveState();
      updateMetaBadge();
      replayAnimation();
    });

    const bindRange = (id, key, suffix, decimals = 0, showPlus = false) => {
      const el = document.getElementById(id);
      const valEl = document.getElementById(`${id}Val`);
      const formatVal = (v) => `${showPlus && v > 0 ? '+' : ''}${v.toFixed(decimals)}${suffix}`;

      el.addEventListener('input', () => {
        const num = Number(el.value);
        state[key] = num;
        valEl.textContent = formatVal(num);
        if (key === 'audioVolume') syncAudioGain();
        saveState();
      });
      el.addEventListener('dblclick', () => {
        const def = Number(el.dataset.default);
        el.value = def;
        state[key] = def;
        valEl.textContent = formatVal(def);
        if (key === 'audioVolume') syncAudioGain();
        saveState();
      });
    };

    bindRange('motionSpeed', 'motionSpeed', 'x', 1);
    bindRange('overlayDim', 'overlayDim', '%', 0);
    bindRange('audioVolume', 'audioVolume', '%', 0);
    bindRange('textPosX', 'textPosX', '%', 0, true);
    bindRange('textPosY', 'textPosY', '%', 0);
    bindRange('marginX', 'marginX', '%', 0);
    bindRange('fontSize', 'fontSize', 'px', 0);
    bindRange('lineHeight', 'lineHeight', 'x', 2);
    bindRange('letterSpacing', 'letterSpacing', 'px', 1);
    bindRange('blockGap', 'blockGap', 'px', 0);

    document.getElementById('enableAudio').addEventListener('change', (e) => {
      state.enableAudio = e.target.checked;
      if (state.enableAudio) initWebAudio();
      syncAudioGain();
      saveState();
    });

    const bindText = (id, key) => {
      document.getElementById(id).addEventListener('input', (e) => {
        state[key] = e.target.value;
        saveState();
      });
    };

    bindText('topKicker', 'topKicker');
    bindText('mainQuote', 'mainQuote');
    bindText('subQuote', 'subQuote');
    bindText('watermarkText', 'watermarkText');

    document.getElementById('fontFamily').addEventListener('change', (e) => {
      state.fontFamily = e.target.value;
      saveState();
    });

    document.getElementById('textAnim').addEventListener('change', (e) => {
      state.textAnim = e.target.value;
      saveState();
      replayAnimation();
    });

    const bindCheck = (id, key, extra) => {
      document.getElementById(id).addEventListener('change', (e) => {
        state[key] = e.target.checked;
        if (extra) extra(e.target.checked);
        saveState();
      });
    };

    bindCheck('showText', 'showText');
    bindCheck('showDivider', 'showDivider');
    bindCheck('showGlassCard', 'showGlassCard');
    bindCheck('showGrain', 'showGrain');
    bindCheck('loopFadeOut', 'loopFadeOut');
    bindCheck('showSafeZone', 'showSafeZone', (checked) => {
      safeZoneOverlay.classList.toggle('hidden', !checked);
    });

    document.getElementById('btnRandomQuote').addEventListener('click', () => {
      const allHooks = CONTENT_TOPICS.flatMap((t) => t.hooks);
      const next = allHooks[Math.floor(Math.random() * allHooks.length)];
      state.mainQuote = next;
      document.getElementById('mainQuote').value = next;
      saveState();
      replayAnimation();
    });

    document.getElementById('btnReplay').addEventListener('click', replayAnimation);

    document.getElementById('btnResetAll').addEventListener('click', () => {
      state = { ...DEFAULT_STATE };
      saveState();
      syncInputsFromState();
      renderEngineCards();
      renderThemeChips();
      updateCanvasDimensions(false);
      updateMetaBadge();
      replayAnimation();
    });

    document.getElementById('btnExportPng').addEventListener('click', exportCoverPng);
    document.getElementById('btnRecordVideo').addEventListener('click', recordAndDownloadVideo);

    let isDraggingText = false;
    let dragStartClientX = 0;
    let dragStartClientY = 0;
    let startPosX = 0;
    let startPosY = 0;

    canvas.addEventListener('pointerdown', (e) => {
      if (!state.showText || isRecording) return;
      isDraggingText = true;
      dragStartClientX = e.clientX;
      dragStartClientY = e.clientY;
      startPosX = Number(state.textPosX);
      startPosY = Number(state.textPosY);
      canvas.classList.add('dragging');
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!isDraggingText) return;
      const rect = canvas.getBoundingClientRect();
      const deltaXPct = ((e.clientX - dragStartClientX) / rect.width) * 100;
      const deltaYPct = ((e.clientY - dragStartClientY) / rect.height) * 100;

      let nextX = Math.round(Math.min(25, Math.max(-25, startPosX + deltaXPct)));
      const nextY = Math.round(Math.min(78, Math.max(15, startPosY + deltaYPct)));

      if (Math.abs(nextX) <= 1) {
        nextX = 0;
        snapGuideX.classList.remove('hidden');
      } else {
        snapGuideX.classList.add('hidden');
      }

      state.textPosX = nextX;
      state.textPosY = nextY;
      syncInputsFromState();
    });

    const endDrag = (e) => {
      if (!isDraggingText) return;
      isDraggingText = false;
      canvas.classList.remove('dragging');
      snapGuideX.classList.add('hidden');
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
      saveState();
    };

    canvas.addEventListener('pointerup', endDrag);
    canvas.addEventListener('pointercancel', endDrag);
  }

  // =========================================================================
  // MESIN RENDER CANVAS
  // =========================================================================
  let loopStartTime = performance.now();
  let isRecording = false;
  let recordedChunks = [];

  function replayAnimation() {
    loopStartTime = performance.now();
  }

  function getActiveTheme() {
    return THEMES.find((t) => t.id === state.theme) || THEMES[0];
  }

  function drawBaseGradient(w, h, theme, phase) {
    const grad = ctx.createLinearGradient(0, 0, w * 0.25 * Math.sin(phase), h);
    grad.addColorStop(0, theme.bgTop);
    grad.addColorStop(0.52, theme.bgMid);
    grad.addColorStop(1, theme.bgBottom);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  function drawPencilTip(tipX, tipY, theme, alpha, scaleRatio) {
    if (tipX === null || tipY === null) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    const pencilLen = 115 * scaleRatio;
    const topX = tipX + Math.cos(-Math.PI * 0.32) * pencilLen;
    const topY = tipY + Math.sin(-Math.PI * 0.32) * pencilLen;

    const pGrad = ctx.createLinearGradient(tipX, tipY, topX, topY);
    pGrad.addColorStop(0, '#ffffff');
    pGrad.addColorStop(0.22, theme.accent);
    pGrad.addColorStop(1, 'transparent');

    ctx.strokeStyle = pGrad;
    ctx.lineWidth = 2.6 * scaleRatio;
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(topX, topY);
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(tipX, tipY, 3.2 * scaleRatio, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ENGINE 1: HOLLOW HOUSE SCRIBBLE
  function renderHollowScribble(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);

    const cx = w * 0.5;
    const cy = h * 0.61;
    const scale = Math.min(w, h) * 0.84;
    const lwScale = w / 1080;

    const heavySigh = Math.sin(phase);
    const slumpY = heavySigh * 0.014 * scale;
    const headNodY = (0.5 - 0.5 * Math.cos(phase)) * 0.024 * scale;
    const headTilt = Math.sin(phase) * 0.032;

    const aura = ctx.createRadialGradient(cx, cy - scale * 0.06, 20, cx, cy, scale * 0.55);
    aura.addColorStop(0, theme.secondaryGlow);
    aura.addColorStop(1, 'transparent');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);

    const revealP = Math.min(1, normT / 0.58);
    const loopFade = normT > 0.88 ? Math.max(0.22, 1 - (normT - 0.88) / 0.12) : 1;

    let activeTipX = null;
    let activeTipY = null;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    HOLLOW_SCRIBBLE.auraLoops.forEach((pts, idx) => {
      const p = Math.min(1, Math.max(0, (revealP - idx * 0.08) / 0.5));
      if (p <= 0) return;
      const count = Math.max(2, Math.floor(pts.length * p));
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.24)';
      ctx.lineWidth = 1.6 * lwScale;
      ctx.globalAlpha = loopFade * 0.75;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const jx = Math.sin(phase * 2 + i + idx) * 1.6 * lwScale;
        const jy = Math.cos(phase * 2 + i * 1.3) * 1.6 * lwScale;
        const px = cx + pts[i][0] * scale + jx;
        const py = cy + pts[i][1] * scale + headNodY * 0.4 + jy;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    });

    HOLLOW_SCRIBBLE.bodyLoops.forEach((pts, idx) => {
      const start = 0.05 + idx * 0.05;
      const p = Math.min(1, Math.max(0, (revealP - start) / 0.45));
      if (p <= 0) return;
      const count = Math.max(2, Math.floor(pts.length * p));
      ctx.strokeStyle = idx < 2 ? 'rgba(248, 250, 252, 0.52)' : 'rgba(226, 232, 240, 0.36)';
      ctx.lineWidth = (idx < 2 ? 2.1 : 1.7) * lwScale;
      ctx.globalAlpha = loopFade;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const jx = Math.sin(phase * 3 + i * 0.9 + idx) * 1.4 * lwScale;
        const jy = Math.cos(phase * 2 + i * 1.1) * 1.4 * lwScale;
        const px = cx + pts[i][0] * scale + jx;
        const py = cy + pts[i][1] * scale + slumpY + jy;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    });

    const bodyHatchCount = Math.floor(
      HOLLOW_SCRIBBLE.bodyHatches.length * Math.min(1, Math.max(0, (revealP - 0.15) / 0.5))
    );
    ctx.strokeStyle = 'rgba(241, 245, 249, 0.34)';
    ctx.lineWidth = 1.6 * lwScale;
    ctx.globalAlpha = loopFade;
    ctx.beginPath();
    for (let i = 0; i < bodyHatchCount; i++) {
      const [a, b] = HOLLOW_SCRIBBLE.bodyHatches[i];
      ctx.moveTo(cx + a[0] * scale, cy + a[1] * scale + slumpY);
      ctx.lineTo(cx + b[0] * scale, cy + b[1] * scale + slumpY);
    }
    ctx.stroke();

    ctx.save();
    ctx.translate(cx, cy - 0.05 * scale + headNodY);
    ctx.rotate(headTilt);

    HOLLOW_SCRIBBLE.headLoops.forEach((pts, idx) => {
      const start = 0.22 + idx * 0.08;
      const p = Math.min(1, Math.max(0, (revealP - start) / 0.45));
      if (p <= 0) return;
      const count = Math.max(2, Math.floor(pts.length * p));
      ctx.strokeStyle = 'rgba(248, 250, 252, 0.64)';
      ctx.lineWidth = 2.2 * lwScale;
      ctx.globalAlpha = loopFade;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const jx = Math.sin(phase * 3 + i * 1.4) * 1.3 * lwScale;
        const jy = Math.cos(phase * 3 + i * 1.2) * 1.3 * lwScale;
        const px = pts[i][0] * scale + jx;
        const py = (pts[i][1] + 0.05) * scale + jy;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    });

    const headHatchCount = Math.floor(
      HOLLOW_SCRIBBLE.headHatches.length * Math.min(1, Math.max(0, (revealP - 0.28) / 0.55))
    );
    ctx.strokeStyle = 'rgba(248, 250, 252, 0.48)';
    ctx.lineWidth = 1.9 * lwScale;
    ctx.globalAlpha = loopFade;
    ctx.beginPath();
    for (let i = 0; i < headHatchCount; i++) {
      const [a, b] = HOLLOW_SCRIBBLE.headHatches[i];
      ctx.moveTo(a[0] * scale, (a[1] + 0.05) * scale);
      ctx.lineTo(b[0] * scale, (b[1] + 0.05) * scale);
    }
    ctx.stroke();

    HOLLOW_SCRIBBLE.houseStructure.forEach((seg, sIdx) => {
      const start = 0.35 + (sIdx / HOLLOW_SCRIBBLE.houseStructure.length) * 0.45;
      const p = Math.min(1, Math.max(0, (revealP - start) / 0.25));
      if (p <= 0) return;

      const isDripOrCrack = sIdx >= 5;
      ctx.strokeStyle = isDripOrCrack ? theme.accent : '#f8fafc';
      ctx.lineWidth = (isDripOrCrack ? 2.6 : 2.9) * lwScale;
      ctx.globalAlpha = loopFade * (isDripOrCrack ? 0.82 : 0.9);

      const totalSegs = seg.length - 1;
      const exactPos = p * totalSegs;
      const segIndex = Math.min(totalSegs - 1, Math.floor(exactPos));
      const localT = exactPos - segIndex;

      ctx.beginPath();
      for (let k = 0; k <= segIndex; k++) {
        const px = seg[k][0] * scale;
        const py = (seg[k][1] + 0.05) * scale;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }

      const pA = seg[segIndex];
      const pB = seg[segIndex + 1];
      const curX = (pA[0] + (pB[0] - pA[0]) * localT) * scale;
      const curY = (pA[1] + (pB[1] - pA[1]) * localT + 0.05) * scale;
      ctx.lineTo(curX, curY);
      ctx.stroke();

      if (p < 1) {
        const cosR = Math.cos(headTilt);
        const sinR = Math.sin(headTilt);
        activeTipX = cx + (curX * cosR - curY * sinR);
        activeTipY = cy - 0.05 * scale + headNodY + (curX * sinR + curY * cosR);
      }
    });

    ctx.restore();

    if (revealP < 0.99) {
      drawPencilTip(activeTipX, activeTipY, theme, 0.88 * loopFade, lwScale);
    }

    for (const d of pencilDustSeeds) {
      const floatT = (normT + d.phase / (Math.PI * 2)) % 1;
      const px = cx + (d.x + d.driftX * floatT) * scale;
      const py = cy + (d.y + d.driftY * floatT) * scale;
      ctx.globalAlpha = Math.sin(floatT * Math.PI) * 0.42 * loopFade;
      ctx.fillStyle = d.isAccent ? theme.accent : '#cbd5e1';
      ctx.beginPath();
      ctx.arc(px, py, d.size * lwScale, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // ENGINE 2: SHATTERED FACADE SCRIBBLE
  function renderShatteredFacade(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);

    const cx = w * 0.5;
    const cy = h * 0.61;
    const scale = Math.min(w, h) * 0.84;
    const lwScale = w / 1080;
    const nod = (0.5 - 0.5 * Math.cos(phase)) * 0.02 * scale;
    const revealP = Math.min(1, normT / 0.55);

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    SHATTERED_FACADE.faceLoops.forEach((pts, idx) => {
      const count = Math.max(2, Math.floor(pts.length * Math.min(1, revealP * 1.3)));
      ctx.strokeStyle = 'rgba(248, 250, 252, 0.52)';
      ctx.lineWidth = 2.0 * lwScale;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const px = cx + pts[i][0] * scale + Math.sin(phase * 2 + i + idx) * 1.4 * lwScale;
        const py = cy + pts[i][1] * scale + nod + Math.cos(phase * 2 + i) * 1.4 * lwScale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    });

    SHATTERED_FACADE.cracks.forEach((seg, sIdx) => {
      const p = Math.min(1, Math.max(0, (revealP - 0.25 - sIdx * 0.08) / 0.35));
      if (p <= 0) return;
      ctx.strokeStyle = theme.accent;
      ctx.lineWidth = 2.5 * lwScale;
      ctx.beginPath();
      for (let i = 0; i < seg.length; i++) {
        const px = cx + seg[i][0] * scale;
        const py = cy + seg[i][1] * scale + nod;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    });

    for (const sh of SHATTERED_FACADE.shards) {
      const t = (normT + sh.phase / (Math.PI * 2)) % 1;
      const sx = cx + (sh.x + sh.vx * t) * scale;
      const sy = cy + (sh.y + sh.vy * t) * scale;
      const alpha = Math.sin(t * Math.PI) * 0.65;

      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(sh.rot * t);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 1.8 * lwScale;
      const r = sh.size * scale;
      ctx.beginPath();
      ctx.moveTo(-r * 0.5, -r * 0.4);
      ctx.lineTo(r * 0.55, -r * 0.15);
      ctx.lineTo(r * 0.1, r * 0.55);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  // ENGINE 3: HEAVY BURDEN SCRIBBLE
  function renderHeavyBurden(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);

    const cx = w * 0.5;
    const cy = h * 0.63;
    const scale = Math.min(w, h) * 0.84;
    const lwScale = w / 1080;
    const pressDown = (0.5 - 0.5 * Math.cos(phase)) * 0.022 * scale;
    const revealP = Math.min(1, normT / 0.58);

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    HEAVY_BURDEN.hunchedBody.forEach((seg, idx) => {
      const count = Math.max(2, Math.floor(seg.length * Math.min(1, revealP * 1.4)));
      ctx.strokeStyle = 'rgba(248, 250, 252, 0.62)';
      ctx.lineWidth = 2.8 * lwScale;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const px = cx + seg[i][0] * scale;
        const py = cy + seg[i][1] * scale + pressDown + (idx === 0 ? 0 : pressDown * 0.3);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    });

    HEAVY_BURDEN.burdenLoops.forEach((pts, idx) => {
      const p = Math.min(1, Math.max(0, (revealP - 0.15 - idx * 0.08) / 0.45));
      if (p <= 0) return;
      const count = Math.max(2, Math.floor(pts.length * p));
      ctx.strokeStyle = idx === 0 ? theme.accent : 'rgba(241, 245, 249, 0.48)';
      ctx.lineWidth = (idx === 0 ? 2.1 : 1.7) * lwScale;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const jx = Math.sin(phase * 2.5 + i + idx) * 1.8 * lwScale;
        const jy = Math.cos(phase * 2.5 + i * 1.2) * 1.8 * lwScale;
        const px = cx + pts[i][0] * scale + jx;
        const py = cy + pts[i][1] * scale + pressDown + jy;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    });

    const hatchCount = Math.floor(
      HEAVY_BURDEN.burdenHatches.length * Math.min(1, Math.max(0, (revealP - 0.3) / 0.5))
    );
    ctx.strokeStyle = 'rgba(248, 250, 252, 0.36)';
    ctx.lineWidth = 1.6 * lwScale;
    ctx.beginPath();
    for (let i = 0; i < hatchCount; i++) {
      const [a, b] = HEAVY_BURDEN.burdenHatches[i];
      ctx.moveTo(cx + a[0] * scale, cy + a[1] * scale + pressDown);
      ctx.lineTo(cx + b[0] * scale, cy + b[1] * scale + pressDown);
    }
    ctx.stroke();

    ctx.restore();
  }

  // ENGINE 4: DISSOLVING ECHO SCRIBBLE
  function renderDissolvingEcho(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);

    const cx = w * 0.5;
    const cy = h * 0.61;
    const scale = Math.min(w, h) * 0.84;
    const lwScale = w / 1080;
    const headDrop = (0.5 - 0.5 * Math.cos(phase)) * 0.025 * scale;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const echoes = [0, 1, 2];
    for (const eIdx of echoes) {
      const spreadX = eIdx * 0.022 * Math.sin(phase) * scale;
      const spreadY = -eIdx * 0.014 * scale;
      const alpha = (0.68 - eIdx * 0.2) * (0.85 + 0.15 * Math.sin(phase + eIdx));

      ctx.globalAlpha = Math.max(0.08, alpha);
      ctx.strokeStyle = eIdx === 0 ? '#f8fafc' : theme.accent;
      ctx.lineWidth = (eIdx === 0 ? 2.3 : 1.5) * lwScale;

      ctx.beginPath();
      DISSOLVING_ECHO.headBase.forEach((pt, i) => {
        const px = cx + pt[0] * scale + spreadX + Math.sin(phase * 2 + i) * 1.2 * lwScale;
        const py = cy + pt[1] * scale + headDrop + spreadY;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
    }

    ctx.globalAlpha = 0.52;
    ctx.strokeStyle = '#f1f5f9';
    ctx.lineWidth = 2.0 * lwScale;
    ctx.beginPath();
    DISSOLVING_ECHO.torsoBase.forEach((pt, i) => {
      const px = cx + pt[0] * scale;
      const py = cy + pt[1] * scale + Math.sin(phase) * 0.01 * scale;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();

    ctx.strokeStyle = 'rgba(226, 232, 240, 0.28)';
    ctx.lineWidth = 1.5 * lwScale;
    ctx.beginPath();
    for (const [a, b] of DISSOLVING_ECHO.echoHatches) {
      ctx.moveTo(cx + a[0] * scale, cy + a[1] * scale + headDrop * 0.5);
      ctx.lineTo(cx + b[0] * scale, cy + b[1] * scale + headDrop * 0.5);
    }
    ctx.stroke();

    for (const d of pencilDustSeeds) {
      const floatT = (normT + d.phase / (Math.PI * 2)) % 1;
      const px = cx + (d.x + d.driftX * floatT * 1.4) * scale;
      const py = cy + (d.y + d.driftY * floatT * 1.4) * scale;
      ctx.globalAlpha = Math.sin(floatT * Math.PI) * 0.45;
      ctx.fillStyle = d.isAccent ? theme.accent : '#e2e8f0';
      ctx.beginPath();
      ctx.arc(px, py, d.size * lwScale, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // ENGINE 5: BROKEN PENCIL SILHOUETTE
  function renderPencilSketch(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);

    const cx = w * 0.5;
    const cy = h * 0.62;
    const scale = Math.min(w, h) * 0.72;
    const lwScale = w / 1080;

    const aura = ctx.createRadialGradient(cx, cy - scale * 0.05, 10, cx, cy, scale * 0.58);
    aura.addColorStop(0, theme.secondaryGlow);
    aura.addColorStop(1, 'transparent');
    ctx.fillStyle = aura;
    ctx.fillRect(0, 0, w, h);

    const drawPhase = Math.min(1, normT / 0.72);
    const endFade = normT > 0.86 ? Math.max(0.15, 1 - (normT - 0.86) / 0.14) : 1;

    let tipX = null;
    let tipY = null;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    SKETCH_STROKES.forEach((stroke, sIdx) => {
      const totalStrokes = SKETCH_STROKES.length;
      const strokeStart = (sIdx / totalStrokes) * 0.82;
      const strokeSpan = 0.26;
      const localP = Math.min(1, Math.max(0, (drawPhase - strokeStart) / strokeSpan));

      if (localP <= 0) return;

      const count = Math.max(2, Math.floor(stroke.pts.length * localP));

      if (stroke.kind === 'guide') {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
        ctx.lineWidth = 1.6 * lwScale;
      } else if (stroke.kind === 'gesture') {
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.26)';
        ctx.lineWidth = 2.0 * lwScale;
      } else if (stroke.kind === 'fracture') {
        ctx.strokeStyle = theme.accent;
        ctx.lineWidth = 2.5 * lwScale;
      } else {
        ctx.strokeStyle = 'rgba(248, 250, 252, 0.72)';
        ctx.lineWidth = 3.6 * lwScale;
      }

      ctx.globalAlpha = endFade * (stroke.kind === 'fracture' ? 0.65 : 0.9);
      ctx.beginPath();

      for (let i = 0; i < count; i++) {
        const [nx, ny] = stroke.pts[i];
        const jitterX = Math.sin(phase * 3 + i * 1.7 + sIdx) * 1.4 * lwScale;
        const jitterY = Math.cos(phase * 2 + i * 1.3 + sIdx) * 1.4 * lwScale;
        const px = cx + nx * scale + jitterX;
        const py = cy + ny * scale + jitterY;

        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);

        if (localP < 1 && i === count - 1) {
          tipX = px;
          tipY = py;
        }
      }
      ctx.stroke();
    });

    if (tipX !== null && tipY !== null && drawPhase < 0.99) {
      drawPencilTip(tipX, tipY, theme, 0.85 * endFade, lwScale);
    }

    for (const d of pencilDustSeeds) {
      const floatT = (normT + (d.phase / (Math.PI * 2))) % 1;
      const px = cx + (d.x + d.driftX * floatT) * scale;
      const py = cy + (d.y + d.driftY * floatT) * scale;
      const alpha = Math.sin(floatT * Math.PI) * 0.45 * endFade;

      ctx.globalAlpha = alpha;
      ctx.fillStyle = d.isAccent ? theme.accent : '#cbd5e1';
      ctx.beginPath();
      ctx.arc(px, py, d.size * lwScale, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // ENGINE 6: KINTSUGI FRACTURES
  function renderFractures(w, h, theme, phase) {
    drawBaseGradient(w, h, theme, phase);

    const cx = w * 0.5;
    const cy = h * 0.54;
    const baseR = Math.max(w, h) * 0.48;
    const lwScale = w / 1080;
    const breath = 0.5 + 0.5 * Math.sin(phase);

    ctx.save();
    for (const s of fractureShards) {
      const shift = s.pushDist * lwScale * (0.35 + 0.65 * breath);
      const ox = Math.cos(s.pushDir) * shift;
      const oy = Math.sin(s.pushDir) * shift;

      const x1 = cx + ox + Math.cos(s.a1) * baseR * s.rInner;
      const y1 = cy + oy + Math.sin(s.a1) * baseR * s.rInner;
      const x2 = cx + ox + Math.cos(s.a1) * baseR * s.rOuter;
      const y2 = cy + oy + Math.sin(s.a1) * baseR * s.rOuter;
      const x3 = cx + ox + Math.cos(s.a2) * baseR * s.rOuter;
      const y3 = cy + oy + Math.sin(s.a2) * baseR * s.rOuter;
      const x4 = cx + ox + Math.cos(s.a2) * baseR * s.rInner;
      const y4 = cy + oy + Math.sin(s.a2) * baseR * s.rInner;

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineTo(x3, y3);
      ctx.lineTo(x4, y4);
      ctx.closePath();

      ctx.fillStyle = s.highlight ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.24)';
      ctx.fill();

      ctx.strokeStyle = s.highlight ? theme.accent : 'rgba(255, 255, 255, 0.14)';
      ctx.globalAlpha = s.highlight ? 0.35 + 0.3 * breath : 0.25;
      ctx.lineWidth = (s.highlight ? 2.4 : 1.5) * lwScale;
      ctx.stroke();
    }
    ctx.restore();
  }

  // ENGINE 7: UNRAVELING INK THREADS
  function renderUnravelingThreads(w, h, theme, phase) {
    drawBaseGradient(w, h, theme, phase);

    const lwScale = w / 1080;
    ctx.save();
    const strands = 12;
    for (let i = 0; i < strands; i++) {
      const ratio = i / strands;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 24) {
        const nx = x / w;
        const fray = Math.pow(nx, 1.65);
        const knot = Math.sin(nx * Math.PI * 5 + phase + i * 0.45) * (24 + fray * 150) * lwScale;
        const drift = Math.cos(nx * Math.PI * 3 - phase + ratio * 4) * (16 + fray * 100) * lwScale;
        const y = h * 0.56 + (ratio - 0.5) * (45 + fray * 440) * lwScale + knot + drift;

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = i % 4 === 0 ? theme.accent : '#e2e8f0';
      ctx.globalAlpha = (i % 4 === 0 ? 0.36 : 0.16) * (1 - ratio * 0.35);
      ctx.lineWidth = (i % 4 === 0 ? 2.6 : 1.7) * lwScale;
      ctx.stroke();
    }
    ctx.restore();
  }

  // ENGINE 8: LONELY RAIN RIPPLES
  function renderRainRipples(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);

    const lwScale = w / 1080;
    ctx.save();
    for (let idx = 0; idx < rippleSeeds.length; idx++) {
      const rp = rippleSeeds[idx];
      const p = (normT + rp.offset) % 1;
      const rx = rp.x * w;
      const ry = rp.y * h;
      const radius = (16 + p * rp.maxR * 1.2) * lwScale;
      const alpha = Math.sin(p * Math.PI) * 0.42;

      for (let ring = 0; ring < 2; ring++) {
        const rScale = 1 - ring * 0.28;
        if (radius * rScale <= 6) continue;
        ctx.beginPath();
        ctx.ellipse(rx, ry, radius * rScale, radius * rScale * 0.48, 0, 0, Math.PI * 2);
        ctx.strokeStyle = idx % 3 === 0 ? theme.accent : '#cbd5e1';
        ctx.globalAlpha = alpha * (1 - ring * 0.4);
        ctx.lineWidth = (2.4 - ring * 0.6) * lwScale;
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  // ENGINE 9: CITY NIGHT BOKEH
  function renderCityBokeh(w, h, theme, phase, tSec) {
    drawBaseGradient(w, h, theme, phase);

    const lwScale = w / 1080;
    const horizon = ctx.createRadialGradient(w * 0.5, h * 0.85, 30, w * 0.5, h * 0.85, h * 0.65);
    horizon.addColorStop(0, theme.glow);
    horizon.addColorStop(1, 'transparent');
    ctx.fillStyle = horizon;
    ctx.fillRect(0, 0, w, h);

    for (const b of bokehSeeds) {
      const driftX = Math.sin(phase + b.phase) * 50 * b.speedX * lwScale;
      const driftY = Math.cos(phase + b.phase) * 70 * Math.abs(b.speedY) * lwScale;
      const cx = b.x * w + driftX;
      const cy = b.y * h + driftY;
      const pulseR = b.r * lwScale * (0.92 + 0.1 * Math.sin(phase * 2 + b.phase));

      const rad = ctx.createRadialGradient(cx, cy, pulseR * 0.1, cx, cy, pulseR);
      rad.addColorStop(0, theme.glow);
      rad.addColorStop(0.65, theme.secondaryGlow);
      rad.addColorStop(1, 'transparent');

      ctx.globalAlpha = b.alpha;
      ctx.fillStyle = rad;
      ctx.beginPath();
      ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.8 * lwScale;
    for (const r of rainStreakSeeds) {
      const progress = ((tSec * r.speed * 0.35 + r.y) % 1);
      const rx = ((r.x * w - progress * 150 * lwScale) + w) % w;
      const ry = progress * (h + 120) - 60;
      ctx.globalAlpha = r.alpha;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 14 * lwScale, ry + r.len * lwScale);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  // ENGINE 10: AURORA LIQUID MESH
  function renderAuroraMesh(w, h, theme, phase) {
    drawBaseGradient(w, h, theme, phase);

    const lwScale = w / 1080;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    for (let i = 0; i < 4; i++) {
      const orbitAngle = phase + (i * Math.PI) / 2;
      const cx = w * (0.5 + 0.28 * Math.cos(orbitAngle));
      const cy = h * (0.45 + 0.24 * Math.sin(orbitAngle));
      const radius = Math.max(w, h) * (0.48 + 0.08 * Math.sin(phase + i));

      const meshGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, radius);
      meshGrad.addColorStop(0, i % 2 === 0 ? theme.glow : theme.secondaryGlow);
      meshGrad.addColorStop(1, 'transparent');

      ctx.fillStyle = meshGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = theme.glow;
    ctx.lineWidth = 2.8 * lwScale;
    for (let line = 0; line < 3; line++) {
      ctx.globalAlpha = 0.22 - line * 0.05;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 32) {
        const nx = x / w;
        const y =
          h * (0.55 + line * 0.07) +
          Math.sin(nx * Math.PI * 2 + phase + line) * 85 * lwScale +
          Math.cos(nx * Math.PI * 3 - phase) * 40 * lwScale;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    ctx.restore();
  }

  // ENGINE 11: NIGHT SKY & SHOOTING STARS
  function renderStarfield(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);

    const lwScale = w / 1080;
    const neb = ctx.createRadialGradient(w * 0.7, h * 0.25, 20, w * 0.7, h * 0.25, w * 0.85);
    neb.addColorStop(0, theme.secondaryGlow);
    neb.addColorStop(1, 'transparent');
    ctx.fillStyle = neb;
    ctx.fillRect(0, 0, w, h);

    for (const s of starSeeds) {
      const twinkle = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(phase * s.twinkleFreq + s.phase));
      ctx.globalAlpha = twinkle * 0.85;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h * 0.85, s.size * lwScale, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    const meteors = [
      { start: 0.15, dur: 0.22, x0: 0.85, y0: 0.14, dx: -0.45, dy: 0.24 },
      { start: 0.62, dur: 0.22, x0: 0.68, y0: 0.09, dx: -0.42, dy: 0.26 }
    ];

    for (const m of meteors) {
      if (normT >= m.start && normT <= m.start + m.dur) {
        const p = (normT - m.start) / m.dur;
        const headX = (m.x0 + m.dx * p) * w;
        const headY = (m.y0 + m.dy * p) * h;
        const tailX = headX - m.dx * w * 0.25;
        const tailY = headY - m.dy * h * 0.25;

        const mGrad = ctx.createLinearGradient(headX, headY, tailX, tailY);
        mGrad.addColorStop(0, '#ffffff');
        mGrad.addColorStop(0.35, theme.accent);
        mGrad.addColorStop(1, 'transparent');

        ctx.globalAlpha = Math.sin(p * Math.PI);
        ctx.strokeStyle = mGrad;
        ctx.lineWidth = 3.5 * lwScale;
        ctx.beginPath();
        ctx.moveTo(headX, headY);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  }

  // ENGINE 12: AUDIO-REACTIVE HORIZON WAVES
  function renderAudioWaves(w, h, theme, phase, audioEnergy) {
    drawBaseGradient(w, h, theme, phase);

    const lwScale = w / 1080;
    const ampBoost = 1 + audioEnergy * 2.6;
    const baseY = h * 0.72;

    for (let layer = 0; layer < 7; layer++) {
      const layerRatio = layer / 7;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 26) {
        const nx = x / w;
        const envelope = Math.sin(nx * Math.PI);
        const wave1 = Math.sin(nx * Math.PI * 3 + phase + layer * 0.65) * 52 * lwScale * ampBoost;
        const wave2 = Math.cos(nx * Math.PI * 5 - phase * 2 + layer) * 24 * lwScale * ampBoost;
        const y = baseY + layer * 28 * lwScale + (wave1 + wave2) * envelope;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = layer % 2 === 0 ? theme.accent : '#ffffff';
      ctx.globalAlpha = 0.34 - layerRatio * 0.24;
      ctx.lineWidth = (2.8 - layerRatio * 0.9) * lwScale;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  // ENGINE 13: FLOATING DUST & WARM EMBERS
  function renderFloatingEmbers(w, h, theme, phase, normT) {
    drawBaseGradient(w, h, theme, phase);

    const lwScale = w / 1080;
    const bottomWarmth = ctx.createLinearGradient(0, h * 0.45, 0, h);
    bottomWarmth.addColorStop(0, 'transparent');
    bottomWarmth.addColorStop(1, theme.glow);
    ctx.fillStyle = bottomWarmth;
    ctx.fillRect(0, 0, w, h);

    for (const e of emberSeeds) {
      const cycleProgress = (e.y + normT * e.riseCycles) % 1;
      const py = (1 - cycleProgress) * h;
      const px = e.x * w + Math.sin(phase * e.freq + e.phase) * e.swayAmp * lwScale;

      const edgeFade = Math.sin(cycleProgress * Math.PI);
      ctx.globalAlpha = e.alpha * edgeFade;

      const r = e.size * 4 * lwScale;
      const glow = ctx.createRadialGradient(px, py, 0, px, py, r);
      glow.addColorStop(0, '#ffffff');
      glow.addColorStop(0.4, theme.accent);
      glow.addColorStop(1, 'transparent');

      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  // =========================================================================
  // TIPOGRAFI KINETIK
  // =========================================================================
  function getFontString(weight, sizePx) {
    if (state.fontFamily === 'serif') {
      return `${weight} ${sizePx}px "Instrument Serif", Georgia, serif`;
    }
    if (state.fontFamily === 'mono') {
      return `${weight} ${Math.round(sizePx * 0.88)}px "JetBrains Mono", monospace`;
    }
    return `${weight} ${sizePx}px "Plus Jakarta Sans", sans-serif`;
  }

  function applyLetterSpacing(px) {
    if ('letterSpacing' in ctx) {
      ctx.letterSpacing = `${px}px`;
    }
  }

  function tokenizeQuote(rawText) {
    const words = rawText.trim().split(/\s+/).filter(Boolean);
    return words.map((word) => {
      const match = word.match(/^([("'“‘]*)\*([^*]+)\*([)"'”’.,!?;:]*)$/);
      if (match) {
        return {
          prefix: match[1],
          core: match[2],
          suffix: match[3],
          isAccent: true
        };
      }
      return {
        prefix: '',
        core: word,
        suffix: '',
        isAccent: false
      };
    });
  }

  function wrapTokenLines(tokens, maxWidth, fontStr) {
    ctx.font = fontStr;
    const spaceW = ctx.measureText(' ').width;
    const lines = [];
    let currentLine = [];
    let currentWidth = 0;

    for (const tok of tokens) {
      const fullStr = tok.prefix + tok.core + tok.suffix;
      const wordW = ctx.measureText(fullStr).width;
      if (currentLine.length > 0 && currentWidth + spaceW + wordW > maxWidth) {
        lines.push(currentLine);
        currentLine = [tok];
        currentWidth = wordW;
      } else {
        if (currentLine.length > 0) currentWidth += spaceW;
        currentLine.push(tok);
        currentWidth += wordW;
      }
    }
    if (currentLine.length > 0) lines.push(currentLine);
    return lines;
  }

  function renderTypography(w, h, theme, tSec, dur) {
    if (!state.showText) return;

    const resScale = w / 1080;
    const padX = w * (Number(state.marginX) / 100);
    const shiftX = w * (Number(state.textPosX) / 100);
    const maxTextWidth = Math.max(240, w - padX * 2);

    const leftEdgeX = padX + shiftX;
    const centerEdgeX = w / 2 + shiftX;
    const rightEdgeX = w - padX + shiftX;
    const anchorX =
      state.textAlign === 'left'
        ? leftEdgeX
        : state.textAlign === 'right'
        ? rightEdgeX
        : centerEdgeX;

    const scaledFontSize = Math.round(Number(state.fontSize) * 1.48 * resScale);
    const mainFont = getFontString(600, scaledFontSize);
    const lineStep = scaledFontSize * Number(state.lineHeight);
    const scaledTracking = Number(state.letterSpacing) * 1.4 * resScale;
    const scaledBlockGap = Number(state.blockGap) * 1.35 * resScale;

    ctx.save();
    applyLetterSpacing(scaledTracking);

    const tokens = tokenizeQuote(state.mainQuote);
    const lines = wrapTokenLines(tokens, maxTextWidth, mainFont);

    const anchorY = h * (Number(state.textPosY) / 100);
    const totalQuoteH = lines.length * lineStep;

    let globalTextAlpha = 1;
    if (state.loopFadeOut && dur >= 4 && tSec > dur - 1.0) {
      globalTextAlpha = Math.max(0, (dur - tSec) / 1.0);
    }

    ctx.globalAlpha = globalTextAlpha;

    if (state.showGlassCard && lines.length > 0) {
      const boxPadX = 60 * resScale;
      const boxPadY = 52 * resScale;
      const topExtra = state.topKicker.trim() ? scaledBlockGap + 44 * resScale : 0;
      const botExtra = state.subQuote.trim() ? scaledBlockGap + 44 * resScale : 0;
      const boxX = leftEdgeX - boxPadX * 0.45;
      const boxY = anchorY - topExtra - boxPadY;
      const boxW = maxTextWidth + boxPadX * 0.9;
      const boxH = totalQuoteH + topExtra + botExtra + boxPadY * 1.55;

      ctx.fillStyle = 'rgba(8, 12, 22, 0.48)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.13)';
      ctx.lineWidth = 2.5 * resScale;
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 34 * resScale);
      ctx.fill();
      ctx.stroke();
    }

    const cursorY = anchorY;
    if (state.topKicker.trim()) {
      ctx.font = getFontString(600, Math.round(24 * resScale));
      ctx.fillStyle = theme.accent;
      ctx.textAlign = state.textAlign;
      ctx.fillText(state.topKicker.trim().toUpperCase(), anchorX, cursorY - scaledBlockGap - 10 * resScale);
    }

    if (state.showDivider) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.lineWidth = 2.5 * resScale;
      ctx.beginPath();
      const divY = cursorY - Math.max(12 * resScale, scaledBlockGap * 0.42);
      const divLen = 115 * resScale;
      if (state.textAlign === 'left') {
        ctx.moveTo(leftEdgeX, divY);
        ctx.lineTo(leftEdgeX + divLen, divY);
      } else if (state.textAlign === 'right') {
        ctx.moveTo(rightEdgeX - divLen, divY);
        ctx.lineTo(rightEdgeX, divY);
      } else {
        ctx.moveTo(centerEdgeX - divLen * 0.5, divY);
        ctx.lineTo(centerEdgeX + divLen * 0.5, divY);
      }
      ctx.stroke();
    }

    ctx.font = mainFont;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    const spaceW = ctx.measureText(' ').width;
    const totalWords = tokens.length;
    let wordCounter = 0;

    lines.forEach((lineTokens, lineIdx) => {
      const lineY = cursorY + lineIdx * lineStep;

      let lineTotalW = 0;
      lineTokens.forEach((tok, idx) => {
        lineTotalW += ctx.measureText(tok.prefix + tok.core + tok.suffix).width;
        if (idx < lineTokens.length - 1) lineTotalW += spaceW;
      });

      let drawX = leftEdgeX;
      if (state.textAlign === 'center') {
        drawX = centerEdgeX - lineTotalW / 2;
      } else if (state.textAlign === 'right') {
        drawX = rightEdgeX - lineTotalW;
      }

      let lineAlpha = 1;
      let lineOffsetY = 0;
      let lineOffsetX = 0;

      if (state.textAnim === 'fadeLine') {
        const delay = lineIdx * 0.35;
        const p = Math.min(1, Math.max(0, (tSec - delay) / 0.65));
        const ease = 1 - Math.pow(1 - p, 3);
        lineAlpha = ease;
        lineOffsetY = (1 - ease) * 20 * resScale;
      } else if (state.textAnim === 'blurFocus') {
        const delay = lineIdx * 0.32;
        const p = Math.min(1, Math.max(0, (tSec - delay) / 0.75));
        const ease = 1 - Math.pow(1 - p, 3);
        lineAlpha = ease;
        lineOffsetX = (1 - ease) * 14 * resScale;
        lineOffsetY = (1 - ease) * 8 * resScale;
      }

      ctx.save();
      applyLetterSpacing(scaledTracking);

      lineTokens.forEach((tok, tokIdx) => {
        const currentWordIndex = wordCounter++;
        const fullWord = tok.prefix + tok.core + tok.suffix;
        const wordW = ctx.measureText(fullWord).width;

        let wordAlpha = 1;
        if (state.textAnim === 'spotlight') {
          const revealSpan = Math.min(dur * 0.62, totalWords * 0.24);
          const wordTime = (currentWordIndex / Math.max(1, totalWords)) * revealSpan;
          wordAlpha = tSec >= wordTime ? 1 : 0.28;
        } else if (state.textAnim === 'typewriter') {
          const revealSpan = Math.min(dur * 0.65, totalWords * 0.22);
          const wordTime = (currentWordIndex / Math.max(1, totalWords)) * revealSpan;
          wordAlpha = tSec >= wordTime ? 1 : 0;
        }

        ctx.globalAlpha = globalTextAlpha * lineAlpha * wordAlpha;

        let cursorX = drawX + lineOffsetX;
        if (tok.prefix) {
          ctx.fillStyle = '#f8fafc';
          ctx.fillText(tok.prefix, cursorX, lineY + lineOffsetY);
          cursorX += ctx.measureText(tok.prefix).width;
        }

        ctx.fillStyle = tok.isAccent ? theme.accent : '#f8fafc';
        ctx.fillText(tok.core, cursorX, lineY + lineOffsetY);
        cursorX += ctx.measureText(tok.core).width;

        if (tok.suffix) {
          ctx.fillStyle = '#f8fafc';
          ctx.fillText(tok.suffix, cursorX, lineY + lineOffsetY);
        }

        drawX += wordW + (tokIdx < lineTokens.length - 1 ? spaceW : 0);
      });

      ctx.restore();
    });

    if (state.subQuote.trim()) {
      const subY = cursorY + totalQuoteH + scaledBlockGap * 0.75;
      const subDelay = 0.55;
      const subAlpha =
        state.textAnim === 'static'
          ? 0.8
          : 0.8 * Math.min(1, Math.max(0, (tSec - subDelay) / 0.7));

      ctx.globalAlpha = globalTextAlpha * subAlpha;
      ctx.font = getFontString(400, Math.round(scaledFontSize * 0.56));
      ctx.fillStyle = '#cbd5e1';
      ctx.textAlign = state.textAlign;
      ctx.fillText(state.subQuote.trim(), anchorX, subY);
    }

    ctx.restore();

    if (state.watermarkText.trim()) {
      ctx.save();
      ctx.globalAlpha = 0.48;
      ctx.font = getFontString(500, Math.round(23 * resScale));
      ctx.fillStyle = '#e2e8f0';
      ctx.textAlign = 'center';
      ctx.fillText(state.watermarkText.trim(), w / 2, h - 125 * resScale);
      ctx.restore();
    }
  }

  // =========================================================================
  // CORE SCENE RENDERER (DETERMINISTIK BERDASARKAN DETIK)
  // =========================================================================
  function drawSceneAtTime(elapsedReal, dur) {
    const w = canvas.width;
    const h = canvas.height;
    const rawElapsed = elapsedReal * Number(state.motionSpeed || 1);
    const tSec = elapsedReal % dur;
    const normT = (rawElapsed % dur) / dur;
    const phase = normT * Math.PI * 2;

    const theme = getActiveTheme();
    const audioEnergy = getAudioEnergy();

    switch (state.engine) {
      case 'hollowScribble':
        renderHollowScribble(w, h, theme, phase, normT);
        break;
      case 'shatteredFacade':
        renderShatteredFacade(w, h, theme, phase, normT);
        break;
      case 'heavyBurden':
        renderHeavyBurden(w, h, theme, phase, normT);
        break;
      case 'dissolvingEcho':
        renderDissolvingEcho(w, h, theme, phase, normT);
        break;
      case 'pencilSketch':
        renderPencilSketch(w, h, theme, phase, normT);
        break;
      case 'fractures':
        renderFractures(w, h, theme, phase);
        break;
      case 'threads':
        renderUnravelingThreads(w, h, theme, phase);
        break;
      case 'ripples':
        renderRainRipples(w, h, theme, phase, normT);
        break;
      case 'aurora':
        renderAuroraMesh(w, h, theme, phase);
        break;
      case 'starfield':
        renderStarfield(w, h, theme, phase, normT);
        break;
      case 'waves':
        renderAudioWaves(w, h, theme, phase, audioEnergy);
        break;
      case 'embers':
        renderFloatingEmbers(w, h, theme, phase, normT);
        break;
      case 'bokeh':
      default:
        renderCityBokeh(w, h, theme, phase, rawElapsed);
        break;
    }

    const dimAlpha = (Number(state.overlayDim) / 100) * 0.85;
    if (dimAlpha > 0) {
      const vig = ctx.createRadialGradient(w / 2, h / 2, w * 0.18, w / 2, h / 2, h * 0.78);
      vig.addColorStop(0, `rgba(4, 6, 12, ${dimAlpha * 0.65})`);
      vig.addColorStop(1, `rgba(2, 4, 9, ${Math.min(0.92, dimAlpha * 1.25)})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
    }

    if (state.showGrain && grainPattern) {
      ctx.save();
      ctx.globalAlpha = 0.28;
      ctx.translate(Math.floor(Math.random() * 128), Math.floor(Math.random() * 128));
      ctx.fillStyle = grainPattern;
      ctx.fillRect(-128, -128, w + 256, h + 256);
      ctx.restore();
    }

    renderTypography(w, h, theme, tSec, dur);
  }

  // MAIN FRAME RENDERER (PRATINJAU)
  function renderFrame(now) {
    if (!isRecording) {
      const dur = normalizeDuration(state.loopDuration);
      const elapsedReal = (now - loopStartTime) / 1000;
      drawSceneAtTime(elapsedReal, dur);
    }
    requestAnimationFrame(renderFrame);
  }

  // MUAT MP4-MUXER OTOMATIS TANPA PERLU EDIT INDEX.HTML
  let muxerLoadPromise = null;
  function ensureMp4MuxerLoaded() {
    if (window.Mp4Muxer) return Promise.resolve(window.Mp4Muxer);
    if (muxerLoadPromise) return muxerLoadPromise;

    muxerLoadPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/mp4-muxer@5.1.3/build/mp4-muxer.min.js';
      script.async = true;
      script.onload = () => (window.Mp4Muxer ? resolve(window.Mp4Muxer) : reject(new Error('Mp4Muxer kosong')));
      script.onerror = () => reject(new Error('Gagal memuat mp4-muxer'));
      document.head.appendChild(script);
    });
    return muxerLoadPromise;
  }

  // RENDER AUDIO AMBIENT OFFLINE AGAR DURASI AUDIO IDENTIK DENGAN VIDEO
  async function renderOfflineAmbientAudio(durSec) {
    const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OfflineCtx || !state.enableAudio) return null;

    const sampleRate = 44100;
    const totalSamples = Math.ceil(durSec * sampleRate);
    const offlineCtx = new OfflineCtx(2, totalSamples, sampleRate);

    const outGain = offlineCtx.createGain();
    outGain.gain.value = (state.audioVolume / 100) * 0.45;
    outGain.connect(offlineCtx.destination);

    const noiseLen = sampleRate * 3;
    const noiseBuffer = offlineCtx.createBuffer(1, noiseLen, sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < noiseLen; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.03 * white) / 1.03;
      lastOut = output[i];
      output[i] *= 2.8;
    }

    const whiteNoise = offlineCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = offlineCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 950;

    const osc1 = offlineCtx.createOscillator();
    const osc2 = offlineCtx.createOscillator();
    const droneGain = offlineCtx.createGain();
    osc1.type = 'sine';
    osc2.type = 'sine';
    osc1.frequency.value = 110;
    osc2.frequency.value = 164.81;
    droneGain.gain.value = 0.045;

    whiteNoise.connect(filter);
    filter.connect(outGain);
    osc1.connect(droneGain);
    osc2.connect(droneGain);
    droneGain.connect(outGain);

    whiteNoise.start(0);
    osc1.start(0);
    osc2.start(0);

    return await offlineCtx.startRendering();
  }

  // PILIH CODEC H.264 YANG DIDUKUNG (UTAMAKAN SOFTWARE ENCODER AGAR TIDAK DROP FRAME)
  async function getSupportedH264Config(width, height, fps) {
    const candidates = [
      'avc1.42002a', // H.264 Baseline Level 4.2
      'avc1.4d002a', // H.264 Main Level 4.2
      'avc1.64002a'  // H.264 High Level 4.2
    ];
    for (const codec of candidates) {
      for (const accel of ['prefer-software', 'no-preference']) {
        const cfg = {
          codec,
          width,
          height,
          bitrate: 7_000_000,
          framerate: fps,
          hardwareAcceleration: accel
        };
        try {
          const res = await VideoEncoder.isConfigSupported(cfg);
          if (res.supported) return cfg;
        } catch {
          // lanjut kandidat berikutnya
        }
      }
    }
    return null;
  }

  // EKSPOR COVER PNG 1080P
  function exportCoverPng() {
    updateCanvasDimensions(true);
    const dur = normalizeDuration(state.loopDuration);
    drawSceneAtTime(Math.min(dur * 0.65, dur - 1.2), dur);
    const link = document.createElement('a');
    link.download = `riz-studio-${state.engine}-1080p-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    updateCanvasDimensions(false);
  }

  // EKSPOR VIDEO MP4 PRESISI (TERKUNCI TEPAT 15.00 DETIK / 450 FRAME)
  async function recordAndDownloadVideo() {
    if (isRecording) return;

    const dur = normalizeDuration(state.loopDuration);
    const btnRecord = document.getElementById('btnRecordVideo');
    btnRecord.disabled = true;
    isRecording = true;
    recordStatus.classList.remove('hidden');
    recordProgress.style.width = '0%';
    recordLabel.textContent = `Menyiapkan encoder MP4 (${dur} detik)...`;

    updateCanvasDimensions(true);
    const width = canvas.width % 2 === 0 ? canvas.width : canvas.width - 1;
    const height = canvas.height % 2 === 0 ? canvas.height : canvas.height - 1;

    try {
      if (typeof VideoEncoder === 'undefined') {
        throw new Error('WebCodecs VideoEncoder tidak tersedia');
      }

      const MuxerLib = await ensureMp4MuxerLoaded();
      const FPS = 30;
      const totalFrames = dur * FPS; // 15 detik = tepat 450 frame
      const frameDurationUs = Math.floor(1_000_000 / FPS); // 33333 mikrodetik
      const videoConfig = await getSupportedH264Config(width, height, FPS);

      if (!videoConfig) {
        throw new Error('Tidak ada profil H.264 yang didukung perangkat');
      }

      const audioBuffer = await renderOfflineAmbientAudio(dur);
      const hasAudio = Boolean(audioBuffer && typeof AudioEncoder !== 'undefined');

      const muxer = new MuxerLib.Muxer({
        target: new MuxerLib.ArrayBufferTarget(),
        video: {
          codec: 'avc',
          width,
          height
        },
        audio: hasAudio
          ? {
              codec: 'aac',
              numberOfChannels: audioBuffer.numberOfChannels,
              sampleRate: audioBuffer.sampleRate
            }
          : undefined,
        fastStart: 'in-memory',
        firstTimestampBehavior: 'offset'
      });

      const videoEncoder = new VideoEncoder({
        output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
        error: (e) => console.error('VideoEncoder error:', e)
      });
      videoEncoder.configure(videoConfig);

      if (hasAudio) {
        const audioEncoder = new AudioEncoder({
          output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
          error: (e) => console.error('AudioEncoder error:', e)
        });

        audioEncoder.configure({
          codec: 'mp4a.40.2',
          numberOfChannels: audioBuffer.numberOfChannels,
          sampleRate: audioBuffer.sampleRate,
          bitrate: 128_000
        });

        const sr = audioBuffer.sampleRate;
        const chCount = audioBuffer.numberOfChannels;
        const totalSamples = audioBuffer.length;

        for (let offset = 0; offset < totalSamples; offset += sr) {
          const count = Math.min(sr, totalSamples - offset);
          const planar = new Float32Array(count * chCount);
          for (let ch = 0; ch < chCount; ch++) {
            planar.set(audioBuffer.getChannelData(ch).subarray(offset, offset + count), ch * count);
          }
          const audioData = new AudioData({
            format: 'f32-planar',
            sampleRate: sr,
            numberOfFrames: count,
            numberOfChannels: chCount,
            timestamp: Math.round((offset / sr) * 1_000_000),
            data: planar
          });
          audioEncoder.encode(audioData);
          audioData.close();
        }
        await audioEncoder.flush();
      }

      // Render satu per satu dan pastikan setiap batch selesai dikodekan
      for (let frameIdx = 0; frameIdx < totalFrames; frameIdx++) {
        const exactSec = frameIdx / FPS;
        const timestampUs = frameIdx * frameDurationUs;

        drawSceneAtTime(exactSec, dur);

        // Pastikan GPU selesai merender kanvas sebelum ditangkap VideoFrame
        const bitmap = await createImageBitmap(canvas);
        const frame = new VideoFrame(bitmap, {
          timestamp: timestampUs,
          duration: frameDurationUs
        });

        videoEncoder.encode(frame, { keyFrame: frameIdx % FPS === 0 }); // Keyframe setiap 1 detik
        frame.close();
        bitmap.close();

        // Kuras antrean setiap 5 frame agar encoder tidak pernah drop frame
        if (videoEncoder.encodeQueueSize >= 5) {
          await videoEncoder.flush();
        }

        if (frameIdx % 5 === 0 || frameIdx === totalFrames - 1) {
          const pct = Math.min(100, Math.round(((frameIdx + 1) / totalFrames) * 100));
          recordProgress.style.width = `${pct}%`;
          recordLabel.textContent = `Merender MP4 (${frameIdx + 1}/${totalFrames} frame · ${dur}s)... ${pct}%`;
          await new Promise((r) => setTimeout(r, 0));
        }
      }

      await videoEncoder.flush();
      videoEncoder.close();
      muxer.finalize();

      const blob = new Blob([muxer.target.buffer], { type: 'video/mp4' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `riz-studio-${state.engine}-1080p-${dur}s.mp4`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);

      isRecording = false;
      btnRecord.disabled = false;
      recordStatus.classList.add('hidden');
      updateCanvasDimensions(false);
      replayAnimation();
    } catch (err) {
      console.warn('Encoder MP4 langsung gagal, menggunakan fallback:', err);
      fallbackMediaRecorderExport(dur, btnRecord);
    }
  }

  function fallbackMediaRecorderExport(dur, btnRecord) {
    if (typeof MediaRecorder === 'undefined') {
      alert('Browser Anda belum mendukung ekspor video.');
      isRecording = false;
      btnRecord.disabled = false;
      recordStatus.classList.add('hidden');
      updateCanvasDimensions(false);
      return;
    }

    if (state.enableAudio) {
      initWebAudio();
      syncAudioGain();
    }

    const FPS = 30;
    const totalFrames = dur * FPS;
    const videoStream = canvas.captureStream(0);
    const videoTrack = videoStream.getVideoTracks()[0];
    const combinedTracks = [videoTrack];

    if (state.enableAudio && mediaDest) {
      combinedTracks.push(...mediaDest.stream.getAudioTracks());
    }

    const finalStream = new MediaStream(combinedTracks);
    const mime =
      ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find((m) =>
        MediaRecorder.isTypeSupported(m)
      ) || '';

    recordedChunks = [];
    const recorder = new MediaRecorder(finalStream, {
      mimeType: mime,
      videoBitsPerSecond: 8_000_000
    });

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) recordedChunks.push(e.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(recordedChunks, { type: mime || 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `riz-studio-${state.engine}-1080p-${dur}s.webm`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);

      isRecording = false;
      btnRecord.disabled = false;
      recordStatus.classList.add('hidden');
      updateCanvasDimensions(false);
      replayAnimation();
    };

    recorder.start(500);

    let frameIdx = 0;
    const stepTimer = setInterval(() => {
      if (frameIdx >= totalFrames) {
        clearInterval(stepTimer);
        if (recorder.state === 'recording') recorder.stop();
        return;
      }
      const exactSec = frameIdx / FPS;
      drawSceneAtTime(exactSec, dur);
      if (videoTrack && typeof videoTrack.requestFrame === 'function') {
        videoTrack.requestFrame();
      }
      const pct = Math.min(100, Math.round(((frameIdx + 1) / totalFrames) * 100));
      recordProgress.style.width = `${pct}%`;
      recordLabel.textContent = `Merekam Video (${exactSec.toFixed(1)}s / ${dur}s)... ${pct}%`;
      frameIdx++;
    }, 1000 / FPS);
  }

  // BOOTSTRAP APP
  initDurationDropdown();
  renderEngineCards();
  renderThemeChips();
  renderPresets();
  initTopicGenerator();
  syncInputsFromState();
  updateCanvasDimensions(false);
  updateMetaBadge();
  bindEvents();
  requestAnimationFrame(renderFrame);
})();
