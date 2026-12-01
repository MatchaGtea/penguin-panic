/* Penguin Panic v2.0 (16-Bit Chaos Edition) — 60fps Gun-Mayhem Arena Shooter (320x240 Native Pixel Grid) */
(function () {
  'use strict';

  var W = 320;
  var H = 240;
  var WORLD_W = 660;
  var WORLD_H = 350;
  var ARENA_CX = 330;
  var ARENA_CY = 188;
  var SEA_Y = 294;
  var BLAST_LEFT = -160;
  var BLAST_RIGHT = 820;
  var BLAST_BOTTOM = 314;

  var FIXED_DT = 1 / 60;
  var GRAVITY = 490;
  var MAX_FALL = 265;
  var SPEED_MODES = {
    RELAXED: 0.82,
    NORMAL: 0.92,
    FAST: 1.00
  };

  // =========================================================================
  // 1. CRISP 5x7 BITMAP PIXEL FONT (ZERO Canvas text API!)
  // =========================================================================
  var FONT_5X7 = {
    ' ': ['0000', '0000', '0000', '0000', '0000', '0000', '0000'],
    'A': ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
    'B': ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
    'C': ['01110', '10001', '10000', '10000', '10000', '10001', '01110'],
    'D': ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
    'E': ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
    'F': ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
    'G': ['01110', '10001', '10000', '10111', '10001', '10001', '01110'],
    'H': ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
    'I': ['01110', '00100', '00100', '00100', '00100', '00100', '01110'],
    'J': ['00111', '00010', '00010', '00010', '10010', '10010', '01100'],
    'K': ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
    'L': ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
    'M': ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
    'N': ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
    'O': ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
    'P': ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
    'Q': ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
    'R': ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
    'S': ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
    'T': ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
    'U': ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
    'V': ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
    'W': ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
    'X': ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
    'Y': ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
    'Z': ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
    '0': ['01110', '10011', '10101', '10101', '11001', '10001', '01110'],
    '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
    '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
    '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
    '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
    '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
    '6': ['01110', '10000', '11110', '10001', '10001', '10001', '01110'],
    '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
    '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
    '9': ['01110', '10001', '10001', '01111', '00001', '00010', '01100'],
    '!': ['00100', '00100', '00100', '00100', '00100', '00000', '00100'],
    '?': ['01110', '10001', '00001', '00110', '00100', '00000', '00100'],
    '.': ['000', '000', '000', '000', '000', '010', '010'],
    ',': ['000', '000', '000', '000', '000', '010', '100'],
    ':': ['000', '010', '010', '000', '010', '010', '000'],
    '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'],
    '+': ['00000', '00100', '00100', '11111', '00100', '00100', '00000'],
    '/': ['00001', '00010', '00010', '00100', '01000', '01000', '10000'],
    '\\': ['10000', '01000', '01000', '00100', '00010', '00010', '00001'],
    '[': ['01110', '01000', '01000', '01000', '01000', '01000', '01110'],
    ']': ['01110', '00010', '00010', '00010', '00010', '00010', '01110'],
    '(': ['0010', '0100', '1000', '1000', '1000', '0100', '0010'],
    ')': ['0100', '0010', '0001', '0001', '0001', '0010', '0100'],
    '<': ['00010', '00100', '01000', '10000', '01000', '00100', '00010'],
    '>': ['01000', '00100', '00010', '00001', '00010', '00100', '01000'],
    '%': ['11001', '11010', '00010', '00100', '01000', '01011', '10011'],
    '=': ['00000', '00000', '11111', '00000', '11111', '00000', '00000'],
    '&': ['01100', '10010', '10100', '01000', '10101', '10010', '01101'],
    '\'': ['010', '010', '000', '000', '000', '000', '000'],
    '·': ['000', '000', '000', '010', '000', '000', '000'],
    '×': ['00000', '10001', '01010', '00100', '01010', '10001', '00000'],
    '∞': ['0000000', '0110110', '1001001', '1001001', '1001001', '0110110', '0000000'],
    '▼': ['00000', '11111', '11111', '01110', '01110', '00100', '00000'],
    '▲': ['00000', '00100', '01110', '01110', '11111', '11111', '00000'],
    '■': ['00000', '11111', '11111', '11111', '11111', '11111', '00000'],
    '✓': ['00000', '00001', '00011', '10110', '11100', '01000', '00000'],
    '◀': ['00010', '00110', '01110', '11110', '01110', '00110', '00010'],
    '▶': ['01000', '01100', '01110', '01111', '01110', '01100', '01000'],
    '◄': ['00010', '00110', '01110', '11110', '01110', '00110', '00010'],
    '►': ['01000', '01100', '01110', '01111', '01110', '01100', '01000'],
    '↓': ['00100', '00100', '00100', '00100', '10101', '01110', '00100'],
    '↑': ['00100', '01110', '10101', '00100', '00100', '00100', '00100'],
    '→': ['00000', '00100', '00010', '11111', '00010', '00100', '00000'],
    '←': ['00000', '00100', '01000', '11111', '01000', '00100', '00000']
  };

  function measureText(text, scale, spacing) {
    var s = scale || 1;
    var sp = spacing !== undefined ? spacing : 1;
    var str = String(text).toUpperCase();
    var w = 0;
    for (var i = 0; i < str.length; i++) {
      var g = FONT_5X7[str[i]] || FONT_5X7[' '];
      w += g[0].length * s;
      if (i < str.length - 1) w += sp * s;
    }
    return w;
  }

  function drawText(ctx, text, x, y, opts) {
    opts = opts || {};
    var s = opts.scale || 1;
    var sp = opts.spacing !== undefined ? spacingFallback(opts.spacing) : 1;
    var color = opts.color || '#f0f6fd';
    var str = String(text).toUpperCase();
    var totalW = measureText(str, s, sp);
    var startX = x;
    if (opts.align === 'center') startX = x - totalW / 2;
    else if (opts.align === 'right') startX = x - totalW;
    startX = Math.round(startX);
    var startY = Math.round(y);

    function paintGlyphs(ox, oy, fill) {
      ctx.fillStyle = fill;
      var cx = startX + ox;
      for (var i = 0; i < str.length; i++) {
        var g = FONT_5X7[str[i]] || FONT_5X7[' '];
        var gw = g[0].length;
        for (var r = 0; r < g.length; r++) {
          var row = g[r];
          for (var c = 0; c < gw; c++) {
            if (row[c] === '1') {
              ctx.fillRect(cx + c * s, startY + oy + r * s, s, s);
            }
          }
        }
        cx += (gw + sp) * s;
      }
    }

    if (opts.shadow) {
      var sd = opts.shadowDist || Math.max(1, s === 1 ? 1 : 2);
      paintGlyphs(sd, sd, opts.shadow);
    }
    if (opts.outline) {
      var oc = opts.outline;
      var od = opts.outlineDist || 1;
      paintGlyphs(-od, 0, oc);
      paintGlyphs(od, 0, oc);
      paintGlyphs(0, -od, oc);
      paintGlyphs(0, od, oc);
      paintGlyphs(-od, -od, oc);
      paintGlyphs(od, -od, oc);
      paintGlyphs(-od, od, oc);
      paintGlyphs(od, od, oc);
    }
    if (opts.gradientColors) {
      var bands = opts.gradientColors;
      var cx = startX;
      for (var i = 0; i < str.length; i++) {
        var g = FONT_5X7[str[i]] || FONT_5X7[' '];
        var gw = g[0].length;
        for (var r = 0; r < g.length; r++) {
          ctx.fillStyle = bands[Math.min(r, bands.length - 1)];
          var row = g[r];
          for (var c = 0; c < gw; c++) {
            if (row[c] === '1') {
              ctx.fillRect(cx + c * s, startY + r * s, s, s);
            }
          }
        }
        cx += (gw + sp) * s;
      }
    } else {
      paintGlyphs(0, 0, color);
    }
    return totalW;
  }

  function spacingFallback(v) {
    return v !== undefined ? v : 1;
  }

  // Frameless floating 16-bit title over polar sky (ZERO black header bar!)
  function drawFloatingTitle(ctx, text, x, y, opts) {
    opts = opts || {};
    var sc = opts.scale || 2;
    var align = opts.align || 'center';
    var goldMode = !!opts.gold;
    var grad = opts.gradientColors || (goldMode
      ? ['#ffffff', '#fff7cc', '#ffe277', '#ffd655', '#ffbb33', '#ff9922', '#dd6611']
      : ['#ffffff', '#e6fcff', '#99f4ff', '#55eeff', '#38cbee', '#ffd655', '#ffaa22']);
    // Thick crisp dark halo + 2px pixel drop shadow so frameless titles pop over moon & aurora!
    drawText(ctx, text, x + 2, y + 2, {
      scale: sc, align: align, color: '#040812', outline: '#040812', outlineDist: 2
    });
    // Outlined gradient foreground
    return drawText(ctx, text, x, y, {
      scale: sc, align: align, outline: '#070e1d', outlineDist: 1, gradientColors: grad
    });
  }

  // =========================================================================
  // 2. GAME DATA DEFINITIONS (EXACT v2.0 SPEC VALUES)
  // =========================================================================
  var PALETTE = {
    bg: '#09101d',
    panel: '#111b2e',
    panelMid: '#182842',
    panelHi: '#223859',
    outline: '#0b1222',
    line: '#2e4a6e',
    text: '#f0f6fd',
    muted: '#8da6c4',
    cyan: '#55eeff',
    cyanMid: '#22bbdd',
    cyanDark: '#115577',
    coral: '#ff7755',
    coralMid: '#dd4433',
    coralDark: '#662222',
    gold: '#ffd655',
    goldDark: '#aa6611',
    green: '#44dd66',
    greenHi: '#88ff99',
    greenDark: '#186633',
    red: '#ff3a44',
    ice: '#99f4ff'
  };

  var CLASSES = [
    {
      id: 'agile',
      name: 'AGILE',
      perk: 'SNOWBALL + FAST DASH',
      skillShort: '↓+FIRE SNOWBALL',
      speed: 122,
      jumpVel: -198,
      mass: 0.95,
      dashCd: 1.35,
      halfW: 7,
      height: 20,
      handX: 4,
      handY: -10,
      glideMaxFall: MAX_FALL,
      stats: { spd: 5, jmp: 3, wt: 2 }
    },
    {
      id: 'heavy',
      name: 'HEAVY',
      perk: 'BELLY SLAM + TANK',
      skillShort: 'AIR ↓+DASH SLAM',
      speed: 100,
      jumpVel: -188,
      mass: 1.38,
      dashCd: 2.35,
      halfW: 8,
      height: 21,
      handX: 5,
      handY: -10,
      glideMaxFall: MAX_FALL,
      stats: { spd: 2, jmp: 2, wt: 5 }
    },
    {
      id: 'high-jumper',
      name: 'HIGH JUMPER',
      perk: 'GLIDE + GALE FLAP',
      skillShort: 'X2 GALE DEFLECT',
      speed: 110,
      jumpVel: -226,
      mass: 0.98,
      dashCd: 2.15,
      halfW: 7,
      height: 20,
      handX: 4,
      handY: -10,
      glideMaxFall: 90,
      stats: { spd: 3, jmp: 5, wt: 2 }
    }
  ];

  var CLASS_MAP = {};
  for (var ci = 0; ci < CLASSES.length; ci++) CLASS_MAP[CLASSES[ci].id] = CLASSES[ci];

  var ANIM_STATES = {
    idle:        { frames: 4, ms: 170 },
    run:         { frames: 6, ms: 85 },
    jump:        { frames: 2, ms: 140 },
    double_jump: { frames: 4, ms: 80 },
    fall:        { frames: 2, ms: 150 },
    dash:        { frames: 3, ms: 70 },
    fire:        { frames: 2, ms: 90 },
    hurt:        { frames: 3, ms: 95 },
    win:         { frames: 4, ms: 130 },
    slide:       { frames: 3, ms: 75 }
  };

  // Exact v2.0 High-Impact 7-Weapon Arsenal from GUN-MAYHEM-V2-SPEC.md
  var WEAPONS = [
    {
      id: 0, slug: 'pulse', name: 'PULSE',
      muzzle: [17, 5], grip: [6, 8],
      ammo: Infinity, rof: 0.22, count: 1, speed: 310,
      kb: 125, lift: 48, recoil: 24, kbPct: 9, hitstun: 0.15,
      spread: 0, color: '#77ffff', core: '#ffffff', size: [7, 3],
      kbRating: 2, recoilRating: 1, note: 'INF ENERGY BOLT'
    },
    {
      id: 1, slug: 'rapid', name: 'RAPID',
      muzzle: [18, 5], grip: [6, 8],
      ammo: 22, rof: 0.085, count: 1, speed: 340,
      kb: 92, lift: 34, recoil: 18, kbPct: 6, hitstun: 0.15,
      spread: 0.042, casing: true, color: '#ffdd55', core: '#ffffff', size: [7, 2],
      kbRating: 2, recoilRating: 1, note: 'FAST SMG BURST'
    },
    {
      id: 2, slug: 'heavy-gun', name: 'HEAVY GUN',
      muzzle: [19, 4], grip: [5, 8],
      ammo: 7, rof: 0.44, count: 1, speed: 360,
      kb: 275, lift: 105, recoil: 95, kbPct: 22, hitstun: 0.24,
      spread: 0, casing: true, heavy: true, hitstop: 0.052, shake: 4.4,
      color: '#ff9933', core: '#ffffcc', size: [10, 4],
      kbRating: 4, recoilRating: 4, note: 'MAGNUM SLUG'
    },
    {
      id: 3, slug: 'rail', name: 'RAILGUN',
      muzzle: [21, 5], grip: [6, 8],
      ammo: 6, rof: 0.58, count: 1, speed: 0, hitscan: true,
      kb: 330, lift: 115, recoil: 120, kbPct: 28, hitstun: 0.26,
      spread: 0, heavy: true, hitstop: 0.068, shake: 5.5,
      color: '#55eeff', core: '#ffffff', size: [12, 4],
      kbRating: 5, recoilRating: 5, note: 'INSTANT BEAM'
    },
    {
      id: 4, slug: 'launcher', name: 'LAUNCHER',
      muzzle: [20, 5], grip: [7, 8],
      ammo: 6, rof: 0.64, count: 1, speed: 225, maxSpeed: 315, rocket: true,
      kb: 315, lift: 145, recoil: 115, kbPct: 26, hitstun: 0.26, aoe: 54,
      spread: 0, heavy: true, hitstop: 0.070, shake: 6.4,
      color: '#ff6633', core: '#ffee88', size: [10, 4],
      kbRating: 5, recoilRating: 4, note: '54PX AOE ROCKET'
    },
    {
      id: 5, slug: 'machine-gun', name: 'MACHINE GUN',
      muzzle: [21, 5], grip: [6, 8],
      ammo: 34, rof: 0.07, count: 1, speed: 355,
      kb: 102, lift: 36, recoil: 28, kbPct: 7, hitstun: 0.16,
      spread: 0.052, casing: true, color: '#ffcc44', core: '#ffffff', size: [8, 2],
      kbRating: 3, recoilRating: 2, note: 'GOLD TRACER RAIN'
    },
    {
      id: 6, slug: 'shotgun', name: 'SHOTGUN',
      muzzle: [20, 4], grip: [5, 7],
      ammo: 7, rof: 0.48, count: 6, speed: 305,
      kb: 82, lift: 52, recoil: 140, kbPct: 7, hitstun: 0.22,
      spreadDeg: 12, casing: true, heavy: true, hitstop: 0.048, shake: 4.5,
      color: '#ff7744', core: '#ffffaa', size: [5, 3],
      kbRating: 5, recoilRating: 5, note: '6-PELLET BLAST'
    }
  ];

  // Custom Hand-Drawn 16-Bit Pixel-Art Arenas inside 660x350 World with MASSIVE Open Drop-Off Side Gaps!
  var STAGES = [
    {
      id: 'basic',
      tag: 'STAGE 1',
      name: 'SHIPWRECK',
      trait: 'ICE DECK',
      theme: 'dock',
      bgColor: '#7b99b6',
      customArt: true,
      platforms: [
        // Exact pixel-locked surfaces matching boat.jpeg (core rect x=124..536, y=64..294)
        { x1: 213, x2: 264, y: 89, oneWay: true },
        { x1: 309, x2: 351, y: 89, oneWay: true },
        { x1: 213, x2: 284, y: 123, oneWay: true },
        { x1: 386, x2: 423, y: 124, oneWay: true },
        { x1: 309, x2: 350, y: 146, oneWay: true },
        { x1: 149, x2: 208, y: 150, oneWay: true },
        { x1: 166, x2: 291, y: 179, oneWay: false },
        { x1: 293, x2: 361, y: 187, oneWay: true },
        { x1: 366, x2: 496, y: 179, oneWay: false },
        { x1: 295, x2: 361, y: 251, oneWay: true }
      ],
      spawns: [
        { x: 228, y: 179, dir: 1 },
        { x: 432, y: 179, dir: -1 }
      ],
      respawns: [
        { x: 330, y: 146 },
        { x: 248, y: 123 },
        { x: 404, y: 124 },
        { x: 228, y: 179 },
        { x: 432, y: 179 },
        { x: 328, y: 89 }
      ]
    },
    {
      id: 'gaps',
      tag: 'STAGE 2',
      name: 'STONE FLOE',
      trait: 'PUSH FLOE',
      theme: 'floe',
      bgColor: '#66819c',
      customArt: true,
      platforms: [
        // Exact pixel-locked surfaces matching floating-stone.jpeg (core rect x=132..528, y=65..286)
        { x1: 175, x2: 236, y: 104, oneWay: true },
        { x1: 424, x2: 485, y: 104, oneWay: true },
        { x1: 292, x2: 368, y: 123, oneWay: true },
        { x1: 216, x2: 296, y: 179, oneWay: true },
        { x1: 302, x2: 349, y: 183, oneWay: true, slippery: true },
        { x1: 364, x2: 444, y: 179, oneWay: true },
        // Bottom left & right stone islands with 60px center channel (300..360) for Push Floe!
        { x1: 166, x2: 300, y: 243, oneWay: false },
        { x1: 360, x2: 494, y: 243, oneWay: false }
      ],
      spawns: [
        { x: 230, y: 243, dir: 1 },
        { x: 430, y: 243, dir: -1 }
      ],
      respawns: [
        { x: 330, y: 123 },
        { x: 256, y: 179 },
        { x: 404, y: 179 },
        { x: 230, y: 243 },
        { x: 430, y: 243 }
      ]
    },
    {
      id: 'layers',
      tag: 'STAGE 3',
      name: 'ICE CAVERN',
      trait: 'ICE FALLS',
      theme: 'aurora',
      bgColor: '#0e2038',
      customArt: true,
      platforms: [
        // Exact pixel-locked surfaces matching ice-cave.jpeg (core rect x=132..528, y=65..286)
        { x1: 175, x2: 236, y: 104, oneWay: true },
        { x1: 424, x2: 485, y: 104, oneWay: true },
        { x1: 292, x2: 368, y: 126, oneWay: true },
        { x1: 216, x2: 296, y: 179, oneWay: true },
        { x1: 364, x2: 444, y: 179, oneWay: true },
        { x1: 166, x2: 300, y: 243, oneWay: false },
        { x1: 360, x2: 494, y: 243, oneWay: false }
      ],
      spawns: [
        { x: 230, y: 243, dir: 1 },
        { x: 430, y: 243, dir: -1 }
      ],
      respawns: [
        { x: 330, y: 126 },
        { x: 205, y: 104 },
        { x: 455, y: 104 },
        { x: 256, y: 179 },
        { x: 404, y: 179 },
        { x: 230, y: 243 },
        { x: 430, y: 243 }
      ]
    }
  ];

  var STAGE_MAP = {};
  for (var si = 0; si < STAGES.length; si++) STAGE_MAP[STAGES[si].id] = STAGES[si];

  var VFX_META = {
    muzzle_flash:           { frames: 3, w: 20, h: 16, ms: 42 },
    hit_spark:              { frames: 4, w: 24, h: 24, ms: 45 },
    explosion:              { frames: 6, w: 40, h: 40, ms: 58 },
    ringout_splash:         { frames: 7, w: 48, h: 56, ms: 65 },
    ringout_side:           { frames: 5, w: 40, h: 48, ms: 62 },
    double_jump_ring:       { frames: 4, w: 28, h: 14, ms: 55 },
    crate_parachute:        { frames: 4, w: 28, h: 36, ms: 140 },
    crate_idle:             { frames: 1, w: 16, h: 15, ms: 200 },
    crate_open:             { frames: 5, w: 32, h: 32, ms: 62 },
    respawn_shield:         { frames: 4, w: 36, h: 36, ms: 85 },
    orca:                   { frames: 2, w: 56, h: 32, ms: 160 },
    golden_crate_parachute: { frames: 4, w: 28, h: 36, ms: 130 },
    golden_crate_idle:      { frames: 1, w: 16, h: 15, ms: 200 },
    shockwave:              { frames: 4, w: 44, h: 16, ms: 58 },
    gale_gust:              { frames: 3, w: 36, h: 28, ms: 64 },
    snowball:               { frames: 2, w: 12, h: 12, ms: 90 }
  };

  var SURPRISE_TYPES = ['orca', 'blizzard', 'golden_crate', 'cracking_ice', 'low_gravity'];

  // =========================================================================
  // 3. ASSET LOADER
  // =========================================================================
  var assets = {
    stages: {},
    stageThumbs: {},
    ui: {},
    sprites: {},
    portraits: {},
    weapons: {},
    vfx: {},
    loaded: 0,
    total: 0,
    ready: false
  };

  function queueImage(bucket, key, src) {
    assets.total++;
    var img = new Image();
    img.onload = function () {
      assets.loaded++;
      if (assets.loaded >= assets.total) assets.ready = true;
    };
    img.onerror = function () {
      assets.loaded++;
      if (assets.loaded >= assets.total) assets.ready = true;
    };
    img.src = src;
    bucket[key] = img;
  }

  function preloadAssets() {
    queueImage(assets.stages, 'title', 'assets/stages/title-bg.png?v=30');
    queueImage(assets.stages, 'logo', 'assets/stages/logo.png?v=30');
    for (var i = 0; i < STAGES.length; i++) {
      queueImage(assets.stages, STAGES[i].id, 'assets/stages/' + STAGES[i].id + '.png?v=30');
      queueImage(assets.stageThumbs, STAGES[i].id, 'assets/stages/thumb-' + STAGES[i].id + '.png?v=30');
    }
    var uiKeys = [
      'portrait-big-agile', 'portrait-big-heavy', 'portrait-big-high-jumper', 'portrait-big-random',
      'tile-agile', 'tile-heavy', 'tile-high-jumper', 'tile-random',
      'vs-badge', 'howto-title',
      'icon-orca', 'icon-blizzard', 'icon-goldfish', 'icon-crackice', 'icon-aurora',
      'charsel-bg', 'howto-forest-bg'
    ];
    for (var ui = 0; ui < uiKeys.length; ui++) {
      queueImage(assets.ui, uiKeys[ui], 'assets/ui/' + uiKeys[ui] + '.png?v=31');
    }
    var teams = ['p1', 'p2'];
    var stateNames = Object.keys(ANIM_STATES);
    for (var c = 0; c < CLASSES.length; c++) {
      var clsId = CLASSES[c].id;
      for (var t = 0; t < teams.length; t++) {
        var tm = teams[t];
        queueImage(assets.portraits, clsId + '-' + tm, 'assets/sprites/portrait-' + clsId + '-' + tm + '.png');
        for (var s = 0; s < stateNames.length; s++) {
          var st = stateNames[s];
          queueImage(assets.sprites, clsId + '-' + tm + '-' + st, 'assets/sprites/' + clsId + '-' + tm + '-' + st + '.png');
        }
      }
    }
    for (var w = 0; w < WEAPONS.length; w++) {
      queueImage(assets.weapons, WEAPONS[w].slug, 'assets/weapons/' + WEAPONS[w].slug + '.png');
    }
    var vfxNames = Object.keys(VFX_META);
    for (var v = 0; v < vfxNames.length; v++) {
      queueImage(assets.vfx, vfxNames[v], 'assets/vfx/' + vfxNames[v] + '.png');
    }
  }

  function imgReady(img) {
    return !!(img && img.complete && img.naturalWidth > 0);
  }

  // =========================================================================
  // 4. STATE, SETTINGS & INPUT
  // =========================================================================
  var audio = window.PenguinAudio || {
    unlock: function () {}, isMuted: function () { return false; },
    setMuted: function () {}, toggleMute: function () { return false; },
    weapon: function () {}, explosion: function () {}, hit: function () {},
    jump: function () {}, doubleJump: function () {}, dash: function () {},
    bellySlide: function () {}, floeScrape: function () {}, bellySlamDive: function () {}, bellySlam: function () {},
    snowballToss: function () {}, snowballChill: function () {}, galeDeflect: function () {},
    orcaSplash: function () {}, blizzardChime: function () {}, goldenCrate: function () {},
    iceCrack: function () {}, iceShatter: function () {}, auroraChime: function () {},
    noot: function () {}, finalKo: function () {},
    crateLand: function () {}, cratePickup: function () {}, splash: function () {},
    ringoutSide: function () {}, countdown: function () {}, uiMove: function () {},
    uiConfirm: function () {}, uiCancel: function () {}, victory: function () {}
  };

  var settings = {
    markerSize: 'STANDARD', // 'STANDARD' | 'LARGE'
    cpuLevel: 'NORMAL',     // 'EASY' | 'NORMAL' | 'HARD'
    gameSpeed: 'NORMAL',    // 'RELAXED' (82%) | 'NORMAL' (92%) | 'FAST' (100%)
    lives: 3,               // 3 | 5
    startGun: 'PULSE',      // 'PULSE' | 'RANDOM'
    chaosMode: 'NORMAL',    // 'NORMAL' | 'HIGH'
    surprises: true,        // true | false
    sfx: true
  };

  function getGameSpeed() {
    return SPEED_MODES[settings.gameSpeed] || 0.92;
  }

  var game = {
    screen: 'TITLE', // TITLE, HOW_TO_PLAY, SETTINGS, MAP_VOTE, CHAR_SELECT, COUNTDOWN, PLAYING, PAUSED, RESULT
    time: 0,
    mode: '1p',      // '1p' | '2p'
    stageId: 'basic',
    p1Class: 'agile',
    p2Class: 'heavy',
    // Menus
    titleIdx: 0,
    howToTab: 0,     // 0 = CONTROLS & SKILLS, 1 = 7 GUNS & SURPRISES
    settingsIdx: 0,
    mapVote: { p1Idx: 0, p2Idx: 1, p1Locked: false, p2Locked: false, winnerIdx: -1, lockTimer: 0, tieTimer: 0 },
    charSel: { p1Idx: 0, p2Idx: 1, p1Ready: false, p2Ready: false, launchTimer: 0 },
    pauseIdx: 0,
    pauseSub: 'MAIN', // 'MAIN' | 'CONTROLS' | 'CONFIRM_RESTART' | 'CONFIRM_MAP' | 'CONFIRM_TITLE'
    confirmIdx: 0,    // 0 = CANCEL, 1 = CONFIRM
    resultIdx: 0,
    // Match runtime
    cam: { x: ARENA_CX, y: ARENA_CY, zoom: 0.66 },
    countdownTimer: 0,
    countdownStep: 3,
    goBannerTimer: 0,
    hitstopTimer: 0,
    shakeTime: 0,
    shakeMag: 0,
    finalKoTimer: 0,
    finalKoFlash: 0,
    finalKoFocus: { x: ARENA_CX, y: ARENA_CY },
    resumeGraceTimer: 0,
    winner: null, // 'p1' | 'p2' | 'draw'
    platformStates: [],
    pushFloe: null,
    players: [],
    bullets: [],
    railBeams: [],
    crates: [],
    crateSpawnTimer: 3.6,
    vfx: [],
    screenVfx: [],
    particles: [],
    casings: [],
    afterimages: [],
    banners: [],
    // Mid-match Polar Surprise runtime
    surpriseTimer: 11.5,
    lastSurpriseType: '',
    surpriseBanner: null,
    orca: null,
    blizzardTimer: 0,
    windDir: 1,
    lowGravityTimer: 0,
    // Menu / Ambient VFX
    confetti: [],
    snowflakes: [],
    stars: []
  };

  // Deterministic pixel stars + gently falling snow for Title & Ambient Polar sky
  (function initAmbientSky() {
    var seed = 4219;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }
    for (var i = 0; i < 64; i++) {
      game.stars.push({
        x: Math.floor(rand() * W),
        y: Math.floor(rand() * 145),
        phase: rand() * Math.PI * 2,
        speed: 1.5 + rand() * 3.0,
        big: rand() > 0.82
      });
    }
    for (var j = 0; j < 44; j++) {
      game.snowflakes.push({
        x: rand() * W,
        y: rand() * H,
        vy: 14 + rand() * 24,
        vx: -6 + rand() * 12,
        phase: rand() * Math.PI * 2,
        size: rand() > 0.72 ? 2 : 1,
        alpha: 0.45 + rand() * 0.55
      });
    }
  })();

  // Keyboard + Mouse tracking
  var keysDown = {};
  var keysPressed = {};
  var mouse = { x: -1, y: -1, clicked: false, moved: false };
  var uiRects = [];

  var BLOCK_KEYS = {
    ArrowUp: true, ArrowDown: true, ArrowLeft: true, ArrowRight: true, Space: true
  };

  function normKey(e) {
    if (e.code === 'BracketLeft' || e.key === '[') return '[';
    if (e.code === 'BracketRight' || e.key === ']') return ']';
    if (e.code === 'Slash' || e.key === '/') return '/';
    if (e.code === 'Backslash' || e.key === '\\') return '\\';
    if (e.code === 'ArrowLeft') return 'ArrowLeft';
    if (e.code === 'ArrowRight') return 'ArrowRight';
    if (e.code === 'ArrowUp') return 'ArrowUp';
    if (e.code === 'ArrowDown') return 'ArrowDown';
    if (e.code === 'Enter' || e.code === 'NumpadEnter') return 'Enter';
    if (e.code === 'Escape') return 'Escape';
    if (e.code === 'Space') return 'Space';
    if (e.code && e.code.indexOf('Key') === 0) return e.code.slice(3).toLowerCase();
    return (e.key || '').toLowerCase();
  }

  function wasPressed(key) {
    return !!keysPressed[key];
  }

  function isDown(key) {
    return !!keysDown[key];
  }

  function anyPressed(list) {
    for (var i = 0; i < list.length; i++) {
      if (keysPressed[list[i]]) return true;
    }
    return false;
  }

  function clearPressed() {
    keysPressed = {};
    mouse.clicked = false;
    mouse.moved = false;
  }

  function syncMuteButton() {
    var btn = document.getElementById('btn-mute');
    if (!btn) return;
    var muted = !settings.sfx;
    audio.setMuted(muted);
    btn.textContent = muted ? '🔇 SFX OFF' : '🔊 SFX ON';
    btn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    btn.classList.toggle('is-muted', muted);
  }

  // =========================================================================
  // 5. MATCH INITIALIZATION & ENTITY HELPERS
  // =========================================================================
  function pickInitialWeaponId() {
    if (settings.startGun === 'RANDOM') {
      return 1 + Math.floor(Math.random() * (WEAPONS.length - 1));
    }
    return 0;
  }

  function createPlayer(slot, classId, isCpu, stage) {
    var cls = CLASS_MAP[classId] || CLASSES[0];
    var sp = stage.spawns[slot];
    var wId = pickInitialWeaponId();
    return {
      slot: slot,
      team: slot === 0 ? 'p1' : 'p2',
      label: slot === 0 ? 'P1' : (isCpu ? 'CPU' : 'P2'),
      isCpu: isCpu,
      classId: cls.id,
      cls: cls,
      x: sp.x,
      y: sp.y,
      vx: 0,
      vy: 0,
      facing: sp.dir,
      grounded: true,
      jumpCount: 0,
      coyoteTimer: 0.08,
      jumpBufferTimer: 0,
      dropThroughTimer: 0,
      dashTimer: 0,
      dashDir: sp.dir,
      dashCdTimer: 0,
      dashReadyFlash: 0,
      afterimageTimer: 0,
      // v2.0 Skills & Gimmicks
      slideTimer: 0,
      slideDir: sp.dir,
      slideHitDone: false,
      slideStartedOnFloe: false,
      slidePushedFloe: false,
      ridingFloe: false,
      framePrevX: sp.x,
      bellySlamming: false,
      skillCdTimer: 0,
      chillTimer: 0,
      overchargeTimer: 0,
      honkCdTimer: 0,
      honkAnimTimer: 0,
      gliding: false,
      wasOffstageDanger: false,
      clutchSaveCd: 0,
      // Knockback %
      kbPct: 0,
      kbFlashTimer: 0,
      // Weapon
      weaponId: wId,
      ammo: WEAPONS[wId].ammo,
      fireCdTimer: 0,
      fireAnimTimer: 0,
      recoilAnimTimer: 0,
      hitstunTimer: 0,
      hurtAnimTimer: 0,
      doubleJumpAnimTimer: 0,
      lives: settings.lives,
      maxLives: settings.lives,
      stockFlashTimer: 0,
      alive: true,
      respawnTimer: 0,
      invulnTimer: 0,
      invulnElapsed: 0,
      animTime: 0,
      animState: 'idle',
      kos: 0,
      // AI memory
      aiFireCooldown: 0.25,
      aiJumpCooldown: 0,
      aiDropCooldown: 0,
      aiSkillCooldown: 1.4,
      aiStrafeTimer: 0,
      aiStrafeDir: slot === 0 ? 1 : -1
    };
  }

  function initPlatformStates(stage) {
    game.platformStates = [];
    for (var i = 0; i < stage.platforms.length; i++) {
      game.platformStates.push({ crackState: 'solid', timer: 0 });
    }
  }

  // Pushable Ice Floe in Stage 2 (STONE FLOE / floating-stone) center channel (gap 300..360 = 60px, floe 26px -> 17px drop gap each side)
  var PUSH_FLOE_CFG = {
    w: 26,
    y: 243,
    minX1: 300,
    maxX1: 334, // 360 - 26 (flush with right stone island)
    initX1: 317, // centered: 300 + 17
    speed: 90,   // 34px flush-to-flush in ~0.38s
    height: 15
  };

  function initPushFloe(stage) {
    if (stage && stage.id === 'gaps') {
      game.pushFloe = {
        x1: PUSH_FLOE_CFG.initX1,
        x2: PUSH_FLOE_CFG.initX1 + PUSH_FLOE_CFG.w,
        x: PUSH_FLOE_CFG.initX1 + PUSH_FLOE_CFG.w * 0.5,
        y: PUSH_FLOE_CFG.y,
        w: PUSH_FLOE_CFG.w,
        minX1: PUSH_FLOE_CFG.minX1,
        maxX1: PUSH_FLOE_CFG.maxX1,
        speed: PUSH_FLOE_CFG.speed,
        dir: 0,
        vx: 0,
        lastPusher: -1,
        flashTimer: 0,
        flashSide: 0,
        pushCount: 0,
        scrapeSoundCount: 0
      };
    } else {
      game.pushFloe = null;
    }
  }

  function isPlatformSolid(idx) {
    var ps = game.platformStates[idx];
    return !ps || ps.crackState !== 'broken';
  }

  function nextCrateDelay() {
    if (settings.chaosMode === 'HIGH') return 3.2 + Math.random() * 1.8;
    return 5.5 + Math.random() * 2.5;
  }

  function nextSurpriseDelay() {
    if (settings.chaosMode === 'HIGH') return 8.0 + Math.random() * 3.0;
    return 12.0 + Math.random() * 4.0;
  }

  function startMatch(opts) {
    opts = opts || {};
    if (opts.mode) game.mode = opts.mode;
    if (opts.map && STAGE_MAP[opts.map]) game.stageId = opts.map;
    if (opts.p1Class && CLASS_MAP[opts.p1Class]) game.p1Class = opts.p1Class;
    if (opts.p2Class && CLASS_MAP[opts.p2Class]) game.p2Class = opts.p2Class;
    if (opts.lives === 3 || opts.lives === 5) settings.lives = opts.lives;

    var stage = STAGE_MAP[game.stageId] || STAGES[0];
    initPlatformStates(stage);
    initPushFloe(stage);
    game.players = [
      createPlayer(0, game.p1Class, false, stage),
      createPlayer(1, game.p2Class, game.mode === '1p', stage)
    ];
    game.cam = { x: ARENA_CX, y: ARENA_CY, zoom: 0.66 };
    game.bullets = [];
    game.railBeams = [];
    game.crates = [];
    game.crateSpawnTimer = settings.chaosMode === 'HIGH' ? 2.2 : 3.8;
    game.barrels = [];
    game.barrelSpawnTimer = settings.chaosMode === 'HIGH' ? 5.0 : 8.5;
    game.suddenDeath = false;
    game.matchStats = { skills: 0, barrels: 0, crates: 0, maxKb: 0 };
    game.vfx = [];
    game.screenVfx = [];
    game.particles = [];
    game.casings = [];
    game.afterimages = [];
    game.banners = [];
    game.confetti = [];
    game.hitstopTimer = 0;
    game.shakeTime = 0;
    game.shakeMag = 0;
    game.finalKoTimer = 0;
    game.finalKoFlash = 0;
    game.finalKoFocus = { x: ARENA_CX, y: ARENA_CY };
    game.winner = null;
    game.pauseIdx = 0;
    game.pauseSub = 'MAIN';
    game.confirmIdx = 0;
    // Polar Surprises reset
    game.surpriseTimer = settings.chaosMode === 'HIGH' ? 6.5 : 10.5;
    game.lastSurpriseType = '';
    game.surpriseBanner = null;
    game.orca = null;
    game.blizzardTimer = 0;
    game.windDir = 1;
    game.lowGravityTimer = 0;

    if (opts.skipCountdown) {
      game.screen = 'PLAYING';
      game.countdownTimer = 0;
      game.goBannerTimer = 0;
    } else {
      game.screen = 'COUNTDOWN';
      game.countdownTimer = 2.4;
      game.countdownStep = 3;
      game.goBannerTimer = 0;
      audio.countdown(3);
    }
  }

  function addShake(mag, dur) {
    if (mag >= game.shakeMag) game.shakeMag = mag;
    if ((dur || 0.16) > game.shakeTime) game.shakeTime = dur || 0.16;
  }

  function spawnVfx(name, x, y, opts) {
    opts = opts || {};
    var meta = VFX_META[name];
    if (!meta) return;
    var item = {
      name: name,
      x: x,
      y: y,
      flip: !!opts.flip,
      anchorBottom: !!opts.anchorBottom,
      anchorLeft: !!opts.anchorLeft,
      anchorRight: !!opts.anchorRight,
      timer: 0,
      duration: (meta.frames * meta.ms) / 1000
    };
    if (opts.screenSpace) game.screenVfx.push(item);
    else game.vfx.push(item);
  }

  function spawnBanner(text, x, y, color, opts) {
    opts = opts || {};
    game.banners.push({
      text: text,
      x: x,
      y: y,
      vy: opts.vy !== undefined ? opts.vy : -28,
      color: color || PALETTE.gold,
      scale: opts.scale || 1,
      timer: 0,
      duration: opts.duration || 1.25
    });
  }

  function spawnParticles(x, y, count, opts) {
    opts = opts || {};
    var colors = opts.colors || ['#ffffff', '#aaddff'];
    for (var i = 0; i < count; i++) {
      var ang = opts.angle !== undefined
        ? opts.angle + (Math.random() - 0.5) * (opts.spread || 1.2)
        : Math.random() * Math.PI * 2;
      var spd = (opts.minSpd || 25) + Math.random() * ((opts.maxSpd || 95) - (opts.minSpd || 25));
      game.particles.push({
        x: x,
        y: y,
        vx: Math.cos(ang) * spd + (opts.vxBias || 0),
        vy: Math.sin(ang) * spd + (opts.vyBias || 0),
        gravity: opts.gravity !== undefined ? opts.gravity : 240,
        size: opts.size || (Math.random() > 0.5 ? 2 : 1),
        color: colors[Math.floor(Math.random() * colors.length)],
        timer: 0,
        duration: (opts.minLife || 0.2) + Math.random() * ((opts.maxLife || 0.45) - (opts.minLife || 0.2))
      });
    }
  }

  function spawnCasing(x, y, facing) {
    game.casings.push({
      x: x,
      y: y,
      vx: -facing * (38 + Math.random() * 48),
      vy: -(68 + Math.random() * 48),
      timer: 0,
      duration: 0.78
    });
  }

  function getPlayerHeight(p) {
    return p.slideTimer > 0 ? 11 : p.cls.height;
  }

  function getWeaponHandPos(p) {
    var bob = (p.animState === 'run' && (Math.floor(p.animTime * 12) % 2 === 1)) ? -1 : 0;
    var kick = p.recoilAnimTimer > 0 ? -p.facing * 2 : 0;
    return {
      x: Math.round(p.x + p.facing * p.cls.handX + kick),
      y: Math.round(p.y + p.cls.handY + bob)
    };
  }

  function getWeaponMuzzlePos(p) {
    var w = WEAPONS[p.weaponId];
    var hand = getWeaponHandPos(p);
    return {
      x: hand.x + p.facing * (w.muzzle[0] - w.grip[0]),
      y: hand.y + (w.muzzle[1] - w.grip[1])
    };
  }

  function worldToScreen(wx, wy) {
    return {
      x: (wx - game.cam.x) * game.cam.zoom + W * 0.5,
      y: (wy - game.cam.y) * game.cam.zoom + H * 0.5
    };
  }

  function kbPctColor(pct) {
    if (pct >= 130) return PALETTE.red;
    if (pct >= 80) return PALETTE.coral;
    if (pct >= 40) return PALETTE.gold;
    return '#f0f6fd';
  }

  // =========================================================================
  // 6. WEAPONS, SKILLS, COMBAT, CRATES, POLAR SURPRISES & RING-OUT
  // =========================================================================
  function fireSnowball(p) {
    if (!p.alive || p.skillCdTimer > 0 || p.dashTimer > 0 || p.slideTimer > 0 || p.bellySlamming) return;
    p.skillCdTimer = 3.2;
    p.fireAnimTimer = 0.16;
    p.fireCdTimer = Math.max(p.fireCdTimer, 0.16);
    if (p.invulnTimer > 0 && p.invulnElapsed >= 0.45) p.invulnTimer = 0;

    var sx = p.x + p.facing * 10;
    var sy = p.y - 12;
    game.bullets.push({
      owner: p.slot,
      weaponId: -1,
      snowball: true,
      x: sx,
      y: sy,
      vx: p.facing * 265,
      vy: -42,
      gravity: 165,
      dir: p.facing,
      life: 0,
      maxLife: 2.00
    });
    audio.snowballToss();
    spawnParticles(sx, sy, 6, {
      angle: p.facing === 1 ? 0 : Math.PI,
      spread: 0.9, minSpd: 35, maxSpd: 90, gravity: 90,
      colors: ['#ffffff', '#99f4ff', '#55eeff']
    });
  }

  function fireWeapon(p) {
    if (!p.alive || p.fireCdTimer > 0 || p.dashTimer > 0 || p.slideTimer > 0 || p.bellySlamming) return;
    var w = WEAPONS[p.weaponId];
    var rofMult = p.overchargeTimer > 0 ? 1.8 : 1.0;
    p.fireCdTimer = w.rof / rofMult;
    p.fireAnimTimer = 0.15;
    p.recoilAnimTimer = 0.095;

    if (p.invulnTimer > 0 && p.invulnElapsed >= 0.45) {
      p.invulnTimer = 0;
    }

    // Gun Mayhem signature: punchy self-recoil (usable for mid-air recovery!)
    p.vx -= p.facing * (w.recoil / p.cls.mass);

    var muzzle = getWeaponMuzzlePos(p);
    spawnVfx('muzzle_flash', muzzle.x + p.facing * 3, muzzle.y, { flip: p.facing === -1 });
    audio.weapon(w.id);

    if (w.casing) {
      var hand = getWeaponHandPos(p);
      spawnCasing(hand.x, hand.y - 2, p.facing);
    }

    if (w.shake) {
      addShake(w.shake * 0.55, 0.11);
    }

    if (w.hitscan) {
      // Instant electric Railgun beam spanning full 840-wide world!
      var endX = p.facing === 1 ? WORLD_W + 64 : -64;
      var beamY = muzzle.y;
      var hitTarget = null;
      for (var i = 0; i < game.players.length; i++) {
        var other = game.players[i];
        if (other === p || !other.alive || other.invulnTimer > 0) continue;
        var inDir = p.facing === 1 ? (other.x + other.cls.halfW >= muzzle.x - 4) : (other.x - other.cls.halfW <= muzzle.x + 4);
        var hgt = getPlayerHeight(other);
        var inY = beamY >= other.y - hgt - 3 && beamY <= other.y + 3;
        if (inDir && inY) {
          hitTarget = other;
          applyWeaponHit(other, p, w, p.facing, other.x, beamY);
        }
      }
      game.railBeams.push({
        x1: muzzle.x,
        y1: beamY,
        x2: endX,
        y2: beamY,
        color: p.overchargeTimer > 0 ? PALETTE.gold : (p.slot === 0 ? PALETTE.cyan : PALETTE.coral),
        timer: 0,
        duration: 0.24
      });
      spawnParticles(muzzle.x, beamY, 10, {
        angle: p.facing === 1 ? 0 : Math.PI,
        spread: 0.65,
        minSpd: 65,
        maxSpd: 185,
        gravity: 60,
        colors: ['#ffffff', '#55eeff', '#ffd655']
      });
      if (!hitTarget) addShake(2.6, 0.13);
    } else if (w.count > 1) {
      // Shotgun 6-pellet cone (±12 degrees)
      var halfRad = (w.spreadDeg * Math.PI) / 180;
      for (var k = 0; k < w.count; k++) {
        var frac = w.count === 1 ? 0 : (k / (w.count - 1)) * 2 - 1;
        var ang = (p.facing === 1 ? 0 : Math.PI) + frac * halfRad + (Math.random() - 0.5) * 0.03;
        game.bullets.push({
          owner: p.slot,
          weaponId: w.id,
          x: muzzle.x,
          y: muzzle.y,
          vx: Math.cos(ang) * w.speed,
          vy: Math.sin(ang) * w.speed,
          dir: p.facing,
          life: 0,
          maxLife: 1.05,
          pelletGroup: true
        });
      }
    } else {
      // Single projectile (Pulse, Rapid, Heavy Gun, Launcher, Machine Gun)
      var jitter = w.spread ? (Math.random() - 0.5) * 2 * w.spread : 0;
      var baseAng = (p.facing === 1 ? 0 : Math.PI) + jitter;
      game.bullets.push({
        owner: p.slot,
        weaponId: w.id,
        x: muzzle.x,
        y: muzzle.y,
        vx: Math.cos(baseAng) * w.speed,
        vy: Math.sin(baseAng) * w.speed,
        dir: p.facing,
        life: 0,
        maxLife: w.rocket ? 2.95 : 2.45,
        smokeTimer: 0
      });
    }

    // Consume ammo & revert to Pulse when empty
    if (isFinite(p.ammo)) {
      p.ammo--;
      if (p.ammo <= 0) {
        p.weaponId = 0;
        p.ammo = Infinity;
        spawnBanner('PULSE', p.x, p.y - 26, PALETTE.muted);
      }
    }
  }

  function applyKnockbackImpulse(target, attacker, opts) {
    if (!target.alive || target.invulnTimer > 0) return;
    var kbBase = opts.kb || 120;
    var liftBase = opts.lift || 48;
    var kbPctAdd = opts.kbPct || 0;
    var scale = opts.scale !== undefined ? opts.scale : 1.0;
    var dir = opts.dir || 1;

    // Escalate Knockback % (0% -> 180%)
    if (kbPctAdd > 0) {
      target.kbPct = Math.min(180, target.kbPct + Math.round(kbPctAdd * scale));
      target.kbFlashTimer = 0.28;
    }

    var pctMult = 1 + target.kbPct / 130;
    var airBonus = target.grounded ? 1.0 : 1.28;
    var overchargeBonus = (attacker && attacker.overchargeTimer > 0) ? 1.40 : 1.0;
    var impulse = (kbBase * pctMult * airBonus * overchargeBonus * scale) / target.cls.mass;
    var liftBoost = liftBase * (1 + target.kbPct / 260) * scale * (overchargeBonus > 1 ? 1.15 : 1.0);

    target.vx += dir * impulse;
    target.vy = Math.min(target.vy, -liftBoost);
    if (liftBoost >= 55) {
      target.grounded = false;
      target.ridingFloe = false;
    }
    target.hitstunTimer = Math.max(target.hitstunTimer, opts.hitstun || 0.16);
    target.hurtAnimTimer = Math.max(target.hurtAnimTimer, 0.24);
    target.slideTimer = 0;
    target.bellySlamming = false;
  }

  function applyWeaponHit(target, attacker, w, dir, hitX, hitY, kbScale) {
    if (!target.alive || target.invulnTimer > 0) return;
    var scale = kbScale !== undefined ? kbScale : 1.0;
    applyKnockbackImpulse(target, attacker, {
      kb: w.kb,
      lift: w.lift,
      kbPct: w.kbPct,
      hitstun: w.hitstun,
      dir: dir,
      scale: scale
    });

    spawnVfx('hit_spark', hitX, hitY, { flip: dir === -1 });
    spawnParticles(hitX, hitY, w.heavy ? 12 : 6, {
      angle: dir === 1 ? 0 : Math.PI,
      spread: 1.35,
      minSpd: 50,
      maxSpd: w.heavy ? 175 : 115,
      colors: ['#ffffff', w.color, '#ffd655']
    });
    audio.hit(!!w.heavy);

    if (w.hitstop) {
      game.hitstopTimer = Math.max(game.hitstopTimer, w.hitstop);
    }
    if (w.shake) {
      addShake(w.shake, 0.17);
    } else {
      addShake(1.5, 0.08);
    }
  }

  function triggerRocketExplosion(b) {
    var w = WEAPONS[b.weaponId];
    spawnVfx('explosion', b.x, b.y);
    audio.explosion();
    addShake(w.shake || 6.4, 0.26);
    game.hitstopTimer = Math.max(game.hitstopTimer, w.hitstop || 0.07);
    spawnParticles(b.x, b.y, 22, {
      minSpd: 60,
      maxSpd: 205,
      gravity: 165,
      colors: ['#ffffff', '#ffd655', '#ff7733', '#556688'],
      minLife: 0.24,
      maxLife: 0.56
    });

    var radius = w.aoe || 54;
    for (var i = 0; i < game.players.length; i++) {
      var p = game.players[i];
      if (!p.alive || p.invulnTimer > 0) continue;
      var cx = p.x;
      var cy = p.y - getPlayerHeight(p) * 0.5;
      var dx = cx - b.x;
      var dy = cy - b.y;
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist <= radius + p.cls.halfW) {
        var falloff = Math.max(0.58, 1 - (dist / (radius + 16)) * 0.42);
        var selfScale = (p.slot === b.owner) ? 0.52 : 1.0;
        var pushDir = Math.abs(dx) > 2 ? (dx > 0 ? 1 : -1) : b.dir;
        applyWeaponHit(p, game.players[b.owner], w, pushDir, cx, cy, falloff * selfScale);
      }
    }
  }

  function spawnCrate(isGolden) {
    var stage = STAGE_MAP[game.stageId] || STAGES[0];
    if (!isGolden) {
      var normalCount = 0;
      for (var n = 0; n < game.crates.length; n++) {
        if (!game.crates[n].golden) normalCount++;
      }
      if (normalCount >= 3) return;
    }
    // Pick a solid platform X with safe margin
    var candidates = [];
    for (var i = 0; i < stage.platforms.length; i++) {
      var pl = stage.platforms[i];
      if (isPlatformSolid(i) && pl.x2 - pl.x1 >= 34) {
        candidates.push({ pl: pl, idx: i });
      }
    }
    if (candidates.length === 0) {
      candidates.push({ pl: stage.platforms[0], idx: 0 });
    }
    var chosen = candidates[Math.floor(Math.random() * candidates.length)].pl;
    var dropX = isGolden
      ? Math.round((chosen.x1 + chosen.x2) * 0.5)
      : Math.round(chosen.x1 + 14 + Math.random() * Math.max(4, chosen.x2 - chosen.x1 - 28));
    for (var j = 0; j < game.crates.length; j++) {
      if (Math.abs(game.crates[j].baseX - dropX) < 34) {
        dropX = Math.round((chosen.x1 + chosen.x2) * 0.5);
      }
    }
    game.crates.push({
      baseX: dropX,
      x: dropX,
      y: 24,
      state: 'parachute', // 'parachute' | 'landed'
      golden: !!isGolden,
      platformIdx: -1,
      timer: 0,
      swayPhase: Math.random() * Math.PI * 2,
      life: 0
    });
  }

  // =========================================================================
  // 6B. MID-MATCH POLAR SURPRISE EVENTS (5 AUTHENTIC 16-BIT EVENTS!)
  // =========================================================================
  function triggerSurprise(forcedType) {
    var stage = STAGE_MAP[game.stageId] || STAGES[0];
    var type = forcedType;
    if (!type) {
      var pool = [];
      for (var i = 0; i < SURPRISE_TYPES.length; i++) {
        if (SURPRISE_TYPES[i] !== game.lastSurpriseType) pool.push(SURPRISE_TYPES[i]);
      }
      type = pool[Math.floor(Math.random() * pool.length)];
    }
    game.lastSurpriseType = type;

    if (type === 'orca') {
      var dir = Math.random() < 0.5 ? 1 : -1;
      game.orca = {
        phase: 'warning', // 'warning' -> 'leap'
        timer: 0,
        warnDur: 1.05,
        dir: dir,
        x: dir === 1 ? ARENA_CX - 125 : ARENA_CX + 125,
        y: SEA_Y + 12,
        vx: dir * 185,
        vy: -365,
        hitSlots: {},
        bubbleTimer: 0
      };
      game.surpriseBanner = {
        text: '! ORCA AMBUSH !',
        sub: 'WATCH THE CENTER GAP',
        color: PALETTE.cyan,
        timer: 0,
        duration: 2.6
      };
      audio.splash();
      return 'orca';
    }

    if (type === 'blizzard') {
      game.windDir = Math.random() < 0.5 ? -1 : 1;
      game.blizzardTimer = 7.0;
      game.surpriseBanner = {
        text: '! BLIZZARD GUST !',
        sub: game.windDir < 0 ? '◄ POLAR WIND LEFT' : 'POLAR WIND RIGHT ►',
        color: PALETTE.ice,
        timer: 0,
        duration: 2.6
      };
      audio.blizzardChime();
      return 'blizzard';
    }

    if (type === 'golden_crate') {
      spawnCrate(true);
      game.surpriseBanner = {
        text: '! GOLDEN FISH CRATE !',
        sub: '8S OVERCHARGE POWER',
        color: PALETTE.gold,
        timer: 0,
        duration: 2.6
      };
      audio.goldenCrate();
      return 'golden_crate';
    }

    if (type === 'cracking_ice') {
      // Pick a solid upper/mid oneWay platform (fallback to any solid platform)
      var oneWayCandidates = [];
      var anyCandidates = [];
      for (var pi = 0; pi < stage.platforms.length; pi++) {
        if (game.platformStates[pi] && game.platformStates[pi].crackState === 'solid') {
          anyCandidates.push(pi);
          if (stage.platforms[pi].oneWay) oneWayCandidates.push(pi);
        }
      }
      var list = oneWayCandidates.length > 0 ? oneWayCandidates : anyCandidates;
      if (list.length > 0) {
        var idx = list[Math.floor(Math.random() * list.length)];
        game.platformStates[idx].crackState = 'cracking';
        game.platformStates[idx].timer = 1.6;
        var pl = stage.platforms[idx];
        spawnParticles((pl.x1 + pl.x2) * 0.5, pl.y + 4, 10, {
          minSpd: 25, maxSpd: 85, gravity: 240,
          colors: ['#ffffff', '#99f4ff', '#55bbdd']
        });
      }
      game.surpriseBanner = {
        text: '! CRACKING ICE !',
        sub: 'SHAKING PLATFORM BREAKS!',
        color: PALETTE.coral,
        timer: 0,
        duration: 2.5
      };
      audio.iceCrack();
      return 'cracking_ice';
    }

    if (type === 'low_gravity') {
      game.lowGravityTimer = 8.0;
      game.surpriseBanner = {
        text: '! LOW GRAVITY AURORA !',
        sub: '0.52X FLOATY AIR DUEL',
        color: '#88ffbb',
        timer: 0,
        duration: 2.6
      };
      audio.auroraChime();
      return 'low_gravity';
    }

    return type;
  }

  function updateSurprises(dt, stage) {
    if (game.surpriseBanner) {
      game.surpriseBanner.timer += dt;
      if (game.surpriseBanner.timer >= game.surpriseBanner.duration) {
        game.surpriseBanner = null;
      }
    }

    if (game.blizzardTimer > 0) {
      game.blizzardTimer = Math.max(0, game.blizzardTimer - dt);
    }
    if (game.lowGravityTimer > 0) {
      game.lowGravityTimer = Math.max(0, game.lowGravityTimer - dt);
    }

    // Update Cracking Ice platform states
    for (var i = 0; i < game.platformStates.length; i++) {
      var ps = game.platformStates[i];
      var pl = stage.platforms[i];
      if (ps.crackState === 'cracking') {
        ps.timer -= dt;
        if (Math.random() < 0.35) {
          var rx = pl.x1 + Math.random() * (pl.x2 - pl.x1);
          spawnParticles(rx, pl.y + 4, 1, {
            angle: Math.PI / 2, spread: 0.7, minSpd: 15, maxSpd: 45, gravity: 280,
            colors: ['#ffffff', '#99eeff', '#55aadd']
          });
        }
        if (ps.timer <= 0) {
          ps.crackState = 'broken';
          ps.timer = 4.5;
          audio.iceShatter();
          addShake(3.2, 0.16);
          // Burst into tumbling icy pixel chunks!
          var segs = Math.max(6, Math.floor((pl.x2 - pl.x1) / 8));
          for (var s = 0; s < segs; s++) {
            var px = pl.x1 + ((s + 0.5) / segs) * (pl.x2 - pl.x1);
            spawnParticles(px, pl.y + 3, 2, {
              angle: -Math.PI / 2, spread: 2.2, minSpd: 35, maxSpd: 115, gravity: 380,
              size: 3, minLife: 0.45, maxLife: 0.9,
              colors: ['#ffffff', '#aaf4ff', '#4da6dd', '#286499']
            });
          }
          // Release any landed crate sitting on this platform!
          for (var ci = 0; ci < game.crates.length; ci++) {
            if (game.crates[ci].state === 'landed' && game.crates[ci].platformIdx === i) {
              game.crates[ci].state = 'parachute';
              game.crates[ci].platformIdx = -1;
            }
          }
        }
      } else if (ps.crackState === 'broken') {
        ps.timer -= dt;
        if (ps.timer <= 0) {
          ps.crackState = 'solid';
          ps.timer = 0;
          audio.snowballChill();
          spawnParticles((pl.x1 + pl.x2) * 0.5, pl.y, 12, {
            minSpd: 20, maxSpd: 75, gravity: 40,
            colors: ['#ffffff', '#99f4ff', '#55eeff']
          });
        }
      }
    }

    // Update Orca Ambush!
    if (game.orca) {
      var o = game.orca;
      o.timer += dt;
      if (o.phase === 'warning') {
        o.bubbleTimer -= dt;
        if (o.bubbleTimer <= 0) {
          o.bubbleTimer = 0.08;
          spawnParticles(ARENA_CX + (Math.random() - 0.5) * 44, SEA_Y + 2, 4, {
            angle: -Math.PI / 2, spread: 0.9, minSpd: 35, maxSpd: 105, gravity: 210,
            colors: ['#ffffff', '#88eeff', '#33aadd']
          });
        }
        if (o.timer >= o.warnDur) {
          o.phase = 'leap';
          o.timer = 0;
          audio.orcaSplash();
          addShake(4.8, 0.22);
          spawnVfx('ringout_splash', o.x, SEA_Y + 8, { anchorBottom: true });
          spawnParticles(o.x, SEA_Y, 18, {
            angle: -Math.PI / 2, spread: 1.2, minSpd: 75, maxSpd: 195, gravity: 320,
            colors: ['#ffffff', '#99f4ff', '#3399dd']
          });
        }
      } else if (o.phase === 'leap') {
        var effGrav = (game.lowGravityTimer > 0 ? GRAVITY * 0.72 : GRAVITY) * 0.92;
        o.vy += effGrav * dt;
        o.x += o.vx * dt;
        o.y += o.vy * dt;

        // Water droplets trailing Orca
        if (Math.random() < 0.55) {
          spawnParticles(o.x - o.dir * 10, o.y + 4, 1, {
            minSpd: 15, maxSpd: 60, gravity: 240,
            colors: ['#ffffff', '#88eeff', '#33aadd']
          });
        }

        // Check Orca collision with penguins!
        for (var pi = 0; pi < game.players.length; pi++) {
          var p = game.players[pi];
          if (!p.alive || p.invulnTimer > 0 || o.hitSlots[p.slot]) continue;
          var dx = p.x - o.x;
          var dy = (p.y - getPlayerHeight(p) * 0.5) - o.y;
          if (Math.hypot(dx, dy) < 27) {
            o.hitSlots[p.slot] = true;
            var pDir = Math.abs(dx) > 4 ? (dx > 0 ? 1 : -1) : o.dir;
            applyKnockbackImpulse(p, null, {
              kb: 380,
              lift: 175,
              kbPct: 25,
              hitstun: 0.34,
              dir: pDir,
              scale: 1.0
            });
            game.hitstopTimer = Math.max(game.hitstopTimer, 0.08);
            addShake(7.0, 0.28);
            audio.hit(true);
            spawnVfx('hit_spark', p.x, p.y - 10);
            spawnBanner('ORCA KO!', p.x, p.y - 28, PALETTE.cyan, { scale: 1 });
          }
        }

        // Splash back into sea
        if (o.vy > 0 && o.y > SEA_Y + 14) {
          spawnVfx('ringout_splash', Math.max(20, Math.min(WORLD_W - 20, o.x)), SEA_Y + 8, { anchorBottom: true });
          spawnParticles(o.x, SEA_Y, 20, {
            angle: -Math.PI / 2, spread: 1.2, minSpd: 75, maxSpd: 195, gravity: 320,
            colors: ['#ffffff', '#88eeff', '#33aadd']
          });
          audio.splash();
          game.orca = null;
        }
      }
    }

    // Schedule next Polar Surprise
    if (settings.surprises && game.finalKoTimer <= 0) {
      game.surpriseTimer -= dt;
      if (game.surpriseTimer <= 0) {
        triggerSurprise();
        game.surpriseTimer = nextSurpriseDelay();
      }
    }
  }

  function handleRingOut(p) {
    if (!p.alive) return;
    p.alive = false;
    p.lives = Math.max(0, p.lives - 1);
    p.stockFlashTimer = 0.65;
    p.kbPct = 0;
    p.overchargeTimer = 0;
    p.chillTimer = 0;
    p.wasOffstageDanger = false;
    var rival = game.players[1 - p.slot];
    if (rival) rival.kos++;

    game.hitstopTimer = Math.max(game.hitstopTimer, 0.075);
    addShake(6.8, 0.28);

    var isFinalKill = p.lives <= 0;
    game.finalKoFocus = {
      x: Math.max(-80, Math.min(WORLD_W + 80, p.x)),
      y: Math.max(60, Math.min(SEA_Y - 12, p.y - 12))
    };

    if (p.y > BLAST_BOTTOM - 2) {
      var sx = Math.max(-130, Math.min(WORLD_W + 130, p.x));
      spawnVfx('ringout_splash', sx, SEA_Y + 10, { anchorBottom: true });
      spawnParticles(sx, SEA_Y, 24, {
        angle: -Math.PI / 2,
        spread: 1.15,
        minSpd: 75,
        maxSpd: 210,
        gravity: 340,
        colors: ['#ffffff', '#88eeff', '#33aadd', '#116699']
      });
      spawnBanner('RING-OUT!', sx, SEA_Y - 34, p.slot === 0 ? PALETTE.cyan : PALETTE.coral);
      audio.splash();
    } else if (p.x < BLAST_LEFT + 2) {
      var scrL = worldToScreen(p.x, p.y - 10);
      var syL = Math.max(36, Math.min(H - 36, scrL.y));
      spawnVfx('ringout_side', 0, syL, { anchorLeft: true, flip: false, screenSpace: true });
      spawnParticles(Math.max(4, p.x + 22), Math.max(40, Math.min(WORLD_H - 40, p.y - 10)), 22, {
        angle: 0,
        spread: 1.15,
        minSpd: 85,
        maxSpd: 225,
        gravity: 160,
        colors: ['#ffffff', '#ffd655', p.slot === 0 ? PALETTE.cyan : PALETTE.coral]
      });
      spawnBanner('RING-OUT!', 36, Math.max(48, Math.min(SEA_Y - 30, p.y - 20)), p.slot === 0 ? PALETTE.cyan : PALETTE.coral);
      audio.ringoutSide();
    } else {
      var scrR = worldToScreen(p.x, p.y - 10);
      var syR = Math.max(36, Math.min(H - 36, scrR.y));
      spawnVfx('ringout_side', W, syR, { anchorRight: true, flip: true, screenSpace: true });
      spawnParticles(Math.min(WORLD_W - 4, p.x - 22), Math.max(40, Math.min(WORLD_H - 40, p.y - 10)), 22, {
        angle: Math.PI,
        spread: 1.15,
        minSpd: 85,
        maxSpd: 225,
        gravity: 160,
        colors: ['#ffffff', '#ffd655', p.slot === 0 ? PALETTE.cyan : PALETTE.coral]
      });
      spawnBanner('RING-OUT!', WORLD_W - 36, Math.max(48, Math.min(SEA_Y - 30, p.y - 20)), p.slot === 0 ? PALETTE.cyan : PALETTE.coral);
      audio.ringoutSide();
    }

    if (p.lives > 0) {
      p.respawnTimer = 0.72;
      // Trigger Smash/TowerFall-style SUDDEN DEATH when both drop to 1 stock!
      if (!game.suddenDeath && game.players[0].lives === 1 && game.players[1].lives === 1) {
        game.suddenDeath = true;
        for (var sdi = 0; sdi < game.players.length; sdi++) {
          game.players[sdi].kbPct = Math.max(game.players[sdi].kbPct, 100);
          game.players[sdi].kbFlashTimer = 0.5;
        }
        game.surpriseBanner = {
          text: '! SUDDEN DEATH !',
          sub: '100% KB · HYPER CRATES!',
          color: '#ff4455',
          timer: 0,
          duration: 2.6
        };
        addShake(5.0, 0.25);
        audio.blizzardChime();
      }
    } else if (isFinalKill && game.finalKoTimer <= 0) {
      // Trigger dramatic 0.55s Final-Kill Slow-Motion!
      var p1Dead = game.players[0].lives <= 0;
      var p2Dead = game.players[1].lives <= 0;
      if (p1Dead && p2Dead) game.winner = 'draw';
      else if (p2Dead) game.winner = 'p1';
      else game.winner = 'p2';
      game.finalKoTimer = 0.55;
      game.finalKoFlash = 0.20;
      audio.finalKo();
    }
  }

  function respawnPlayer(p) {
    var stage = STAGE_MAP[game.stageId] || STAGES[0];
    var rival = game.players[1 - p.slot];
    var best = stage.respawns[0];
    var bestDist = -1;
    for (var i = 0; i < stage.respawns.length; i++) {
      var rp = stage.respawns[i];
      // Check if a solid platform exists beneath respawn point
      var hasSolid = false;
      for (var pi = 0; pi < stage.platforms.length; pi++) {
        var pl = stage.platforms[pi];
        if (isPlatformSolid(pi) && rp.x >= pl.x1 && rp.x <= pl.x2 && Math.abs(pl.y - rp.y) <= 4) {
          hasSolid = true;
          break;
        }
      }
      var d = rival && rival.alive
        ? Math.hypot(rp.x - rival.x, rp.y - rival.y)
        : (i === 0 ? 999 : 0);
      if (!hasSolid) d -= 500;
      if (d > bestDist) {
        bestDist = d;
        best = rp;
      }
    }
    var wId = pickInitialWeaponId();
    p.x = best.x;
    p.y = best.y - 26;
    p.vx = 0;
    p.vy = 0;
    p.facing = (rival && rival.x < p.x) ? -1 : 1;
    p.grounded = false;
    p.ridingFloe = false;
    p.jumpCount = 0;
    p.dashTimer = 0;
    p.dashCdTimer = 0;
    p.slideTimer = 0;
    p.slideStartedOnFloe = false;
    p.slidePushedFloe = false;
    p.framePrevX = p.x;
    p.bellySlamming = false;
    p.skillCdTimer = 0;
    p.chillTimer = 0;
    p.overchargeTimer = 0;
    p.kbPct = 0;
    p.hitstunTimer = 0;
    p.hurtAnimTimer = 0;
    p.dropThroughTimer = 0;
    p.wasOffstageDanger = false;
    p.weaponId = wId;
    p.ammo = WEAPONS[wId].ammo;
    p.fireCdTimer = 0.16;
    p.alive = true;
    p.invulnTimer = 2.2;
    p.invulnElapsed = 0;
    spawnParticles(p.x, p.y - 8, 12, {
      minSpd: 35, maxSpd: 92, gravity: 40,
      colors: ['#ffffff', p.slot === 0 ? PALETTE.cyan : PALETTE.coral]
    });
  }

  // =========================================================================
  // 7. PLAYER PHYSICS, SIGNATURE SKILLS & SMART v2.0 CPU AI
  // =========================================================================
  function getPlayerControls(p, dt) {
    if (p.isCpu) return computeCpuInput(p, dt);
    if (p.slot === 0) {
      return {
        left: isDown('a'),
        right: isDown('d'),
        jumpHold: isDown('w'),
        jumpPress: wasPressed('w'),
        downHold: isDown('s'),
        dropPress: wasPressed('s'),
        fireHold: isDown('c'),
        firePress: wasPressed('c'),
        dashPress: wasPressed('v'),
        honkPress: wasPressed('e')
      };
    }
    return {
      left: isDown('ArrowLeft'),
      right: isDown('ArrowRight'),
      jumpHold: isDown('ArrowUp'),
      jumpPress: wasPressed('ArrowUp'),
      downHold: isDown('ArrowDown'),
      dropPress: wasPressed('ArrowDown'),
      fireHold: isDown('['),
      firePress: wasPressed('['),
      dashPress: wasPressed(']'),
      honkPress: wasPressed('/') || wasPressed('\\')
    };
  }

  function findPlatformBelow(stage, x, y, avoidCracking) {
    var best = null;
    for (var i = 0; i < stage.platforms.length; i++) {
      if (!isPlatformSolid(i)) continue;
      if (avoidCracking && game.platformStates[i] && game.platformStates[i].crackState === 'cracking') continue;
      var pl = stage.platforms[i];
      if (x >= pl.x1 - 4 && x <= pl.x2 + 4 && pl.y >= y - 4) {
        if (!best || pl.y < best.y) best = pl;
      }
    }
    if (game.pushFloe) {
      var fl = game.pushFloe;
      if (x >= fl.x1 - 4 && x <= fl.x2 + 4 && fl.y >= y - 4) {
        if (!best || fl.y < best.y) {
          best = { x1: fl.x1, x2: fl.x2, y: fl.y, oneWay: false, isPushFloe: true };
        }
      }
    }
    return best;
  }

  function findPlatformIndexStanding(stage, p) {
    for (var i = 0; i < stage.platforms.length; i++) {
      if (!isPlatformSolid(i)) continue;
      var pl = stage.platforms[i];
      if (Math.abs(p.y - pl.y) <= 3 && p.x + 6 >= pl.x1 && p.x - 6 <= pl.x2) {
        return i;
      }
    }
    return -1;
  }

  function findNearestPlatform(stage, x, y) {
    var best = stage.platforms[0];
    var bestScore = Infinity;
    for (var i = 0; i < stage.platforms.length; i++) {
      if (!isPlatformSolid(i)) continue;
      if (game.platformStates[i] && game.platformStates[i].crackState === 'cracking') continue;
      var pl = stage.platforms[i];
      var cx = Math.max(pl.x1 + 12, Math.min(pl.x2 - 12, x));
      var d = Math.hypot(cx - x, (pl.y - y) * 1.15);
      if (d < bestScore) {
        bestScore = d;
        best = pl;
      }
    }
    if (game.pushFloe) {
      var fl = game.pushFloe;
      var fcx = Math.max(fl.x1 + 6, Math.min(fl.x2 - 6, x));
      var fd = Math.hypot(fcx - x, (fl.y - y) * 1.15);
      if (fd < bestScore) {
        bestScore = fd;
        best = { x1: fl.x1, x2: fl.x2, y: fl.y, oneWay: false, isPushFloe: true };
      }
    }
    return best;
  }

  function computeCpuInput(p, dt) {
    var inp = {
      left: false, right: false, jumpHold: false, jumpPress: false,
      downHold: false, dropPress: false, fireHold: false, firePress: false,
      dashPress: false, honkPress: false
    };
    if (!p.alive) return inp;

    var stepDt = dt !== undefined ? dt : FIXED_DT;
    var stage = STAGE_MAP[game.stageId] || STAGES[0];
    var rival = game.players[1 - p.slot];
    var diff = settings.cpuLevel;
    var react = diff === 'HARD' ? 1.0 : (diff === 'NORMAL' ? 0.74 : 0.46);

    p.aiJumpCooldown = Math.max(0, p.aiJumpCooldown - stepDt);
    p.aiDropCooldown = Math.max(0, p.aiDropCooldown - stepDt);
    p.aiFireCooldown = Math.max(0, p.aiFireCooldown - stepDt);
    p.aiSkillCooldown = Math.max(0, p.aiSkillCooldown - stepDt);
    p.aiStrafeTimer -= stepDt;
    if (p.aiStrafeTimer <= 0) {
      p.aiStrafeTimer = 0.55 + Math.random() * 0.85;
      p.aiStrafeDir = Math.random() > 0.5 ? 1 : -1;
    }

    var below = findPlatformBelow(stage, p.x, p.y, false);
    var standIdx = p.grounded ? findPlatformIndexStanding(stage, p) : -1;
    var nearest = findNearestPlatform(stage, p.x, p.y);
    var nearestCx = (nearest.x1 + nearest.x2) * 0.5;

    // 0. Jump off a Cracking Ice platform immediately before it breaks!
    if (standIdx >= 0 && game.platformStates[standIdx] && game.platformStates[standIdx].crackState === 'cracking' && p.aiJumpCooldown <= 0) {
      inp.jumpPress = true;
      inp.jumpHold = true;
      if (p.x < ARENA_CX) inp.right = true;
      else inp.left = true;
      p.aiJumpCooldown = 0.35;
      return inp;
    }

    // 0B. Commit briefly to an active Belly Slide aimed at the Broken Floe so inDanger doesn't jump-cancel mid-push!
    if (game.pushFloe && p.slideTimer > 0 && !p.slideStartedOnFloe && !p.slidePushedFloe && p.y <= game.pushFloe.y + 10) {
      return inp;
    }

    // 1. PRIORITY ONE: Wide Side-Gap & Off-Stage Recovery (always ahead of floe-pushing!)
    var inDanger = !p.grounded && (!below || p.x < 170 || p.x > WORLD_W - 170 || p.y > 256 || (p.jumpCount >= 2 && below.isPushFloe));
    if (inDanger) {
      var toCenter = nearestCx - p.x;
      if (toCenter < -4) inp.left = true;
      else if (toCenter > 4) inp.right = true;
      // High Jumper holds jump to Wing Glide!
      inp.jumpHold = true;

      if ((p.y > nearest.y - 4 || p.vy > 75) && p.jumpCount < 2 && p.aiJumpCooldown <= 0) {
        inp.jumpPress = true;
        p.aiJumpCooldown = 0.22;
      }
      // Clutch directional dash back toward platform!
      var pushedOut = (p.x < nearest.x1 - 4 && p.vx < -35) || (p.x > nearest.x2 + 4 && p.vx > 35) || Math.abs(toCenter) > 46;
      if (pushedOut && p.dashCdTimer <= 0 && Math.random() < react) {
        inp.dashPress = true;
      }
      // Hard CPU recoil-recovery when dash is on CD
      if (diff === 'HARD' && p.dashCdTimer > 0 && WEAPONS[p.weaponId].recoil >= 90) {
        var facingAway = (toCenter > 0 && p.facing === -1) || (toCenter < 0 && p.facing === 1);
        if (facingAway && p.vy > 0) inp.fireHold = true;
      }
      return inp;
    }

    // 1B. Dodge leaping Orca!
    if (game.orca && game.orca.phase === 'leap') {
      var odx = p.x - game.orca.x;
      var ody = (p.y - 10) - game.orca.y;
      if (Math.hypot(odx, ody) < 68) {
        if (odx < 0) inp.left = true;
        else inp.right = true;
        if (p.grounded && p.aiJumpCooldown <= 0) {
          inp.jumpPress = true;
          inp.jumpHold = true;
          p.aiJumpCooldown = 0.4;
        }
        return inp;
      }
    }

    // 2. Dodge incoming dangerous projectiles on NORMAL / HARD
    if (diff !== 'EASY' && p.grounded && p.aiJumpCooldown <= 0) {
      for (var bi = 0; bi < game.bullets.length; bi++) {
        var b = game.bullets[bi];
        if (b.owner === p.slot) continue;
        var approaching = (b.vx > 0 && b.x < p.x && p.x - b.x < 68) || (b.vx < 0 && b.x > p.x && b.x - p.x < 68);
        if (approaching && Math.abs(b.y - (p.y - 10)) < 15 && Math.random() < react * 0.28) {
          inp.jumpPress = true;
          inp.jumpHold = true;
          p.aiJumpCooldown = 0.42;
          break;
        }
      }
    }

    // 2B. Broken Floe Push Decision (AFTER recovery & dodging! Uses exact same virtual Belly Slide buttons!)
    if (game.pushFloe && rival && rival.alive && p.grounded && !p.ridingFloe && p.dashCdTimer <= 0 && p.aiSkillCooldown <= 0) {
      var floe = game.pushFloe;
      if (Math.abs(p.y - floe.y) <= 4) {
        var rivalOnOrDroppingToFloe = rival.ridingFloe || (
          !rival.grounded && rival.vy >= 0 &&
          rival.x >= floe.x1 - 8 && rival.x <= floe.x2 + 8 &&
          rival.y >= floe.y - 54 && rival.y <= floe.y + 4
        );
        if (rivalOnOrDroppingToFloe) {
          var onLeftReach = p.x < floe.x1 && (floe.x1 - p.x) <= 56 && floe.x1 < floe.maxX1;
          var onRightReach = p.x > floe.x2 && (p.x - floe.x2) <= 56 && floe.x1 > floe.minX1;
          if (onLeftReach || onRightReach) {
            if (Math.random() < react) {
              if (onLeftReach) inp.right = true;
              else inp.left = true;
              inp.downHold = true;
              inp.dashPress = true;
              p.aiSkillCooldown = diff === 'HARD' ? 1.2 : (diff === 'NORMAL' ? 1.8 : 2.6);
              return inp;
            } else {
              p.aiSkillCooldown = 0.55;
            }
          }
        }
      }
    }

    // 3. Pick goal target: Golden Fish Crate > Weapon Crate > Rival
    var targetX = rival ? rival.x : ARENA_CX;
    var targetY = rival ? rival.y : ARENA_CY;
    var chasingCrate = false;

    if (game.crates.length > 0) {
      var bestCrate = null;
      var bestScore = Infinity;
      for (var ci = 0; ci < game.crates.length; ci++) {
        var cr = game.crates[ci];
        if (!cr.golden && p.weaponId !== 0 && (!isFinite(p.ammo) || p.ammo > 2)) continue;
        if (cr.state !== 'landed' && cr.y < 75) continue;
        var cd = Math.hypot(cr.x - p.x, cr.y - p.y) * (cr.golden ? 0.55 : 1.0);
        if (cd < bestScore) {
          bestScore = cd;
          bestCrate = cr;
        }
      }
      if (bestCrate && bestScore < 300) {
        targetX = bestCrate.x;
        targetY = bestCrate.y;
        chasingCrate = true;
      }
    }

    var desiredRange = p.weaponId === 6 ? 70 : (p.weaponId === 3 || p.weaponId === 4 ? 175 : 122);
    var dx = targetX - p.x;
    var dy = targetY - p.y;

    var moveDir = 0;
    if (chasingCrate) {
      if (Math.abs(dx) > 6) moveDir = dx > 0 ? 1 : -1;
    } else if (rival && rival.alive) {
      if (Math.abs(dx) > desiredRange + 18) moveDir = dx > 0 ? 1 : -1;
      else if (Math.abs(dx) < desiredRange - 28 && Math.abs(dy) < 28) moveDir = dx > 0 ? -1 : 1;
      else if (Math.abs(dy) > 32) moveDir = dx > 0 ? 1 : -1;
      else moveDir = p.aiStrafeDir * (Math.random() < 0.45 ? 1 : 0);
    }

    // Edge-safety check: don't walk into side abyss or gap!
    if (p.grounded && moveDir !== 0 && below) {
      var aheadX = p.x + moveDir * 15;
      if (aheadX < below.x1 + 6 || aheadX > below.x2 - 6) {
        var acrossPlat = findPlatformBelow(stage, p.x + moveDir * 72, p.y - 48, true);
        if (acrossPlat && Math.abs(dx) > 42 && p.aiJumpCooldown <= 0 && Math.random() < react) {
          inp.jumpPress = true;
          inp.jumpHold = true;
          p.aiJumpCooldown = 0.44;
        } else {
          moveDir = 0;
        }
      }
    }

    if (moveDir < 0) inp.left = true;
    else if (moveDir > 0) inp.right = true;

    // Vertical navigation
    if (dy < -24 && p.aiJumpCooldown <= 0) {
      if (p.grounded || (p.jumpCount < 2 && p.vy > 10)) {
        inp.jumpPress = true;
        inp.jumpHold = true;
        p.aiJumpCooldown = diff === 'HARD' ? 0.26 : 0.40;
      }
    } else if (dy > 26 && p.grounded && below && below.oneWay && p.aiDropCooldown <= 0) {
      var safeLower = findPlatformBelow(stage, p.x, p.y + 8, true);
      if (safeLower) {
        inp.dropPress = true;
        p.aiDropCooldown = 0.65;
      }
    }

    // Class Skills & Belly Slide!
    if (rival && rival.alive && !chasingCrate && p.aiSkillCooldown <= 0) {
      var rdxS = rival.x - p.x;
      var rdyS = rival.y - p.y;
      var facingRivalS = (rdxS > 0 && p.facing === 1) || (rdxS < 0 && p.facing === -1);
      // Heavy Belly Slam when airborne above rival
      if (p.classId === 'heavy' && !p.grounded && p.dashCdTimer <= 0 && Math.abs(rdxS) < 42 && rdyS > 18 && rdyS < 95 && findPlatformBelow(stage, p.x, p.y, true)) {
        inp.downHold = true;
        inp.dashPress = true;
        p.aiSkillCooldown = 2.4;
        return inp;
      }
      // Agile Frost Snowball when aligned
      if (p.classId === 'agile' && p.skillCdTimer <= 0 && facingRivalS && Math.abs(rdxS) < 165 && Math.abs(rdyS) < 22 && Math.random() < react * 0.4) {
        inp.downHold = true;
        inp.firePress = true;
        p.aiSkillCooldown = 3.2;
        return inp;
      }
      // Universal Belly Slide when on same platform at close-mid range with runway ahead!
      if (p.grounded && below && p.dashCdTimer <= 0 && facingRivalS && Math.abs(rdyS) < 10 && Math.abs(rdxS) > 22 && Math.abs(rdxS) < 76) {
        var slideEndX = p.x + p.facing * 64;
        if (slideEndX > below.x1 + 8 && slideEndX < below.x2 - 8 && Math.random() < react * 0.22) {
          inp.downHold = true;
          inp.dashPress = true;
          p.aiSkillCooldown = 2.6;
          return inp;
        }
      }
    }

    // Combat: align facing & fire!
    if (rival && rival.alive && !chasingCrate) {
      var rdx = rival.x - p.x;
      var rdy = Math.abs(rival.y - p.y);
      var alignedY = rdy < (diff === 'HARD' ? 20 : 16);
      if (alignedY && Math.abs(rdx) < 450) {
        if (rdx > 6 && p.facing === -1 && !inp.left) inp.right = true;
        else if (rdx < -6 && p.facing === 1 && !inp.right) inp.left = true;

        var facingRival = (rdx > 0 && p.facing === 1) || (rdx < 0 && p.facing === -1);
        if (facingRival && p.aiFireCooldown <= 0) {
          if (Math.random() < react) {
            inp.fireHold = true;
            inp.firePress = true;
          }
          p.aiFireCooldown = diff === 'HARD' ? 0.02 : (diff === 'NORMAL' ? 0.10 : 0.26);
        }
      }
    }

    return inp;
  }

  function triggerGaleFlap(p) {
    spawnVfx('gale_gust', p.x, p.y - 10);
    var deflected = false;
    for (var bi = 0; bi < game.bullets.length; bi++) {
      var b = game.bullets[bi];
      if (b.owner === p.slot) continue;
      if (Math.hypot(b.x - p.x, b.y - (p.y - 10)) <= 44) {
        b.vx = -b.vx * 1.18;
        b.vy = -b.vy;
        b.dir = b.vx >= 0 ? 1 : -1;
        b.owner = p.slot;
        b.life = 0;
        deflected = true;
        spawnParticles(b.x, b.y, 7, {
          minSpd: 40, maxSpd: 115, gravity: 60,
          colors: ['#ffffff', PALETTE.cyan, PALETTE.gold]
        });
      }
    }
    if (deflected) {
      audio.galeDeflect();
      spawnBanner('DEFLECT!', p.x, p.y - 30, PALETTE.gold);
      addShake(2.6, 0.12);
    }

    // Nudge close rivals away
    for (var ri = 0; ri < game.players.length; ri++) {
      var other = game.players[ri];
      if (other === p || !other.alive || other.invulnTimer > 0) continue;
      var dx = other.x - p.x;
      var dy = (other.y - 10) - (p.y - 10);
      if (Math.hypot(dx, dy) <= 48) {
        var pushDir = dx >= 0 ? 1 : -1;
        applyKnockbackImpulse(other, p, {
          kb: 135, lift: 58, kbPct: 6, hitstun: 0.16, dir: pushDir, scale: 1.0
        });
        if (!deflected) {
          audio.galeDeflect();
          spawnBanner('GALE PUSH!', other.x, other.y - 26, PALETTE.cyan);
        }
      }
    }
  }

  function triggerBellySlamImpact(p) {
    p.bellySlamming = false;
    audio.bellySlam();
    addShake(6.2, 0.24);
    game.hitstopTimer = Math.max(game.hitstopTimer, 0.055);
    spawnVfx('shockwave', p.x, p.y + 1, { anchorBottom: true });
    spawnParticles(p.x, p.y, 18, {
      angle: -Math.PI / 2, spread: 2.3, minSpd: 55, maxSpd: 175, gravity: 310,
      colors: ['#ffffff', '#99f4ff', '#55eeff', '#ffd655']
    });

    for (var i = 0; i < game.players.length; i++) {
      var rival = game.players[i];
      if (rival === p || !rival.alive || rival.invulnTimer > 0) continue;
      var dx = rival.x - p.x;
      var dy = rival.y - p.y;
      if (Math.abs(dx) <= 66 && Math.abs(dy) <= 30) {
        var pushDir = Math.abs(dx) > 2 ? (dx > 0 ? 1 : -1) : p.facing;
        applyKnockbackImpulse(rival, p, {
          kb: 260, lift: 130, kbPct: 18, hitstun: 0.28, dir: pushDir, scale: 1.0
        });
        spawnVfx('hit_spark', rival.x, rival.y - 10);
        spawnBanner('BELLY SLAM!', rival.x, rival.y - 28, PALETTE.gold);
      }
    }
  }

  function updatePlayer(p, dt, stage, allowControl, visualDt) {
    var vdt = visualDt !== undefined ? visualDt : dt;
    if (!p.alive) {
      if (p.lives > 0 && p.respawnTimer > 0) {
        p.respawnTimer -= dt;
        if (p.respawnTimer <= 0) {
          respawnPlayer(p);
        }
      }
      return;
    }

    // Visual animations & HUD flashes stay locked at native 60fps regardless of Game Speed!
    p.animTime += vdt;
    if (p.fireCdTimer > 0) p.fireCdTimer = Math.max(0, p.fireCdTimer - dt);
    if (p.fireAnimTimer > 0) p.fireAnimTimer = Math.max(0, p.fireAnimTimer - vdt);
    if (p.recoilAnimTimer > 0) p.recoilAnimTimer = Math.max(0, p.recoilAnimTimer - vdt);
    if (p.hitstunTimer > 0) p.hitstunTimer = Math.max(0, p.hitstunTimer - dt);
    if (p.hurtAnimTimer > 0) p.hurtAnimTimer = Math.max(0, p.hurtAnimTimer - vdt);
    if (p.doubleJumpAnimTimer > 0) p.doubleJumpAnimTimer = Math.max(0, p.doubleJumpAnimTimer - vdt);
    if (p.dropThroughTimer > 0) p.dropThroughTimer = Math.max(0, p.dropThroughTimer - dt);
    if (p.stockFlashTimer > 0) p.stockFlashTimer = Math.max(0, p.stockFlashTimer - vdt);
    if (p.dashReadyFlash > 0) p.dashReadyFlash = Math.max(0, p.dashReadyFlash - vdt);
    if (p.skillCdTimer > 0) p.skillCdTimer = Math.max(0, p.skillCdTimer - dt);
    if (p.chillTimer > 0) p.chillTimer = Math.max(0, p.chillTimer - dt);
    if (p.overchargeTimer > 0) p.overchargeTimer = Math.max(0, p.overchargeTimer - dt);
    if (p.honkCdTimer > 0) p.honkCdTimer = Math.max(0, p.honkCdTimer - dt);
    if (p.honkAnimTimer > 0) p.honkAnimTimer = Math.max(0, p.honkAnimTimer - vdt);
    if (p.kbFlashTimer > 0) p.kbFlashTimer = Math.max(0, p.kbFlashTimer - vdt);
    if (p.clutchSaveCd > 0) p.clutchSaveCd = Math.max(0, p.clutchSaveCd - dt);

    if (p.invulnTimer > 0) {
      p.invulnTimer = Math.max(0, p.invulnTimer - dt);
      p.invulnElapsed += dt;
    }

    if (p.dashCdTimer > 0) {
      p.dashCdTimer = Math.max(0, p.dashCdTimer - dt);
      if (p.dashCdTimer === 0) p.dashReadyFlash = 0.25;
    }

    // Golden Overcharge shimmer particles
    if (p.overchargeTimer > 0 && Math.random() < 0.35) {
      spawnParticles(p.x + (Math.random() - 0.5) * 14, p.y - Math.random() * 18, 1, {
        angle: -Math.PI / 2, spread: 1.0, minSpd: 14, maxSpd: 42, gravity: -15,
        colors: ['#ffffff', PALETTE.gold, '#ffaa22'], minLife: 0.16, maxLife: 0.32
      });
    }
    // Chilled frost flakes
    if (p.chillTimer > 0 && Math.random() < 0.28) {
      spawnParticles(p.x + (Math.random() - 0.5) * 12, p.y - Math.random() * 18, 1, {
        angle: Math.PI / 2, spread: 0.8, minSpd: 10, maxSpd: 32, gravity: 40,
        colors: ['#ffffff', '#99f4ff', '#55eeff'], minLife: 0.18, maxLife: 0.34
      });
    }

    var inp = allowControl ? getPlayerControls(p, dt) : {
      left: false, right: false, jumpHold: false, jumpPress: false,
      downHold: false, dropPress: false, fireHold: false, firePress: false,
      dashPress: false, honkPress: false
    };

    // Penguin Honk (E for P1, / or \ for P2)
    if (inp.honkPress && p.honkCdTimer <= 0) {
      p.honkCdTimer = 0.45;
      p.honkAnimTimer = 0.16;
      audio.noot();
      spawnBanner('NOOT!', p.x + p.facing * 4, p.y - 26, p.slot === 0 ? '#ccffff' : '#ffddcc', { duration: 0.72, vy: -34 });
    }

    var moveInput = (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
    if (moveInput !== 0 && p.dashTimer <= 0 && p.slideTimer <= 0 && !p.bellySlamming) {
      p.facing = moveInput;
    }

    if (inp.jumpPress) {
      p.jumpBufferTimer = 0.085;
    } else if (p.jumpBufferTimer > 0) {
      p.jumpBufferTimer = Math.max(0, p.jumpBufferTimer - dt);
    }

    // 1. Universal BELLY SLIDE (Down + Dash while grounded)
    if (inp.downHold && inp.dashPress && p.grounded && p.dashCdTimer <= 0 && p.dashTimer <= 0 && p.slideTimer <= 0 && !p.bellySlamming) {
      var sDir = moveInput !== 0 ? moveInput : p.facing;
      p.slideDir = sDir;
      p.facing = sDir;
      p.slideTimer = 0.26;
      p.slideHitDone = false;
      p.slideStartedOnFloe = !!p.ridingFloe;
      p.slidePushedFloe = false;
      p.dashCdTimer = p.cls.dashCd;
      p.hitstunTimer = 0;
      p.vx = sDir * 295;
      p.vy = 0;
      audio.bellySlide();
      spawnParticles(p.x - sDir * 6, p.y - 2, 10, {
        angle: sDir === 1 ? Math.PI - 0.35 : 0.35,
        spread: 0.75, minSpd: 45, maxSpd: 120, gravity: 210,
        colors: ['#ffffff', '#ccf6ff', '#88ddff']
      });
    }
    // 2. HEAVY Signature: BELLY SLAM (Down + Dash while airborne)
    else if (p.classId === 'heavy' && inp.downHold && inp.dashPress && !p.grounded && p.dashCdTimer <= 0 && p.dashTimer <= 0 && !p.bellySlamming) {
      p.bellySlamming = true;
      p.dashCdTimer = p.cls.dashCd;
      p.hitstunTimer = 0;
      p.dropThroughTimer = 0;
      p.vx *= 0.22;
      p.vy = 340;
      audio.bellySlamDive();
      spawnParticles(p.x, p.y - 10, 8, {
        angle: -Math.PI / 2, spread: 1.1, minSpd: 35, maxSpd: 90, gravity: 50,
        colors: ['#ffffff', PALETTE.gold, PALETTE.cyan]
      });
    }
    // 3. Standard Dash initiation (cancels knockback & hitstun!)
    else if (inp.dashPress && p.dashCdTimer <= 0 && p.dashTimer <= 0 && p.slideTimer <= 0 && !p.bellySlamming) {
      var dDir = moveInput !== 0 ? moveInput : p.facing;
      p.dashDir = dDir;
      p.facing = dDir;
      p.dashTimer = 0.135;
      p.dashCdTimer = p.cls.dashCd;
      p.hitstunTimer = 0;
      p.vx = dDir * 255;
      p.vy = 0;
      p.afterimageTimer = 0;
      audio.dash();
      spawnParticles(p.x, p.y - 10, 7, {
        angle: dDir === 1 ? Math.PI : 0,
        spread: 0.7,
        minSpd: 40,
        maxSpd: 115,
        gravity: 40,
        colors: ['#ffffff', p.slot === 0 ? PALETTE.cyan : PALETTE.coral]
      });
    }

    // Drop-through one-way platform (only if not triggering Belly Slide!)
    if (inp.dropPress && !inp.dashPress && p.grounded && p.dashTimer <= 0 && p.slideTimer <= 0) {
      var standIdx = findPlatformIndexStanding(stage, p);
      if (standIdx >= 0 && stage.platforms[standIdx].oneWay) {
        p.dropThroughTimer = 0.16;
        p.grounded = false;
        p.coyoteTimer = 0;
        p.y += 2;
        p.vy = Math.max(p.vy, 38);
      }
    }

    // Jump & Double Jump (with High Jumper Gale Flap!)
    if (p.jumpBufferTimer > 0 && p.dashTimer <= 0 && !p.bellySlamming) {
      if (p.grounded || p.coyoteTimer > 0) {
        p.slideTimer = 0;
        p.vy = p.cls.jumpVel;
        p.grounded = false;
        p.coyoteTimer = 0;
        p.jumpCount = 1;
        p.jumpBufferTimer = 0;
        audio.jump();
        spawnParticles(p.x, p.y, 5, {
          angle: -Math.PI / 2, spread: 1.5, minSpd: 20, maxSpd: 60,
          colors: ['#ffffff', '#cceeff']
        });
      } else if (p.jumpCount < 2) {
        var djMult = p.classId === 'high-jumper' ? 0.99 : 0.95;
        p.vy = p.cls.jumpVel * djMult;
        p.jumpCount = 2;
        p.jumpBufferTimer = 0;
        p.doubleJumpAnimTimer = 0.34;
        audio.doubleJump();
        if (p.classId === 'high-jumper') {
          triggerGaleFlap(p);
        } else {
          spawnVfx('double_jump_ring', p.x, p.y + 1);
        }
      }
    }

    var gravScale = game.lowGravityTimer > 0 ? 0.52 : 1.0;
    var effGravity = GRAVITY * gravScale;
    p.gliding = false;

    // Stage 3 (Aurora Tower) Gimmick: Center Thermal Updraft lifts airborne penguins!
    if (stage.id === 'layers' && !p.grounded && !p.bellySlamming && p.x >= ARENA_CX - 30 && p.x <= ARENA_CX + 30 && p.y >= 94 && p.y <= 258) {
      p.vy = Math.max(-185, p.vy - 245 * dt);
    }

    // Horizontal & Vertical Integration
    if (p.slideTimer > 0) {
      p.slideTimer -= dt;
      p.vx = p.slideDir * 295;
      if (!p.grounded) {
        p.vy = Math.min(MAX_FALL, p.vy + effGravity * dt);
      } else {
        p.vy = 0;
      }
      // Snow spray during belly slide!
      if (Math.random() < 0.72) {
        spawnParticles(p.x - p.slideDir * 8, p.y - 2, 2, {
          angle: p.slideDir === 1 ? Math.PI - 0.45 : 0.45,
          spread: 0.65, minSpd: 35, maxSpd: 95, gravity: 210,
          colors: ['#ffffff', '#ccf6ff', '#88ddff']
        });
      }
      // Bowl into rival!
      if (!p.slideHitDone) {
        for (var si = 0; si < game.players.length; si++) {
          var rival = game.players[si];
          if (rival === p || !rival.alive || rival.invulnTimer > 0) continue;
          if (Math.abs(rival.x - p.x) < 16 && Math.abs(rival.y - p.y) < 15) {
            p.slideHitDone = true;
            applyKnockbackImpulse(rival, p, {
              kb: 240, lift: 120, kbPct: 14, hitstun: 0.26, dir: p.slideDir, scale: 1.0
            });
            game.hitstopTimer = Math.max(game.hitstopTimer, 0.055);
            addShake(4.8, 0.18);
            audio.hit(true);
            spawnVfx('hit_spark', rival.x, rival.y - 8, { flip: p.slideDir === -1 });
            spawnBanner('BELLY BOWL!', rival.x, rival.y - 28, PALETTE.gold);
            if (game.matchStats) game.matchStats.skills++;
            break;
          }
        }
      }
      // Belly-Slide Curling Kick on Explosive Cryo-Barrels!
      if (game.barrels) {
        for (var bki = 0; bki < game.barrels.length; bki++) {
          var bk = game.barrels[bki];
          if (bk.exploded) continue;
          if (Math.abs(bk.x - p.x) < 15 && Math.abs(bk.y - p.y) < 16) {
            bk.vx = p.slideDir * 225;
            bk.vy = -48;
            bk.kickedBy = p.slot;
            bk.grounded = false;
            audio.hit(false);
            spawnParticles(bk.x, bk.y - 6, 8, {
              minSpd: 35, maxSpd: 105, gravity: 180,
              colors: ['#ffffff', PALETTE.gold, '#ff6644']
            });
            spawnBanner('BARREL KICK!', bk.x, bk.y - 24, '#ff7755');
            if (game.matchStats) game.matchStats.skills++;
          }
        }
      }
      if (p.slideTimer <= 0) {
        p.vx = p.slideDir * p.cls.speed * 0.85;
      }
    } else if (p.bellySlamming) {
      p.vy = 340;
      p.vx *= Math.pow(0.92, dt * 60);
      if (Math.random() < 0.65) {
        spawnParticles(p.x + (Math.random() - 0.5) * 10, p.y - 12, 1, {
          angle: -Math.PI / 2, spread: 0.4, minSpd: 30, maxSpd: 75, gravity: 20,
          colors: ['#ffffff', PALETTE.cyan, PALETTE.gold]
        });
      }
    } else if (p.dashTimer > 0) {
      p.dashTimer -= dt;
      p.vx = p.dashDir * 255;
      p.vy = 0;
      p.afterimageTimer -= dt;
      if (p.afterimageTimer <= 0) {
        p.afterimageTimer = 0.028;
        game.afterimages.push({
          classId: p.classId,
          team: p.team,
          x: p.x,
          y: p.y,
          facing: p.facing,
          timer: 0,
          duration: 0.16
        });
      }
      if (p.dashTimer <= 0) {
        p.vx = p.dashDir * p.cls.speed * 0.92;
      }
    } else {
      // Chill slows speed to 0.65x!
      var speedMult = p.chillTimer > 0 ? 0.65 : 1.0;
      var maxSpeed = p.cls.speed * speedMult;
      var accel, drag;
      if (p.grounded) {
        // Stage 2 (Broken Floe) Gimmick: Center ice floes marked slippery have glacial low friction!
        var standPlatIdx = findPlatformIndexStanding(stage, p);
        var onSlipperyIce = standPlatIdx >= 0 && !!(stage.platforms[standPlatIdx] && stage.platforms[standPlatIdx].slippery);
        if (p.hitstunTimer > 0) {
          accel = 320;
          drag = onSlipperyIce ? 115 : 250;
        } else if (onSlipperyIce) {
          accel = 720;
          drag = 260;
        } else {
          accel = 1080 * speedMult;
          drag = game.blizzardTimer > 0 ? 640 : 900;
        }
      } else {
        accel = (p.hitstunTimer > 0 ? 350 : 640) * speedMult;
        drag = 70;
      }

      if (moveInput !== 0) {
        var targetVx = moveInput * maxSpeed;
        if (moveInput > 0) {
          if (p.vx < targetVx) p.vx = Math.min(targetVx, p.vx + accel * dt);
          else p.vx = Math.max(targetVx, p.vx - drag * dt);
        } else {
          if (p.vx > targetVx) p.vx = Math.max(targetVx, p.vx - accel * dt);
          else p.vx = Math.min(targetVx, p.vx + drag * dt);
        }
      } else {
        if (p.vx > 0) p.vx = Math.max(0, p.vx - drag * dt);
        else if (p.vx < 0) p.vx = Math.min(0, p.vx + drag * dt);
      }

      // Blizzard Gust wind push (±105 px/s²!)
      if (game.blizzardTimer > 0) {
        p.vx += game.windDir * 105 * (p.grounded ? 0.65 : 1.0) * dt;
      }

      // Parabolic knockback air-drag: blasted penguins arc out over the HUGE side gaps & visibly FALL DOWN into the sea instead of clipping off the edge!
      if (!p.grounded && Math.abs(p.vx) > maxSpeed * 1.22) {
        p.vx *= Math.pow(0.22, dt);
      }

      // Gravity + High Jumper Wing Glide (maxFall = 90!)
      p.vy += effGravity * dt;
      var isGlide = (p.classId === 'high-jumper' && inp.jumpHold && p.vy > 0 && !p.grounded);
      p.gliding = isGlide;
      var fallCap = isGlide ? p.cls.glideMaxFall : (MAX_FALL * (game.lowGravityTimer > 0 ? 0.78 : 1.0));
      if (p.vy > fallCap) p.vy = fallCap;
      if (isGlide && Math.random() < 0.22) {
        spawnParticles(p.x + (Math.random() - 0.5) * 14, p.y - 8, 1, {
          angle: -Math.PI / 2, spread: 1.0, minSpd: 10, maxSpd: 26, gravity: 15,
          colors: ['#ffffff', '#aaeeff'], minLife: 0.14, maxLife: 0.26
        });
      }
    }

    var prevX = p.x;
    var prevY = p.y;
    var prevVy = p.vy;
    var wasGrounded = p.grounded;
    p.framePrevX = prevX;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.grounded = false;
    p.ridingFloe = false;

    // Track off-stage danger for CLUTCH SAVE callout!
    if (!wasGrounded && (p.y > 256 || p.x < 164 || p.x > WORLD_W - 164)) {
      p.wasOffstageDanger = true;
    }

    // Platform top collision sweep (respecting Cracking Ice broken state & ZERO side walls!)
    if (p.vy >= 0) {
      var footHalf = 5;
      for (var j = 0; j < stage.platforms.length; j++) {
        if (!isPlatformSolid(j)) continue;
        var plat = stage.platforms[j];
        if (plat.oneWay && p.dropThroughTimer > 0 && !p.bellySlamming) continue;
        if (p.x + footHalf >= plat.x1 && p.x - footHalf <= plat.x2) {
          if (prevY <= plat.y + 4 && p.y >= plat.y) {
            p.y = plat.y;
            p.vy = 0;
            p.grounded = true;
            p.jumpCount = 0;
            p.coyoteTimer = 0.08;
            if (p.bellySlamming) {
              triggerBellySlamImpact(p);
            } else if (!wasGrounded && prevVy > 115) {
              spawnParticles(p.x, p.y, 4, {
                angle: -Math.PI / 2, spread: 1.8, minSpd: 18, maxSpd: 52,
                colors: ['#ffffff', '#cceeff']
              });
            }
            if (p.wasOffstageDanger) {
              p.wasOffstageDanger = false;
              if (p.clutchSaveCd <= 0) {
                p.clutchSaveCd = 3.5;
                spawnBanner('CLUTCH SAVE!', p.x, p.y - 28, p.slot === 0 ? PALETTE.cyan : PALETTE.coral);
              }
            }
            break;
          }
        }
      }

      // Movable Push Floe top landing (Broken Floe only, Penguins only — skip top-snap while actively side-pushing!)
      if (!p.grounded && game.pushFloe) {
        var fl = game.pushFloe;
        var approachingFloeSide = p.slideTimer > 0 && !p.slideStartedOnFloe && !p.slidePushedFloe && (
          (p.slideDir === 1 && prevX <= fl.x1 + 2) ||
          (p.slideDir === -1 && prevX >= fl.x2 - 2)
        );
        if (!approachingFloeSide && p.x + footHalf >= fl.x1 && p.x - footHalf <= fl.x2) {
          if (prevY <= fl.y + 4 && p.y >= fl.y) {
            p.y = fl.y;
            p.vy = 0;
            p.grounded = true;
            p.ridingFloe = true;
            p.jumpCount = 0;
            p.coyoteTimer = 0.08;
            if (p.bellySlamming) {
              triggerBellySlamImpact(p);
            } else if (!wasGrounded && prevVy > 115) {
              spawnParticles(p.x, p.y, 4, {
                angle: -Math.PI / 2, spread: 1.8, minSpd: 18, maxSpd: 52,
                colors: ['#ffffff', '#cceeff']
              });
            }
            if (p.wasOffstageDanger) {
              p.wasOffstageDanger = false;
              if (p.clutchSaveCd <= 0) {
                p.clutchSaveCd = 3.5;
                spawnBanner('CLUTCH SAVE!', p.x, p.y - 28, p.slot === 0 ? PALETTE.cyan : PALETTE.coral);
              }
            }
          }
        }
      }
    }

    if (!p.grounded) {
      if (wasGrounded && p.vy >= 0) p.coyoteTimer = 0.08;
      else if (p.coyoteTimer > 0) p.coyoteTimer = Math.max(0, p.coyoteTimer - dt);
    }

    // Agile Frost Snowball (Down + Fire) vs Primary Weapon Fire
    if (allowControl && (p.isCpu || game.resumeGraceTimer <= 0)) {
      if (p.classId === 'agile' && inp.downHold && inp.firePress && p.skillCdTimer <= 0) {
        fireSnowball(p);
      } else if (inp.fireHold) {
        fireWeapon(p);
      }
    }

    // Determine animation state (including brand-new 'slide' state!)
    var nextState = 'idle';
    if (p.slideTimer > 0) nextState = 'slide';
    else if (p.hurtAnimTimer > 0) nextState = 'hurt';
    else if (p.bellySlamming) nextState = 'fall';
    else if (p.dashTimer > 0) nextState = 'dash';
    else if ((p.doubleJumpAnimTimer > 0 || p.gliding) && !p.grounded) nextState = 'double_jump';
    else if (p.fireAnimTimer > 0) nextState = 'fire';
    else if (!p.grounded) nextState = p.vy < 0 ? 'jump' : 'fall';
    else if (Math.abs(p.vx) > 14) nextState = 'run';
    else nextState = 'idle';

    if (nextState !== p.animState) {
      p.animState = nextState;
      p.animTime = 0;
    }

    // Wide Open Side Gaps & Sea Blast Zone Ring-Out Checks (ZERO side walls!)
    if (p.y > BLAST_BOTTOM || p.x < BLAST_LEFT || p.x > BLAST_RIGHT) {
      handleRingOut(p);
    }
  }

  // =========================================================================
  // 8. DYNAMIC CAMERA & FIXED 60 HZ SIMULATION
  // =========================================================================
  function updateCamera(dt) {
    var tx = ARENA_CX;
    var ty = ARENA_CY;
    var tz = 0.66;

    if (game.finalKoTimer > 0) {
      // Dramatic zoom toward Final-KO splash / fall!
      tx = game.finalKoFocus.x * 0.60 + ARENA_CX * 0.40;
      ty = game.finalKoFocus.y * 0.55 + ARENA_CY * 0.45;
      tz = 0.88;
    } else if (game.screen === 'COUNTDOWN') {
      tx = ARENA_CX;
      ty = ARENA_CY;
      tz = 0.66;
    } else {
      var alive = [];
      for (var i = 0; i < game.players.length; i++) {
        if (game.players[i].alive) alive.push(game.players[i]);
      }
      if (alive.length >= 2) {
        var minX = Math.min(alive[0].x, alive[1].x);
        var maxX = Math.max(alive[0].x, alive[1].x);
        var minY = Math.min(alive[0].y - 16, alive[1].y - 16);
        var maxY = Math.max(alive[0].y, alive[1].y);

        // Keep wide side gaps visible so players always see the drop-off AND falling penguins!
        var anyFalling = alive[0].y > 246 || alive[1].y > 246 || minX < 172 || maxX > 488;
        if (anyFalling) {
          maxY = Math.max(maxY, SEA_Y - 4);
        }

        // Include leaping Orca gently if active so it stays well framed!
        if (game.orca && game.orca.phase === 'leap') {
          minX = Math.min(minX, game.orca.x - 26);
          maxX = Math.max(maxX, game.orca.x + 26);
          minY = Math.min(minY, game.orca.y - 14);
        }

        var midX = (minX + maxX) * 0.5;
        var midY = (minY + maxY) * 0.5 - 6;
        tx = midX * 0.84 + ARENA_CX * 0.16;
        ty = midY * 0.74 + ARENA_CY * 0.26;

        // Generous horizontal padding so both huge open side gaps remain clearly visible!
        var spanX = (maxX - minX) + 235;
        var spanY = (maxY - minY) + 138;
        tz = Math.min(W / spanX, H / spanY);
      } else if (alive.length === 1) {
        tx = alive[0].x * 0.48 + ARENA_CX * 0.52;
        ty = (alive[0].y - 10) * 0.45 + ARENA_CY * 0.55;
        tz = 0.68;
      }
    }

    tz = Math.max(0.54, Math.min(1.02, tz));
    var halfViewW = (W / tz) * 0.5;
    var halfViewH = (H / tz) * 0.5;
    var minCamX = Math.min(ARENA_CX, halfViewW - 88);
    var maxCamX = Math.max(ARENA_CX, WORLD_W - halfViewW + 88);
    var minCamY = Math.min(ARENA_CY, Math.max(106, halfViewH - 12));
    var maxCamY = Math.max(ARENA_CY, Math.min(226, WORLD_H - halfViewH + 14));
    tx = Math.max(minCamX, Math.min(maxCamX, tx));
    ty = Math.max(minCamY, Math.min(maxCamY, ty));

    var smooth = 1 - Math.exp(-5.8 * dt);
    game.cam.x += (tx - game.cam.x) * smooth;
    game.cam.y += (ty - game.cam.y) * smooth;
    game.cam.zoom += (tz - game.cam.zoom) * smooth;
  }

  function spawnBarrel(stage) {
    if (!game.barrels || game.barrels.length >= 3) return;
    var valid = [];
    for (var i = 0; i < stage.platforms.length; i++) {
      if (isPlatformSolid(i)) valid.push(i);
    }
    if (!valid.length) return;
    var pidx = valid[Math.floor(Math.random() * valid.length)];
    var pl = stage.platforms[pidx];
    var bx = pl.x1 + 14 + Math.random() * Math.max(8, (pl.x2 - pl.x1) - 28);
    game.barrels.push({
      x: bx, y: 26, vx: 0, vy: 40,
      grounded: false, ignited: false, fuseTimer: 0,
      ignitedBy: -1, kickedBy: -1, exploded: false, life: 0
    });
  }

  function detonateBarrel(br, ownerSlot) {
    if (br.exploded) return;
    br.exploded = true;
    if (game.matchStats) game.matchStats.barrels++;
    spawnVfx('explosion', br.x, br.y - 8);
    addShake(6.5, 0.28);
    game.hitstopTimer = Math.max(game.hitstopTimer, 0.06);
    audio.explosion();
    spawnParticles(br.x, br.y - 8, 22, {
      minSpd: 60, maxSpd: 210, gravity: 240,
      colors: ['#ffffff', PALETTE.gold, '#ff6644', '#55eeff']
    });
    spawnBanner('BARREL BOOM!', br.x, br.y - 26, '#ff6644');
    var radius = 62;
    for (var i = 0; i < game.players.length; i++) {
      var p = game.players[i];
      if (!p.alive || p.invulnTimer > 0) continue;
      var dx = p.x - br.x;
      var dy = (p.y - 10) - (br.y - 8);
      var dist = Math.hypot(dx, dy);
      if (dist <= radius) {
        var falloff = Math.max(0.45, 1 - dist / (radius * 1.15));
        var dir = dx >= 0 ? 1 : -1;
        applyKnockbackImpulse(p, ownerSlot >= 0 ? game.players[ownerSlot] : null, {
          kb: 330 * falloff, lift: 155 * falloff, kbPct: Math.round(24 * falloff),
          hitstun: 0.28, dir: dir, scale: 1.0
        });
      }
    }
    // Chain-detonate nearby Cryo-Barrels!
    for (var j = 0; j < game.barrels.length; j++) {
      var other = game.barrels[j];
      if (other === br || other.exploded) continue;
      if (Math.hypot(other.x - br.x, other.y - br.y) <= radius) {
        other.ignited = true;
        other.fuseTimer = Math.min(other.fuseTimer || 0.14, 0.14);
        other.ignitedBy = ownerSlot;
      }
    }
  }

  function updateBarrels(dt, stage) {
    if (!game.barrels) return;
    if (settings.surprises) {
      game.barrelSpawnTimer -= dt * (game.suddenDeath ? 1.5 : 1.0);
      if (game.barrelSpawnTimer <= 0) {
        spawnBarrel(stage);
        game.barrelSpawnTimer = settings.chaosMode === 'HIGH' ? (6.5 + Math.random() * 3.0) : (10.5 + Math.random() * 4.0);
      }
    }
    for (var i = game.barrels.length - 1; i >= 0; i--) {
      var br = game.barrels[i];
      br.life += dt;
      if (br.exploded || br.life > 24 || br.y > BLAST_BOTTOM + 12 || br.x < BLAST_LEFT - 20 || br.x > BLAST_RIGHT + 20) {
        game.barrels.splice(i, 1);
        continue;
      }
      if (br.ignited) {
        br.fuseTimer -= dt;
        if (br.fuseTimer <= 0) {
          detonateBarrel(br, br.ignitedBy);
          game.barrels.splice(i, 1);
          continue;
        }
      }
      var prevY = br.y;
      br.vy = Math.min(260, br.vy + GRAVITY * 0.85 * dt);
      if (br.grounded) {
        br.vx *= Math.pow(0.28, dt);
        if (Math.abs(br.vx) < 4) br.vx = 0;
      }
      br.x += br.vx * dt;
      br.y += br.vy * dt;
      br.grounded = false;
      if (br.vy >= 0) {
        for (var pi = 0; pi < stage.platforms.length; pi++) {
          if (!isPlatformSolid(pi)) continue;
          var pl = stage.platforms[pi];
          if (br.x >= pl.x1 + 3 && br.x <= pl.x2 - 3 && prevY <= pl.y + 3 && br.y >= pl.y) {
            br.y = pl.y;
            br.vy = 0;
            br.grounded = true;
            break;
          }
        }
      }
      // Fast-sliding kicked barrel explodes on rival impact!
      if (Math.abs(br.vx) > 65) {
        for (var ti = 0; ti < game.players.length; ti++) {
          var target = game.players[ti];
          if (!target.alive || target.invulnTimer > 0 || target.slot === br.kickedBy) continue;
          if (Math.abs(target.x - br.x) < 14 && Math.abs(target.y - br.y) < 15) {
            detonateBarrel(br, br.kickedBy);
            game.barrels.splice(i, 1);
            break;
          }
        }
      }
    }
  }

  // Symmetrical Movable Ice Floe simulation (Broken Floe center channel, Penguins ONLY!)
  function updatePushFloe(physDt, visualDt) {
    var floe = game.pushFloe;
    if (!floe) return;

    if (floe.flashTimer > 0) {
      floe.flashTimer = Math.max(0, floe.flashTimer - visualDt);
    }

    // 1. Evaluate swept slide-head collisions from BOTH players symmetrically BEFORE moving floe!
    var pushes = [];
    for (var i = 0; i < game.players.length; i++) {
      var p = game.players[i];
      if (!p.alive || p.slideTimer <= 0 || p.slideStartedOnFloe || p.slidePushedFloe) continue;
      if (p.y < floe.y - 3 || p.y > floe.y + 22) continue;
      var headReach = p.cls.halfW + 4;
      var prevHeadX = p.framePrevX + p.slideDir * headReach;
      var currHeadX = p.x + p.slideDir * headReach;
      if (p.slideDir === 1 && p.framePrevX <= floe.x1 + 2 && Math.max(prevHeadX, currHeadX) >= floe.x1 - 2) {
        pushes.push({ player: p, dir: 1, hitX: floe.x1 });
      } else if (p.slideDir === -1 && p.framePrevX >= floe.x2 - 2 && Math.min(prevHeadX, currHeadX) <= floe.x2 + 2) {
        pushes.push({ player: p, dir: -1, hitX: floe.x2 });
      }
    }

    // 2. Resolve net force symmetrically (opposing simultaneous hits cancel; counter-hit reverses!)
    if (pushes.length > 0) {
      var netDir = 0;
      for (var k = 0; k < pushes.length; k++) {
        var hit = pushes[k];
        var pl = hit.player;
        netDir += hit.dir;
        pl.slidePushedFloe = true;
        pl.slideTimer = 0;
        if (hit.dir === 1) {
          pl.x = Math.min(pl.x, floe.x1 - pl.cls.halfW - 1);
        } else {
          pl.x = Math.max(pl.x, floe.x2 + pl.cls.halfW + 1);
        }
        pl.vx = -hit.dir * 68;
        if (!pl.grounded) {
          pl.vy = Math.min(pl.vy, -86);
        }
        // Snow spray erupts directly from the struck side edge!
        spawnParticles(hit.hitX, floe.y + 4, 14, {
          angle: hit.dir === 1 ? (-Math.PI * 0.72) : (-Math.PI * 0.28),
          spread: 0.95,
          minSpd: 40,
          maxSpd: 135,
          gravity: 250,
          colors: ['#ffffff', '#ccf6ff', '#88e4ff', PALETTE.gold]
        });
        if (game.matchStats) game.matchStats.skills++;
      }

      audio.floeScrape();
      floe.scrapeSoundCount++;
      floe.pushCount++;
      addShake(2.6, 0.12);

      if (netDir === 0) {
        // Simultaneous opposing pushes cancel cleanly regardless of P1/P2 slot order!
        floe.dir = 0;
        floe.vx = 0;
        floe.lastPusher = -1;
        floe.flashSide = 0;
        floe.flashTimer = 0.26;
      } else {
        var pushDir = netDir > 0 ? 1 : -1;
        floe.dir = pushDir;
        floe.vx = pushDir * floe.speed;
        floe.lastPusher = pushes[0].player.slot;
        floe.flashSide = -pushDir; // Struck side flashes!
        floe.flashTimer = 0.28;
      }
    }

    // 3. Advance floe ONCE & carry all standing passengers by exact deltaX!
    var oldX1 = floe.x1;
    if (floe.dir !== 0) {
      var nextX1 = floe.x1 + floe.vx * physDt;
      if (nextX1 <= floe.minX1) {
        nextX1 = floe.minX1;
        floe.dir = 0;
        floe.vx = 0;
        if (oldX1 > floe.minX1) {
          spawnParticles(floe.minX1, floe.y + 4, 7, {
            angle: -Math.PI * 0.35, spread: 0.9, minSpd: 25, maxSpd: 75, gravity: 210,
            colors: ['#ffffff', '#ccf6ff', '#88e4ff']
          });
        }
      } else if (nextX1 >= floe.maxX1) {
        nextX1 = floe.maxX1;
        floe.dir = 0;
        floe.vx = 0;
        if (oldX1 < floe.maxX1) {
          spawnParticles(floe.maxX1 + floe.w, floe.y + 4, 7, {
            angle: -Math.PI * 0.65, spread: 0.9, minSpd: 25, maxSpd: 75, gravity: 210,
            colors: ['#ffffff', '#ccf6ff', '#88e4ff']
          });
        }
      }
      floe.x1 = nextX1;
      floe.x2 = floe.x1 + floe.w;
      floe.x = floe.x1 + floe.w * 0.5;
    }

    var deltaX = floe.x1 - oldX1;
    if (deltaX !== 0) {
      for (var r = 0; r < game.players.length; r++) {
        var rider = game.players[r];
        if (rider.alive && rider.grounded && rider.ridingFloe) {
          rider.x += deltaX;
        }
      }
      // Subtle snow-wake spray underneath sliding ice floe
      if (Math.random() < 0.55) {
        var wakeX = deltaX > 0 ? floe.x1 : floe.x2;
        spawnParticles(wakeX, floe.y + 11, 1, {
          angle: deltaX > 0 ? Math.PI - 0.5 : 0.5,
          spread: 0.6, minSpd: 18, maxSpd: 55, gravity: 180,
          colors: ['#ffffff', '#99f4ff']
        });
      }
    }
  }

  function updateMatch(dt) {
    var stage = STAGE_MAP[game.stageId] || STAGES[0];
    var simDt = dt * getGameSpeed();

    if (game.shakeTime > 0) {
      game.shakeTime = Math.max(0, game.shakeTime - dt);
      if (game.shakeTime === 0) game.shakeMag = 0;
    }

    // Final-Kill Slow-Motion (0.25x for 0.55s + FINAL KO! flash)
    if (game.finalKoTimer > 0) {
      game.finalKoTimer -= dt;
      if (game.finalKoFlash > 0) game.finalKoFlash = Math.max(0, game.finalKoFlash - dt);
      var slowDt = simDt * 0.28;
      updateVfxAndParticles(slowDt);
      updateSurprises(slowDt, stage);
      for (var fp = 0; fp < game.players.length; fp++) {
        if (game.players[fp].alive) {
          updatePlayer(game.players[fp], slowDt, stage, false, slowDt);
        }
      }
      updatePushFloe(slowDt, slowDt);
      updateCamera(dt);
      if (game.finalKoTimer <= 0) {
        enterResultScreen();
      }
      return;
    }

    // Keep ALL VFX strips, particles, casings, afterimages & banners at FULL 60fps native dt!
    // (Game Speed ONLY adjusts gameplay physics pace — ZERO impact on visual framerate!)
    updateVfxAndParticles(dt);

    if (game.hitstopTimer > 0) {
      game.hitstopTimer = Math.max(0, game.hitstopTimer - dt);
      updateCamera(dt);
      return;
    }

    if (game.screen === 'COUNTDOWN') {
      game.countdownTimer -= dt;
      var newStep = Math.ceil(game.countdownTimer / 0.8);
      if (newStep < game.countdownStep && newStep >= 1) {
        game.countdownStep = newStep;
        audio.countdown(newStep);
      }
      for (var ci = 0; ci < game.players.length; ci++) {
        game.players[ci].animTime += dt;
      }
      updateCamera(dt);
      if (game.countdownTimer <= 0) {
        game.screen = 'PLAYING';
        game.goBannerTimer = 0.55;
        audio.countdown(0);
      }
      return;
    }

    if (game.goBannerTimer > 0) {
      game.goBannerTimer = Math.max(0, game.goBannerTimer - dt);
    }
    if (game.resumeGraceTimer > 0) {
      game.resumeGraceTimer = Math.max(0, game.resumeGraceTimer - dt);
    }

    // Update Polar Surprise events (physics at Game Speed!)
    updateSurprises(simDt, stage);

    // Update players: physics at Game Speed (simDt), sprite animations & flashes at FULL 60fps (dt)!
    for (var pi = 0; pi < game.players.length; pi++) {
      updatePlayer(game.players[pi], simDt, stage, true, dt);
    }

    // Update Broken Floe movable ice raft symmetrically AFTER both players move!
    updatePushFloe(simDt, dt);

    // Update camera smoothly at native 60fps time
    updateCamera(dt);

    // If a Ring-Out just triggered Final-KO slow-mo, return cleanly
    if (game.finalKoTimer > 0) return;

    // Update bullets & snowballs (scaled by Game Speed!)
    var shotgunHitsThisTick = [0, 0];
    for (var bi = game.bullets.length - 1; bi >= 0; bi--) {
      var b = game.bullets[bi];
      var w = b.snowball ? null : WEAPONS[b.weaponId];
      b.life += simDt;

      // Blizzard wind pushes projectiles too!
      if (game.blizzardTimer > 0) {
        b.vx += game.windDir * 105 * simDt;
      }

      if (b.snowball) {
        b.vy += (b.gravity || 165) * simDt;
      } else if (w.rocket) {
        var curSpd = Math.hypot(b.vx, b.vy);
        if (curSpd < w.maxSpeed) {
          var nextSpd = Math.min(w.maxSpeed, curSpd + 175 * simDt);
          b.vx = (b.vx / (curSpd || 1)) * nextSpd;
        }
        b.smokeTimer -= simDt;
        if (b.smokeTimer <= 0) {
          b.smokeTimer = 0.030;
          spawnParticles(b.x - b.dir * 4, b.y, 1, {
            minSpd: 5, maxSpd: 18, gravity: -15, size: 2,
            colors: ['#cbd8e8', '#8899bb', '#ffaa44'],
            minLife: 0.16, maxLife: 0.28
          });
        }
      }

      b.x += b.vx * simDt;
      b.y += b.vy * simDt;

      var remove = false;
      if (b.life >= b.maxLife || b.x < -55 || b.x > WORLD_W + 55 || b.y < -65 || b.y > WORLD_H + 55) {
        if (w && w.rocket && b.life >= b.maxLife) triggerRocketExplosion(b);
        remove = true;
      }

      if (!remove) {
        for (var ti = 0; ti < game.players.length; ti++) {
          var target = game.players[ti];
          if (target.slot === b.owner || !target.alive || target.invulnTimer > 0) continue;
          var tHeight = getPlayerHeight(target);
          if (
            b.x >= target.x - target.cls.halfW - 2 &&
            b.x <= target.x + target.cls.halfW + 2 &&
            b.y >= target.y - tHeight - 1 &&
            b.y <= target.y + 1
          ) {
            if (b.snowball) {
              var sDir = b.vx >= 0 ? 1 : -1;
              applyKnockbackImpulse(target, game.players[b.owner], {
                kb: 115, lift: 46, kbPct: 10, hitstun: 0.18, dir: sDir, scale: 1.0
              });
              target.chillTimer = 1.8;
              audio.snowballChill();
              spawnParticles(b.x, b.y, 12, {
                minSpd: 35, maxSpd: 120, gravity: 140,
                colors: ['#ffffff', '#99f4ff', '#55eeff']
              });
              spawnBanner('CHILLED!', target.x, target.y - 26, '#99f4ff');
            } else if (w.rocket) {
              triggerRocketExplosion(b);
            } else {
              var bDir = b.vx >= 0 ? 1 : -1;
              var wasPellet = !!b.pelletGroup;
              applyWeaponHit(target, game.players[b.owner], w, bDir, b.x, b.y, 1.0);
              if (wasPellet) {
                shotgunHitsThisTick[target.slot]++;
                if (shotgunHitsThisTick[target.slot] >= 2) {
                  game.hitstopTimer = Math.max(game.hitstopTimer, w.hitstop || 0.048);
                }
              }
            }
            remove = true;
            break;
          }
        }
      }

      // Check bullet hit against Explosive Cryo-Barrels!
      if (!remove && game.barrels && game.barrels.length > 0) {
        for (var bri = 0; bri < game.barrels.length; bri++) {
          var br = game.barrels[bri];
          if (br.exploded) continue;
          if (b.x >= br.x - 8 && b.x <= br.x + 8 && b.y >= br.y - 16 && b.y <= br.y + 1) {
            var instant = (w && (w.rocket || w.knockback >= 200 || b.pelletGroup));
            if (instant || br.ignited) {
              detonateBarrel(br, b.owner);
            } else {
              br.ignited = true;
              br.fuseTimer = 0.22;
              br.ignitedBy = b.owner;
              br.vx += (b.vx >= 0 ? 1 : -1) * 45;
              audio.hit(false);
              spawnVfx('hit_spark', b.x, b.y);
            }
            remove = true;
            break;
          }
        }
      }

      if (remove) game.bullets.splice(bi, 1);
    }

    // Update Explosive Cryo-Barrels (spawn, slide, collide, detonate!)
    updateBarrels(simDt, stage);

    // Track peak knockback % for match highlight stats
    if (game.matchStats) {
      for (var msi = 0; msi < game.players.length; msi++) {
        if (game.players[msi].kbPct > game.matchStats.maxKb) {
          game.matchStats.maxKb = game.players[msi].kbPct;
        }
      }
    }

    // Update crates (brisk drop rate + Golden Fish Crates + Sudden Death boost!)
    game.crateSpawnTimer -= simDt * (game.suddenDeath ? 1.55 : 1.0);
    if (game.crateSpawnTimer <= 0) {
      spawnCrate(false);
      game.crateSpawnTimer = nextCrateDelay();
    }

    for (var cri = game.crates.length - 1; cri >= 0; cri--) {
      var cr = game.crates[cri];
      cr.timer += dt;
      cr.life += simDt;
      if (cr.state === 'parachute') {
        var prevCy = cr.y;
        cr.y += (cr.golden ? 40 : 42) * simDt;
        if (game.blizzardTimer > 0) {
          cr.baseX = Math.max(176, Math.min(WORLD_W - 176, cr.baseX + game.windDir * 24 * simDt));
        }
        cr.x = cr.baseX + Math.sin(cr.timer * 3.2 + cr.swayPhase) * 6;
        if (cr.golden && Math.random() < 0.35) {
          spawnParticles(cr.x + (Math.random() - 0.5) * 12, cr.y - 10, 1, {
            minSpd: 8, maxSpd: 26, gravity: 15, colors: ['#ffffff', PALETTE.gold, '#ffaa22'],
            minLife: 0.16, maxLife: 0.34
          });
        }
        for (var pli = 0; pli < stage.platforms.length; pli++) {
          if (!isPlatformSolid(pli)) continue;
          var pl = stage.platforms[pli];
          if (cr.x >= pl.x1 + 5 && cr.x <= pl.x2 - 5 && prevCy <= pl.y + 3 && cr.y >= pl.y) {
            cr.y = pl.y;
            cr.state = 'landed';
            cr.platformIdx = pli;
            audio.crateLand();
            spawnParticles(cr.x, cr.y, cr.golden ? 12 : 6, {
              angle: -Math.PI / 2, spread: 1.8, minSpd: 20, maxSpd: 65,
              colors: cr.golden ? ['#ffffff', PALETTE.gold, '#ffaa22'] : ['#ffffff', '#cceeff', PALETTE.gold]
            });
            break;
          }
        }
        if (cr.y > WORLD_H + 20) {
          game.crates.splice(cri, 1);
          continue;
        }
      } else if (cr.golden && Math.random() < 0.25) {
        spawnParticles(cr.x + (Math.random() - 0.5) * 14, cr.y - 8, 1, {
          angle: -Math.PI / 2, spread: 1.0, minSpd: 14, maxSpd: 36, gravity: -12,
          colors: ['#ffffff', PALETTE.gold, '#ffaa22'], minLife: 0.2, maxLife: 0.4
        });
      }

      // Check player pickup
      var picked = false;
      for (var pki = 0; pki < game.players.length; pki++) {
        var plObj = game.players[pki];
        if (!plObj.alive) continue;
        if (Math.abs(plObj.x - cr.x) < 16 && Math.abs((plObj.y - 9) - (cr.y - 7)) < 17) {
          if (cr.golden) {
            // GOLDEN FISH OVERCHARGE (8s: 1.8x fire rate, +40% KB, gold aura + fresh weapon!)
            plObj.overchargeTimer = 8.0;
            if (plObj.weaponId === 0) {
              var gPool = [1, 2, 3, 4, 5, 6];
              var gw = gPool[Math.floor(Math.random() * gPool.length)];
              plObj.weaponId = gw;
              plObj.ammo = WEAPONS[gw].ammo;
            } else {
              plObj.ammo = Math.max(plObj.ammo, WEAPONS[plObj.weaponId].ammo);
            }
            spawnVfx('crate_open', cr.x, cr.y - 8);
            spawnParticles(cr.x, cr.y - 8, 20, {
              minSpd: 45, maxSpd: 145, gravity: 150,
              colors: ['#ffffff', PALETTE.gold, '#ffaa22', '#55eeff']
            });
            spawnBanner('OVERCHARGE!', cr.x, cr.y - 24, PALETTE.gold, { duration: 1.45 });
            audio.goldenCrate();
          } else {
            var pool = [];
            for (var wi = 1; wi < WEAPONS.length; wi++) {
              if (wi !== plObj.weaponId) pool.push(wi);
            }
            var nextW = pool[Math.floor(Math.random() * pool.length)];
            plObj.weaponId = nextW;
            plObj.ammo = WEAPONS[nextW].ammo;
            plObj.fireCdTimer = 0.08;
            spawnVfx('crate_open', cr.x, cr.y - 8);
            spawnParticles(cr.x, cr.y - 8, 12, {
              minSpd: 35, maxSpd: 115, gravity: 180,
              colors: ['#ffffff', PALETTE.gold, PALETTE.cyan, PALETTE.coral]
            });
            spawnBanner('+ ' + WEAPONS[nextW].name + '!', cr.x, cr.y - 22, PALETTE.gold);
            audio.cratePickup();
          }
          picked = true;
          break;
        }
      }
      if (picked || cr.life > 28) {
        game.crates.splice(cri, 1);
      }
    }
  }

  function updateVfxAndParticles(dt) {
    for (var i = game.vfx.length - 1; i >= 0; i--) {
      game.vfx[i].timer += dt;
      if (game.vfx[i].timer >= game.vfx[i].duration) game.vfx.splice(i, 1);
    }
    for (var sv = game.screenVfx.length - 1; sv >= 0; sv--) {
      game.screenVfx[sv].timer += dt;
      if (game.screenVfx[sv].timer >= game.screenVfx[sv].duration) game.screenVfx.splice(sv, 1);
    }
    for (var r = game.railBeams.length - 1; r >= 0; r--) {
      game.railBeams[r].timer += dt;
      if (game.railBeams[r].timer >= game.railBeams[r].duration) game.railBeams.splice(r, 1);
    }
    for (var p = game.particles.length - 1; p >= 0; p--) {
      var pt = game.particles[p];
      pt.timer += dt;
      pt.vy += pt.gravity * dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      if (pt.timer >= pt.duration) game.particles.splice(p, 1);
    }
    for (var c = game.casings.length - 1; c >= 0; c--) {
      var cs = game.casings[c];
      cs.timer += dt;
      cs.vy += 320 * dt;
      cs.x += cs.vx * dt;
      cs.y += cs.vy * dt;
      if (cs.timer >= cs.duration) game.casings.splice(c, 1);
    }
    for (var a = game.afterimages.length - 1; a >= 0; a--) {
      game.afterimages[a].timer += dt;
      if (game.afterimages[a].timer >= game.afterimages[a].duration) game.afterimages.splice(a, 1);
    }
    for (var b = game.banners.length - 1; b >= 0; b--) {
      var bn = game.banners[b];
      bn.timer += dt;
      bn.y += bn.vy * dt;
      bn.vy *= Math.pow(0.94, dt * 60);
      if (bn.timer >= bn.duration) game.banners.splice(b, 1);
    }
  }

  function updateSnowflakes(dt) {
    for (var i = 0; i < game.snowflakes.length; i++) {
      var sf = game.snowflakes[i];
      sf.y += sf.vy * dt;
      sf.x += (sf.vx + Math.sin(game.time * 1.4 + sf.phase) * 9) * dt;
      if (sf.y > H + 4) {
        sf.y = -4;
        sf.x = (sf.x + 73) % W;
      }
      if (sf.x < -4) sf.x = W + 3;
      if (sf.x > W + 4) sf.x = -3;
    }
  }

  function enterResultScreen() {
    game.screen = 'RESULT';
    game.resultIdx = 0;
    game.confetti = [];
    var confColors = [PALETTE.cyan, PALETTE.gold, PALETTE.coral, '#ffffff', PALETTE.green];
    for (var i = 0; i < 48; i++) {
      game.confetti.push({
        x: Math.random() * W,
        y: -Math.random() * H,
        vx: (Math.random() - 0.5) * 28,
        vy: 24 + Math.random() * 38,
        w: Math.random() > 0.4 ? 3 : 2,
        h: Math.random() > 0.5 ? 2 : 3,
        phase: Math.random() * Math.PI * 2,
        color: confColors[i % confColors.length]
      });
    }
    audio.victory();
  }

  // =========================================================================
  // 9. MENU FLOW & NAVIGATION UPDATES
  // =========================================================================
  function enterMapVote() {
    game.screen = 'MAP_VOTE';
    var curIdx = Math.max(0, STAGES.findIndex(function (s) { return s.id === game.stageId; }));
    game.mapVote = {
      p1Idx: curIdx,
      p2Idx: (curIdx + 1) % STAGES.length,
      p1Locked: false,
      p2Locked: false,
      winnerIdx: -1,
      lockTimer: 0,
      tieTimer: 0
    };
  }

  function enterCharSelect() {
    game.screen = 'CHAR_SELECT';
    var p1i = Math.max(0, CLASSES.findIndex(function (c) { return c.id === game.p1Class; }));
    var p2i = Math.max(0, CLASSES.findIndex(function (c) { return c.id === game.p2Class; }));
    if (game.mode === '1p' && p2i === p1i) p2i = (p1i + 1) % CLASSES.length;
    game.charSel = {
      p1Idx: p1i,
      p2Idx: p2i,
      p1Ready: false,
      p2Ready: game.mode === '1p',
      launchTimer: 0
    };
  }

  function hitTestUi(mx, my) {
    for (var i = uiRects.length - 1; i >= 0; i--) {
      var r = uiRects[i];
      if (mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.h) {
        return r;
      }
    }
    return null;
  }

  function updateMenus(dt) {
    updateSnowflakes(dt);

    var hovered = (mouse.x >= 0 && mouse.y >= 0) ? hitTestUi(mouse.x, mouse.y) : null;
    if (hovered && mouse.moved && hovered.onHover) {
      hovered.onHover();
    }
    if (hovered && mouse.clicked && hovered.onClick) {
      hovered.onClick();
      return;
    }

    if (game.screen === 'TITLE') {
      if (anyPressed(['w', 'ArrowUp'])) {
        game.titleIdx = (game.titleIdx + 3) % 4;
        audio.uiMove();
      } else if (anyPressed(['s', 'ArrowDown'])) {
        game.titleIdx = (game.titleIdx + 1) % 4;
        audio.uiMove();
      } else if (anyPressed(['c', 'Enter', 'Space'])) {
        activateTitleItem(game.titleIdx);
      }
      return;
    }

    if (game.screen === 'HOW_TO_PLAY') {
      if (anyPressed(['a', 'd', 'ArrowLeft', 'ArrowRight'])) {
        game.howToTab = 1 - game.howToTab;
        audio.uiMove();
      } else if (anyPressed(['c', 'Escape', 'Enter', 'Space', '['])) {
        audio.uiCancel();
        game.screen = 'TITLE';
      }
      return;
    }

    if (game.screen === 'SETTINGS') {
      var rows = 10;
      if (anyPressed(['w', 'ArrowUp'])) {
        game.settingsIdx = (game.settingsIdx + rows - 1) % rows;
        audio.uiMove();
      } else if (anyPressed(['s', 'ArrowDown'])) {
        game.settingsIdx = (game.settingsIdx + 1) % rows;
        audio.uiMove();
      } else if (anyPressed(['a', 'ArrowLeft'])) {
        changeSettingRow(game.settingsIdx, -1, false);
      } else if (anyPressed(['d', 'ArrowRight'])) {
        changeSettingRow(game.settingsIdx, 1, false);
      } else if (anyPressed(['c', 'Enter', 'Space'])) {
        changeSettingRow(game.settingsIdx, 1, true);
      } else if (wasPressed('Escape')) {
        audio.uiCancel();
        game.screen = 'TITLE';
      }
      return;
    }

    if (game.screen === 'MAP_VOTE') {
      var mv = game.mapVote;
      if (mv.winnerIdx >= 0) {
        mv.lockTimer -= dt;
        if (mv.lockTimer <= 0) {
          game.stageId = STAGES[mv.winnerIdx].id;
          enterCharSelect();
        }
        return;
      }
      if (mv.tieTimer > 0) {
        mv.tieTimer -= dt;
        if (mv.tieTimer <= 0) {
          mv.winnerIdx = Math.random() < 0.5 ? mv.p1Idx : mv.p2Idx;
          mv.lockTimer = 0.7;
          audio.uiConfirm();
        }
        return;
      }
      if (wasPressed('Escape')) {
        audio.uiCancel();
        game.screen = 'TITLE';
        return;
      }
      if (game.mode === '1p') {
        if (anyPressed(['a', 'ArrowLeft'])) {
          mv.p1Idx = (mv.p1Idx + STAGES.length - 1) % STAGES.length;
          audio.uiMove();
        } else if (anyPressed(['d', 'ArrowRight'])) {
          mv.p1Idx = (mv.p1Idx + 1) % STAGES.length;
          audio.uiMove();
        } else if (anyPressed(['c', 'Enter', 'Space'])) {
          mv.p1Locked = true;
          mv.winnerIdx = mv.p1Idx;
          mv.lockTimer = 0.7;
          audio.uiConfirm();
        }
      } else {
        if (!mv.p1Locked) {
          if (wasPressed('a')) { mv.p1Idx = (mv.p1Idx + STAGES.length - 1) % STAGES.length; audio.uiMove(); }
          else if (wasPressed('d')) { mv.p1Idx = (mv.p1Idx + 1) % STAGES.length; audio.uiMove(); }
          else if (wasPressed('c')) { mv.p1Locked = true; audio.uiConfirm(); }
        }
        if (!mv.p2Locked) {
          if (wasPressed('ArrowLeft')) { mv.p2Idx = (mv.p2Idx + STAGES.length - 1) % STAGES.length; audio.uiMove(); }
          else if (wasPressed('ArrowRight')) { mv.p2Idx = (mv.p2Idx + 1) % STAGES.length; audio.uiMove(); }
          else if (anyPressed(['[', 'Enter'])) { mv.p2Locked = true; audio.uiConfirm(); }
        }
        if (mv.p1Locked && mv.p2Locked) {
          if (mv.p1Idx === mv.p2Idx) {
            mv.winnerIdx = mv.p1Idx;
            mv.lockTimer = 0.7;
          } else {
            mv.tieTimer = 0.45;
          }
        }
      }
      return;
    }

    if (game.screen === 'CHAR_SELECT') {
      var cs = game.charSel;
      var rosterCount = CLASSES.length + 1; // 3 Penguins + 1 Random (?) slot!
      if (cs.launchTimer > 0) {
        cs.launchTimer -= dt;
        if (cs.launchTimer <= 0) {
          var r1 = cs.p1Idx < CLASSES.length ? cs.p1Idx : Math.floor(Math.random() * CLASSES.length);
          var r2 = cs.p2Idx < CLASSES.length ? cs.p2Idx : Math.floor(Math.random() * CLASSES.length);
          game.p1Class = CLASSES[r1].id;
          game.p2Class = CLASSES[r2].id;
          startMatch();
        }
        return;
      }
      if (wasPressed('Escape')) {
        audio.uiCancel();
        enterMapVote();
        return;
      }
      if (!cs.p1Ready) {
        if (wasPressed('a')) { cs.p1Idx = (cs.p1Idx + rosterCount - 1) % rosterCount; audio.uiMove(); }
        else if (wasPressed('d')) { cs.p1Idx = (cs.p1Idx + 1) % rosterCount; audio.uiMove(); }
        else if (anyPressed(['c', 'Enter', 'Space'])) {
          cs.p1Ready = true;
          audio.uiConfirm();
        }
      } else if (wasPressed('v')) {
        cs.p1Ready = false;
        audio.uiCancel();
      }
      if (game.mode === '1p') {
        if (wasPressed('ArrowLeft')) { cs.p2Idx = (cs.p2Idx + rosterCount - 1) % rosterCount; audio.uiMove(); }
        else if (wasPressed('ArrowRight')) { cs.p2Idx = (cs.p2Idx + 1) % rosterCount; audio.uiMove(); }
        if (cs.p1Ready) {
          cs.p2Ready = true;
          cs.launchTimer = 0.45;
        }
      } else {
        if (!cs.p2Ready) {
          if (wasPressed('ArrowLeft')) { cs.p2Idx = (cs.p2Idx + rosterCount - 1) % rosterCount; audio.uiMove(); }
          else if (wasPressed('ArrowRight')) { cs.p2Idx = (cs.p2Idx + 1) % rosterCount; audio.uiMove(); }
          else if (wasPressed('[')) { cs.p2Ready = true; audio.uiConfirm(); }
        } else if (wasPressed(']')) {
          cs.p2Ready = false;
          audio.uiCancel();
        }
        if (cs.p1Ready && cs.p2Ready) {
          cs.launchTimer = 0.45;
        }
      }
      return;
    }

    if (game.screen === 'PAUSED') {
      if (game.pauseSub === 'CONTROLS') {
        if (anyPressed(['Escape', 'c', 'Enter', 'p'])) {
          audio.uiCancel();
          game.pauseSub = 'MAIN';
        }
        return;
      }
      if (game.pauseSub.indexOf('CONFIRM_') === 0) {
        if (anyPressed(['a', 'ArrowLeft'])) {
          game.confirmIdx = 0;
          audio.uiMove();
        } else if (anyPressed(['d', 'ArrowRight'])) {
          game.confirmIdx = 1;
          audio.uiMove();
        } else if (wasPressed('Escape')) {
          audio.uiCancel();
          game.pauseSub = 'MAIN';
        } else if (anyPressed(['c', 'Enter', 'Space'])) {
          executePauseConfirm(game.confirmIdx === 1);
        }
        return;
      }
      var pRows = 6;
      if (anyPressed(['Escape', 'p'])) {
        audio.uiConfirm();
        game.resumeGraceTimer = 0.16;
        game.screen = game.countdownTimer > 0 ? 'COUNTDOWN' : 'PLAYING';
      } else if (anyPressed(['w', 'ArrowUp'])) {
        game.pauseIdx = (game.pauseIdx + pRows - 1) % pRows;
        audio.uiMove();
      } else if (anyPressed(['s', 'ArrowDown'])) {
        game.pauseIdx = (game.pauseIdx + 1) % pRows;
        audio.uiMove();
      } else if (anyPressed(['c', 'Enter', 'Space'])) {
        activatePauseItem(game.pauseIdx);
      } else if (game.pauseIdx === 2 && anyPressed(['a', 'd', 'ArrowLeft', 'ArrowRight'])) {
        settings.markerSize = settings.markerSize === 'STANDARD' ? 'LARGE' : 'STANDARD';
        audio.uiMove();
      }
      return;
    }

    if (game.screen === 'RESULT') {
      for (var fi = 0; fi < game.confetti.length; fi++) {
        var cf = game.confetti[fi];
        cf.y += cf.vy * dt;
        cf.x += (cf.vx + Math.sin(game.time * 3 + cf.phase) * 14) * dt;
        if (cf.y > H + 6) {
          cf.y = -6;
          cf.x = Math.random() * W;
        }
      }
      if (anyPressed(['a', 'ArrowLeft'])) {
        game.resultIdx = (game.resultIdx + 2) % 3;
        audio.uiMove();
      } else if (anyPressed(['d', 'ArrowRight'])) {
        game.resultIdx = (game.resultIdx + 1) % 3;
        audio.uiMove();
      } else if (anyPressed(['c', 'Enter', 'Space'])) {
        activateResultItem(game.resultIdx);
      } else if (wasPressed('Escape')) {
        audio.uiCancel();
        game.screen = 'TITLE';
      }
    }
  }

  function activateTitleItem(idx) {
    audio.uiConfirm();
    if (idx === 0) {
      game.mode = '1p';
      enterMapVote();
    } else if (idx === 1) {
      game.mode = '2p';
      enterMapVote();
    } else if (idx === 2) {
      game.howToTab = 0;
      game.screen = 'HOW_TO_PLAY';
    } else if (idx === 3) {
      game.settingsIdx = 0;
      game.screen = 'SETTINGS';
    }
  }

  function changeSettingRow(idx, dir, isConfirm) {
    var levels = ['EASY', 'NORMAL', 'HARD'];
    var speeds = ['RELAXED', 'NORMAL', 'FAST'];
    if (idx === 0) {
      settings.markerSize = settings.markerSize === 'STANDARD' ? 'LARGE' : 'STANDARD';
      audio.uiMove();
    } else if (idx === 1) {
      var li = levels.indexOf(settings.cpuLevel);
      settings.cpuLevel = levels[(li + dir + 3) % 3];
      audio.uiMove();
    } else if (idx === 2) {
      var si = speeds.indexOf(settings.gameSpeed);
      settings.gameSpeed = speeds[(si + dir + 3) % 3];
      audio.uiMove();
    } else if (idx === 3) {
      settings.lives = settings.lives === 3 ? 5 : 3;
      audio.uiMove();
    } else if (idx === 4) {
      settings.startGun = settings.startGun === 'PULSE' ? 'RANDOM' : 'PULSE';
      audio.uiMove();
    } else if (idx === 5) {
      settings.chaosMode = settings.chaosMode === 'NORMAL' ? 'HIGH' : 'NORMAL';
      audio.uiMove();
    } else if (idx === 6) {
      settings.surprises = !settings.surprises;
      audio.uiMove();
    } else if (idx === 7) {
      settings.sfx = !settings.sfx;
      syncMuteButton();
      if (settings.sfx) audio.uiMove();
    } else if (idx === 8 && isConfirm) {
      settings.markerSize = 'STANDARD';
      settings.cpuLevel = 'NORMAL';
      settings.gameSpeed = 'NORMAL';
      settings.lives = 3;
      settings.startGun = 'PULSE';
      settings.chaosMode = 'NORMAL';
      settings.surprises = true;
      settings.sfx = true;
      syncMuteButton();
      audio.uiConfirm();
    } else if (idx === 9 && isConfirm) {
      audio.uiCancel();
      game.screen = 'TITLE';
    }
  }

  function activatePauseItem(idx) {
    if (idx === 0) {
      audio.uiConfirm();
      game.resumeGraceTimer = 0.16;
      game.screen = game.countdownTimer > 0 ? 'COUNTDOWN' : 'PLAYING';
    } else if (idx === 1) {
      audio.uiConfirm();
      game.pauseSub = 'CONTROLS';
    } else if (idx === 2) {
      settings.markerSize = settings.markerSize === 'STANDARD' ? 'LARGE' : 'STANDARD';
      audio.uiMove();
    } else if (idx === 3) {
      audio.uiConfirm();
      game.pauseSub = 'CONFIRM_RESTART';
      game.confirmIdx = 0;
    } else if (idx === 4) {
      audio.uiConfirm();
      game.pauseSub = 'CONFIRM_MAP';
      game.confirmIdx = 0;
    } else if (idx === 5) {
      audio.uiConfirm();
      game.pauseSub = 'CONFIRM_TITLE';
      game.confirmIdx = 0;
    }
  }

  function executePauseConfirm(confirmed) {
    if (!confirmed) {
      audio.uiCancel();
      game.pauseSub = 'MAIN';
      return;
    }
    audio.uiConfirm();
    var kind = game.pauseSub;
    game.pauseSub = 'MAIN';
    if (kind === 'CONFIRM_RESTART') startMatch();
    else if (kind === 'CONFIRM_MAP') enterMapVote();
    else if (kind === 'CONFIRM_TITLE') game.screen = 'TITLE';
  }

  function activateResultItem(idx) {
    audio.uiConfirm();
    if (idx === 0) startMatch();
    else if (idx === 1) enterMapVote();
    else if (idx === 2) game.screen = 'TITLE';
  }

  // =========================================================================
  // 10. PIXEL-ART RENDERING HELPERS & 16-BIT THEMED PLATFORMS
  // =========================================================================
  function fillPanel(ctx, x, y, w, h, fill, border, innerHi) {
    x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h);
    ctx.fillStyle = PALETTE.outline;
    ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = border || PALETTE.line;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = fill || PALETTE.panel;
    ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
    if (innerHi) {
      ctx.fillStyle = innerHi;
      ctx.fillRect(x + 1, y + 1, w - 2, 1);
    }
  }

  function drawKeycap(ctx, label, x, y, w) {
    var tw = measureText(label, 1, 1);
    var kw = w || Math.max(13, tw + 6);
    x = Math.round(x); y = Math.round(y);
    ctx.fillStyle = PALETTE.outline;
    ctx.fillRect(x, y, kw, 12);
    ctx.fillStyle = '#9db4cc';
    ctx.fillRect(x + 1, y + 1, kw - 2, 9);
    ctx.fillStyle = '#eef5fc';
    ctx.fillRect(x + 1, y + 1, kw - 2, 7);
    ctx.fillStyle = '#5c7390';
    ctx.fillRect(x + 1, y + 9, kw - 2, 2);
    drawText(ctx, label, x + kw / 2, y + 2, { align: 'center', color: '#0c1526' });
    return kw;
  }

  function drawScenicMenuBg(ctx, stageKey, tintAlpha) {
    var img = (assets.stageThumbs && assets.stageThumbs[stageKey]) || assets.stages.title || assets.stages.layers;
    if (imgReady(img)) {
      ctx.drawImage(img, 0, 0, W, H);
      if (tintAlpha) {
        ctx.fillStyle = 'rgba(7, 13, 26, ' + Math.max(0.55, tintAlpha) + ')';
        ctx.fillRect(0, 0, W, H);
      }
    } else {
      drawStarrySky(ctx, game.time);
    }
  }

  function drawSnowflakesOverlay(ctx, alphaScale) {
    var mult = alphaScale !== undefined ? alphaScale : 1;
    for (var i = 0; i < game.snowflakes.length; i++) {
      var sf = game.snowflakes[i];
      ctx.fillStyle = 'rgba(235, 250, 255, ' + (sf.alpha * mult).toFixed(2) + ')';
      ctx.fillRect(Math.round(sf.x), Math.round(sf.y), sf.size, sf.size);
    }
  }

  function drawStarrySky(ctx, t) {
    ctx.fillStyle = '#070d1a'; ctx.fillRect(0, 0, W, 60);
    ctx.fillStyle = '#0b1428'; ctx.fillRect(0, 60, W, 65);
    ctx.fillStyle = '#101d38'; ctx.fillRect(0, 125, W, 65);
    ctx.fillStyle = '#0b182e'; ctx.fillRect(0, 190, W, 50);

    for (var x = 0; x < W; x += 4) {
      var wave = Math.sin(x * 0.03 + t * 1.1) * 10 + Math.cos(x * 0.018 - t * 0.7) * 7;
      var ay = Math.round(28 + wave);
      ctx.fillStyle = 'rgba(85, 238, 255, 0.08)';
      ctx.fillRect(x, ay, 4, 24);
      ctx.fillStyle = 'rgba(120, 235, 175, 0.09)';
      ctx.fillRect(x, ay + 6, 4, 10);
      ctx.fillStyle = 'rgba(155, 105, 235, 0.07)';
      ctx.fillRect(x, ay - 6, 4, 10);
    }

    for (var i = 0; i < game.stars.length; i++) {
      var st = game.stars[i];
      var tw = Math.sin(t * st.speed + st.phase);
      if (tw < -0.35) continue;
      ctx.fillStyle = tw > 0.65 ? '#ffffff' : '#6d8fb8';
      ctx.fillRect(st.x, st.y, 1, 1);
      if (st.big && tw > 0.55) {
        ctx.fillStyle = '#99dfff';
        ctx.fillRect(st.x - 1, st.y, 3, 1);
        ctx.fillRect(st.x, st.y - 1, 1, 3);
      }
    }
  }

  // Crisp 16-Bit Themed In-Engine Platform Tile Renderer (100% Exact Hitbox Alignment!)
  function drawStagePlatform(ctx, pl, theme, stateObj, t, isCustomArt) {
    var crackState = stateObj ? stateObj.crackState : 'solid';
    var x1 = Math.round(pl.x1);
    var x2 = Math.round(pl.x2);
    var pw = x2 - x1;
    var py = Math.round(pl.y);

    if (isCustomArt) {
      // Hand-drawn custom arena artwork already renders the crisp snow/wood/stone islands!
      // Render ONLY live gameplay state overlays (slippery sheen, Cracking Ice fracture, broken mist void).
      if (crackState === 'broken') {
        var bh = pl.oneWay ? 14 : 20;
        ctx.fillStyle = theme === 'aurora' ? 'rgba(14, 34, 58, 0.84)' : 'rgba(92, 120, 148, 0.82)';
        ctx.fillRect(x1 - 2, py - 2, pw + 4, bh);
        // Dashed ice outline showing missing platform zone
        ctx.fillStyle = 'rgba(200, 244, 255, 0.40)';
        for (var dx = x1; dx < x2; dx += 6) {
          ctx.fillRect(dx, py, Math.min(3, x2 - dx), 1);
        }
        // Shimmering refreeze preview in the last 1.1s before snapping back!
        if (stateObj && stateObj.timer < 1.1 && Math.floor(t * 14) % 2 === 0) {
          ctx.fillStyle = 'rgba(130, 235, 255, 0.42)';
          ctx.fillRect(x1, py, pw, 5);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.80)';
          ctx.fillRect(x1, py, pw, 1);
        }
        return;
      }

      if (pl.slippery) {
        var glintX = x1 + 4 + (Math.floor(t * 28 + x1) % Math.max(8, pw - 14));
        ctx.fillStyle = 'rgba(85, 238, 255, 0.55)';
        ctx.fillRect(x1 + 2, py, pw - 4, 1);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(glintX, py, 8, 2);
      }

      if (crackState === 'cracking') {
        var jx0 = Math.round(Math.sin(t * 62) * 1.4);
        var flash0 = Math.floor(t * 20) % 2 === 0;
        ctx.fillStyle = flash0 ? 'rgba(255, 119, 85, 0.52)' : 'rgba(85, 238, 255, 0.35)';
        ctx.fillRect(x1 + jx0, py - 1, pw, 4);
        ctx.fillStyle = flash0 ? '#ff5544' : '#081222';
        for (var cx0 = x1 + 6; cx0 < x2 - 6; cx0 += 12) {
          ctx.fillRect(cx0 + jx0, py, 2, 3);
          ctx.fillRect(cx0 + 1 + jx0, py + 3, 2, 3);
          ctx.fillRect(cx0 - 1 + jx0, py + 6, 2, 3);
        }
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x1 + jx0, py, pw, 1);
      }
      return;
    }

    if (crackState === 'broken') {
      // Shimmering refreeze preview in the last 1.1s before snapping back!
      if (stateObj && stateObj.timer < 1.1 && Math.floor(t * 14) % 2 === 0) {
        ctx.fillStyle = 'rgba(130, 235, 255, 0.32)';
        ctx.fillRect(x1, py, pw, pl.oneWay ? 5 : 9);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
        ctx.fillRect(x1, py, pw, 1);
      }
      return;
    }

    var jx = 0;
    var jy = 0;
    if (crackState === 'cracking') {
      jx = Math.round(Math.sin(t * 62) * 1.4);
      jy = Math.round(Math.cos(t * 48) * 0.8);
    }
    var rx = x1 + jx;
    var ry = py + jy;

    if (theme === 'dock') {
      // RESEARCH DOCK: Steel I-beam girders + rivets + caution trim + snow cap
      var ph = pl.oneWay ? 8 : 14;
      if (!pl.oneWay) {
        // Steel dock support pilings spaced evenly down into polar water (supports extra-long decks!)
        var pilCount = Math.max(2, Math.round(pw / 115) + 1);
        for (var pi2 = 0; pi2 < pilCount; pi2++) {
          var pilX = Math.round(rx + 14 + (pi2 / (pilCount - 1)) * Math.max(8, pw - 34));
          ctx.fillStyle = '#122033';
          ctx.fillRect(pilX, ry + ph, 6, SEA_Y - (ry + ph) + 12);
          ctx.fillStyle = '#243c5a';
          ctx.fillRect(pilX + 1, ry + ph, 2, SEA_Y - (ry + ph) + 12);
        }
      }
      // Dark crisp outline
      ctx.fillStyle = '#09111f';
      ctx.fillRect(rx - 1, ry - 1, pw + 2, ph + 2);
      // Steel beam body
      ctx.fillStyle = pl.oneWay ? '#334d6e' : '#2a415c';
      ctx.fillRect(rx, ry, pw, ph);
      ctx.fillStyle = pl.oneWay ? '#4f7199' : '#436285';
      ctx.fillRect(rx + 1, ry + 3, pw - 2, ph - 5);
      // Girder cutouts & rivets
      for (var gx = rx + 5; gx < rx + pw - 7; gx += 12) {
        if (!pl.oneWay) {
          ctx.fillStyle = '#1b2c42';
          ctx.fillRect(gx, ry + 5, 7, 5);
          ctx.fillStyle = '#385578';
          ctx.fillRect(gx + 1, ry + 6, 2, 3);
        }
        ctx.fillStyle = '#89aed4';
        ctx.fillRect(gx - 2, ry + ph - 3, 1, 1);
      }
      // Yellow/dark caution edge accents on solid decks
      if (!pl.oneWay) {
        ctx.fillStyle = PALETTE.gold;
        ctx.fillRect(rx + 1, ry + 4, 3, 2);
        ctx.fillRect(rx + pw - 4, ry + 4, 3, 2);
      }
      // Crisp snowy top cap aligned flush with ry (exact hitbox top!)
      ctx.fillStyle = '#99d2f2';
      ctx.fillRect(rx, ry + 2, pw, 2);
      ctx.fillStyle = '#eefaff';
      ctx.fillRect(rx, ry, pw, 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(rx + 2, ry, Math.max(2, pw - 4), 1);
    } else if (theme === 'floe') {
      // BROKEN FLOE: Translucent glacier ice chunks + bright snow rim + jagged icicles!
      var fh = pl.oneWay ? 8 : 15;
      ctx.fillStyle = '#081426';
      ctx.fillRect(rx - 1, ry - 1, pw + 2, fh + 2);
      // Deep glacier underside
      ctx.fillStyle = '#194673';
      ctx.fillRect(rx, ry + 3, pw, fh - 3);
      // Faceted mid cyan ice
      ctx.fillStyle = pl.oneWay ? '#4db8e6' : '#3588bf';
      ctx.fillRect(rx + 1, ry + 2, pw - 2, fh - 5);
      // Diagonal ice glint facets
      ctx.fillStyle = '#88e4ff';
      for (var ix = rx + 6; ix < rx + pw - 8; ix += 14) {
        ctx.fillRect(ix, ry + 3, 6, 2);
        ctx.fillRect(ix + 2, ry + 5, 4, 2);
      }
      // Snow cap at ry (extra glistening glacial ice sheen on slippery floes!)
      ctx.fillStyle = pl.slippery ? '#99f4ff' : '#d4f6ff';
      ctx.fillRect(rx, ry + 1, pw, 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(rx, ry, pw, 2);
      if (pl.slippery) {
        var glintX = rx + 6 + (Math.floor(t * 28 + rx) % Math.max(8, pw - 16));
        ctx.fillStyle = '#55eeff';
        ctx.fillRect(rx + 2, ry + 2, pw - 4, 1);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(glintX, ry, 8, 2);
      }
      // Hanging pixel icicles underneath!
      for (var ic = rx + 4; ic < rx + pw - 4; ic += 10) {
        var icLen = ((ic * 7) % 3) + (pl.oneWay ? 2 : 4);
        ctx.fillStyle = '#0b182c';
        ctx.fillRect(ic - 1, ry + fh + 1, 4, icLen);
        ctx.fillStyle = '#7ad8f8';
        ctx.fillRect(ic, ry + fh, 2, icLen);
        ctx.fillStyle = '#e4fbff';
        ctx.fillRect(ic, ry + fh, 1, Math.max(1, icLen - 1));
      }
    } else {
      // AURORA TOWER: High-tech glowing aurora steel catwalk + pulsing energy core + snow frost
      var ah = pl.oneWay ? 8 : 13;
      var pulse = Math.sin(t * 4.5 + rx * 0.04);
      var glowCol = pulse > 0.25 ? '#55ffdd' : (pulse < -0.25 ? '#bb77ff' : '#55eeff');
      ctx.fillStyle = '#070d1c';
      ctx.fillRect(rx - 1, ry - 1, pw + 2, ah + 2);
      ctx.fillStyle = '#1a2645';
      ctx.fillRect(rx, ry, pw, ah);
      ctx.fillStyle = '#2d4170';
      ctx.fillRect(rx + 1, ry + 2, pw - 2, ah - 4);
      // Glowing aurora energy channel
      ctx.fillStyle = glowCol;
      ctx.fillRect(rx + 4, ry + Math.floor(ah / 2), Math.max(4, pw - 8), 2);
      ctx.fillStyle = '#ffffff';
      for (var ax = rx + 8; ax < rx + pw - 8; ax += 16) {
        ctx.fillRect(ax, ry + Math.floor(ah / 2), 4, 1);
      }
      // Crisp frosty top rail at ry
      ctx.fillStyle = '#a8e8ff';
      ctx.fillRect(rx, ry + 1, pw, 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(rx, ry, pw, 1);
    }

    // Cracking Ice Overlay (jagged fractures + warning glow)
    if (crackState === 'cracking') {
      var flash = Math.floor(t * 20) % 2 === 0;
      ctx.fillStyle = flash ? PALETTE.coral : '#081222';
      for (var cx = rx + 8; cx < rx + pw - 8; cx += 14) {
        ctx.fillRect(cx, ry, 2, 3);
        ctx.fillRect(cx + 1, ry + 3, 2, 3);
        ctx.fillRect(cx - 1, ry + 5, 2, 3);
      }
      ctx.fillStyle = flash ? '#ffffff' : PALETTE.cyan;
      ctx.fillRect(rx, ry, pw, 1);
    }
  }

  // Movable Ice Floe Renderer (Broken Floe center gap — bold chevron edge bumpers visible at 2x!)
  function drawPushFloe(ctx, floe, t) {
    if (!floe) return;
    var rx = Math.round(floe.x1);
    var ry = Math.round(floe.y);
    var pw = Math.round(floe.w);
    var fh = 15;

    // Dark pixel outline
    ctx.fillStyle = '#071324';
    ctx.fillRect(rx - 1, ry - 1, pw + 2, fh + 2);
    // Deep glacier body + bright translucent mid ice
    ctx.fillStyle = '#1b5080';
    ctx.fillRect(rx, ry + 3, pw, fh - 3);
    ctx.fillStyle = '#3da8dc';
    ctx.fillRect(rx + 1, ry + 2, pw - 2, fh - 5);
    // Inner icy glint facets
    ctx.fillStyle = '#99f4ff';
    ctx.fillRect(rx + 8, ry + 4, Math.max(4, pw - 16), 2);
    ctx.fillRect(rx + 10, ry + 7, Math.max(4, pw - 20), 2);

    // Bold high-contrast CHEVRON / STRIPE BUMPER END-CAPS (ลายบั้ง) on BOTH left & right edges!
    var capW = Math.min(6, Math.floor(pw / 4));
    var leftFlash = floe.flashTimer > 0 && (floe.flashSide <= 0);
    var rightFlash = floe.flashTimer > 0 && (floe.flashSide >= 0);
    var pusherCol = floe.lastPusher === 0 ? PALETTE.cyan : (floe.lastPusher === 1 ? PALETTE.coral : PALETTE.gold);
    var stripeHiL = leftFlash ? '#ffffff' : PALETTE.gold;
    var stripeHiR = rightFlash ? '#ffffff' : PALETTE.gold;
    // Left bumper block (crisp diagonal gold/navy chevrons!)
    ctx.fillStyle = '#0b1628';
    ctx.fillRect(rx, ry + 2, capW, fh - 3);
    for (var sy = 0; sy < fh - 4; sy++) {
      var phaseL = (sy + 1) % 4;
      if (phaseL < 2) {
        var offL = sy % 2 === 0 ? 1 : 2;
        ctx.fillStyle = stripeHiL;
        ctx.fillRect(rx + offL, ry + 3 + sy, Math.max(2, capW - 3), 1);
      }
    }
    ctx.fillStyle = leftFlash ? pusherCol : '#fff2aa';
    ctx.fillRect(rx, ry + 2, 1, fh - 3);

    // Right bumper block (mirrored diagonal gold/navy chevrons!)
    ctx.fillStyle = '#0b1628';
    ctx.fillRect(rx + pw - capW, ry + 2, capW, fh - 3);
    for (var sy2 = 0; sy2 < fh - 4; sy2++) {
      var phaseR = (sy2 + 1) % 4;
      if (phaseR < 2) {
        var offR = sy2 % 2 === 0 ? 2 : 1;
        ctx.fillStyle = stripeHiR;
        ctx.fillRect(rx + pw - capW + offR, ry + 3 + sy2, Math.max(2, capW - 3), 1);
      }
    }
    ctx.fillStyle = rightFlash ? pusherCol : '#fff2aa';
    ctx.fillRect(rx + pw - 1, ry + 2, 1, fh - 3);

    // Crisp snowy top cap aligned flush with ry (exact hitbox top!)
    ctx.fillStyle = '#c8f5ff';
    ctx.fillRect(rx, ry + 1, pw, 2);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(rx, ry, pw, 2);

    // Subtle directional shimmer indicator in center when sliding or freshly pushed!
    if (floe.dir !== 0 || floe.flashTimer > 0) {
      var glowCol = floe.lastPusher === 0 ? PALETTE.cyan : (floe.lastPusher === 1 ? PALETTE.coral : PALETTE.gold);
      ctx.fillStyle = glowCol;
      ctx.fillRect(rx + capW, ry + 1, Math.max(4, pw - capW * 2), 1);
      if (floe.dir !== 0) {
        var shift = Math.floor(t * 22) % 4;
        var ax = floe.dir > 0 ? (rx + capW + 2 + shift) : (rx + pw - capW - 5 - shift);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(ax, ry + 7, 3, 2);
      }
    }

    // Small crisp pixel icicles hanging underneath
    for (var ic = rx + 6; ic < rx + pw - 5; ic += 8) {
      var icLen = ((ic * 5) % 2) + 3;
      ctx.fillStyle = '#071324';
      ctx.fillRect(ic - 1, ry + fh + 1, 4, icLen);
      ctx.fillStyle = '#7ad8f8';
      ctx.fillRect(ic, ry + fh, 2, icLen);
      ctx.fillStyle = '#e4fbff';
      ctx.fillRect(ic, ry + fh, 1, icLen - 1);
    }
  }

  // Mini platform overlay for MAP_VOTE stage thumbnails!
  function drawMiniStagePlatforms(ctx, stage, tx, ty, tw, th) {
    if (stage.customArt) {
      // Custom arena thumbnails already show all drawn islands crisply;
      // show ONLY the glowing Push Floe indicator inside Stone Floe's center bottom gap!
      if (stage.id === 'gaps') {
        var fx0 = tx + Math.round(tw * 0.5) - 4;
        var fy0 = ty + Math.round(th * 0.77);
        ctx.fillStyle = '#070e1c';
        ctx.fillRect(fx0 - 1, fy0 - 1, 10, 5);
        ctx.fillStyle = '#55eeff';
        ctx.fillRect(fx0, fy0 + 1, 8, 2);
        ctx.fillStyle = PALETTE.gold;
        ctx.fillRect(fx0, fy0 + 1, 2, 2);
        ctx.fillRect(fx0 + 6, fy0 + 1, 2, 2);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(fx0, fy0, 8, 1);
      }
      return;
    }
    var sx = tw / WORLD_W;
    var sy = th / WORLD_H;
    for (var i = 0; i < stage.platforms.length; i++) {
      var pl = stage.platforms[i];
      var px = Math.round(tx + pl.x1 * sx);
      var pw = Math.max(4, Math.round((pl.x2 - pl.x1) * sx));
      var py = Math.round(ty + pl.y * sy);
      var ph = pl.oneWay ? 2 : 3;
      ctx.fillStyle = '#070e1c';
      ctx.fillRect(px - 1, py - 1, pw + 2, ph + 2);
      ctx.fillStyle = stage.theme === 'aurora' ? '#55ffdd' : (stage.theme === 'floe' ? '#55ccee' : '#4a6b8f');
      ctx.fillRect(px, py + 1, pw, ph - 1);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(px, py, pw, 1);
    }
    // Mini movable floe with bright gold bumper stripes on Broken Floe thumbnail!
    if (stage.id === 'gaps') {
      var fx = Math.round(tx + PUSH_FLOE_CFG.initX1 * sx);
      var fw = Math.max(5, Math.round(PUSH_FLOE_CFG.w * sx));
      var fy = Math.round(ty + PUSH_FLOE_CFG.y * sy);
      ctx.fillStyle = '#070e1c';
      ctx.fillRect(fx - 1, fy - 1, fw + 2, 5);
      ctx.fillStyle = '#55eeff';
      ctx.fillRect(fx, fy + 1, fw, 2);
      ctx.fillStyle = PALETTE.gold;
      ctx.fillRect(fx, fy + 1, 1, 2);
      ctx.fillRect(fx + fw - 1, fy + 1, 1, 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(fx, fy, fw, 1);
    }
  }

  function drawPenguinSprite(ctx, classId, team, state, animTime, x, y, facing, scale) {
    var key = classId + '-' + team + '-' + state;
    var img = assets.sprites[key];
    var meta = ANIM_STATES[state] || ANIM_STATES.idle;
    if (!imgReady(img)) {
      ctx.fillStyle = team === 'p1' ? PALETTE.cyan : PALETTE.coral;
      ctx.fillRect(Math.round(x - 6), Math.round(y - 18), 12, 18);
      return;
    }
    var frame = Math.floor((animTime * 1000) / meta.ms) % meta.frames;
    var sc = scale || 1;
    var rx = Math.round(x);
    var ry = Math.round(y);
    ctx.save();
    ctx.translate(rx, ry);
    if (facing === -1) ctx.scale(-1, 1);
    ctx.drawImage(img, frame * 32, 0, 32, 32, -15 * sc, -29 * sc, 32 * sc, 32 * sc);
    ctx.restore();
  }

  function drawWeaponSprite(ctx, weaponId, x, y, facing, recoilFrame, centered) {
    var w = WEAPONS[weaponId] || WEAPONS[0];
    var img = assets.weapons[w.slug];
    if (!imgReady(img)) return;
    var sx = recoilFrame ? 22 : 0;
    var rx = Math.round(x);
    var ry = Math.round(y);
    ctx.save();
    ctx.translate(rx, ry);
    if (facing === -1) ctx.scale(-1, 1);
    if (centered) {
      ctx.drawImage(img, sx, 0, 22, 12, -11, -6, 22, 12);
    } else {
      ctx.drawImage(img, sx, 0, 22, 12, -w.grip[0], -w.grip[1], 22, 12);
    }
    ctx.restore();
  }

  function drawPlayerMarker(ctx, slot, x, y, large) {
    var rx = Math.round(x);
    var ry = Math.round(y);
    if (slot === 0) {
      var half = large ? 4 : 3;
      var h = large ? 6 : 4;
      ctx.fillStyle = PALETTE.outline;
      ctx.fillRect(rx - half - 1, ry - 1, half * 2 + 3, 2);
      for (var r = 0; r <= h; r++) {
        var span = Math.max(0, half - Math.floor((r * (half + 1)) / (h + 1)));
        ctx.fillRect(rx - span - 1, ry + r, span * 2 + 3, 1);
      }
      ctx.fillStyle = PALETTE.cyan;
      for (var r2 = 0; r2 < h; r2++) {
        var span2 = Math.max(0, half - Math.floor((r2 * (half + 1)) / h));
        ctx.fillRect(rx - span2, ry + r2, span2 * 2 + 1, 1);
      }
      ctx.fillStyle = '#ccffff';
      ctx.fillRect(rx - half + 1, ry, Math.max(1, half * 2 - 2), 1);
    } else {
      var sz = large ? 7 : 5;
      var sx = rx - Math.floor(sz / 2);
      ctx.fillStyle = PALETTE.outline;
      ctx.fillRect(sx - 1, ry - 1, sz + 2, sz + 2);
      ctx.fillStyle = PALETTE.coral;
      ctx.fillRect(sx, ry, sz, sz);
      ctx.fillStyle = '#ffbb99';
      ctx.fillRect(sx, ry, sz, 1);
    }
  }

  function drawStockBars(ctx, x, y, lives, maxLives, alignRight, flashTimer) {
    var segW = maxLives === 5 ? 11 : 17;
    var gap = 2;
    var segH = 7;
    var totalW = maxLives * segW + (maxLives - 1) * gap;
    var startX = alignRight ? Math.round(x - totalW) : Math.round(x);
    var ry = Math.round(y);

    for (var i = 0; i < maxLives; i++) {
      var sx = startX + i * (segW + gap);
      var filled = alignRight ? (i >= maxLives - lives) : (i < lives);
      var justLost = false;
      if (flashTimer > 0 && Math.floor(flashTimer * 18) % 2 === 0) {
        justLost = alignRight ? (i === maxLives - lives - 1) : (i === lives);
      }

      ctx.fillStyle = PALETTE.outline;
      ctx.fillRect(sx - 1, ry - 1, segW + 2, segH + 2);
      if (filled) {
        ctx.fillStyle = PALETTE.green;
        ctx.fillRect(sx, ry, segW, segH);
        ctx.fillStyle = PALETTE.greenHi;
        ctx.fillRect(sx, ry, segW, 2);
        ctx.fillStyle = PALETTE.greenDark;
        ctx.fillRect(sx, ry + segH - 2, segW, 2);
      } else if (justLost) {
        ctx.fillStyle = PALETTE.red;
        ctx.fillRect(sx, ry, segW, segH);
      } else {
        ctx.fillStyle = '#152036';
        ctx.fillRect(sx, ry, segW, segH);
        ctx.fillStyle = '#243554';
        ctx.fillRect(sx, ry, segW, 1);
      }
    }
  }

  function drawVfxList(ctx, list) {
    for (var vi = 0; vi < list.length; vi++) {
      var vf = list[vi];
      var meta = VFX_META[vf.name];
      var vImg = assets.vfx[vf.name];
      if (!imgReady(vImg) || !meta) continue;
      var frame = Math.min(meta.frames - 1, Math.floor((vf.timer / vf.duration) * meta.frames));
      var dx = Math.round(vf.x);
      var dy = Math.round(vf.y);
      ctx.save();
      if (vf.anchorBottom) {
        ctx.translate(dx, dy);
        if (vf.flip) ctx.scale(-1, 1);
        ctx.drawImage(vImg, frame * meta.w, 0, meta.w, meta.h, -Math.floor(meta.w / 2), -meta.h, meta.w, meta.h);
      } else if (vf.anchorLeft) {
        ctx.drawImage(vImg, frame * meta.w, 0, meta.w, meta.h, 0, dy - Math.floor(meta.h / 2), meta.w, meta.h);
      } else if (vf.anchorRight) {
        ctx.translate(W, dy);
        ctx.scale(-1, 1);
        ctx.drawImage(vImg, frame * meta.w, 0, meta.w, meta.h, 0, -Math.floor(meta.h / 2), meta.w, meta.h);
      } else {
        ctx.translate(dx, dy);
        if (vf.flip) ctx.scale(-1, 1);
        ctx.drawImage(vImg, frame * meta.w, 0, meta.w, meta.h, -Math.floor(meta.w / 2), -Math.floor(meta.h / 2), meta.w, meta.h);
      }
      ctx.restore();
    }
  }

  // =========================================================================
  // 11. SCREEN RENDERERS (FRAMELESS FLOATING TITLES — ZERO BLACK HEADER BARS!)
  // =========================================================================
  function renderTitle(ctx) {
    var t = game.time;
    // Moody polar twilight backdrop + stars + snow behind the custom 16-bit PENGUIN PANIC emblem!
    if (imgReady(assets.stages.title)) {
      ctx.drawImage(assets.stages.title, 0, 0, W, H);
    } else {
      drawStarrySky(ctx, t);
    }

    // Subtle twinkling star glints in the upper sky
    for (var si = 0; si < 22; si++) {
      var st = game.stars[si];
      if (st.y > 115) continue;
      var tw = Math.sin(t * st.speed + st.phase);
      if (tw > 0.68) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(st.x, st.y, 1, 1);
        ctx.fillStyle = 'rgba(170, 245, 255, 0.7)';
        ctx.fillRect(st.x - 1, st.y, 3, 1);
        ctx.fillRect(st.x, st.y - 1, 1, 3);
      }
    }

    // Gentle animated falling pixel snowflakes behind logo
    drawSnowflakesOverlay(ctx, 0.65);

    // Custom 16-Bit PENGUIN PANIC 3-Penguin Logo (188x132 transparent PNG, crisp pixel bob!)
    if (imgReady(assets.stages.logo)) {
      var lw = assets.stages.logo.width || 188;
      var lh = assets.stages.logo.height || 132;
      var lx = Math.round((W - lw) / 2);
      var ly = Math.round(3 + Math.sin(t * 2.0) * 1.5);
      ctx.drawImage(assets.stages.logo, lx, ly, lw, lh);
    }

    // 4 Sleek Floating Menu Buttons cleanly below the logo (y=138..215, zero overlap!)
    var items = [
      'PLAY 1P VS CPU',
      'PLAY 2P LOCAL',
      'HOW TO PLAY',
      'SETTINGS'
    ];
    var btnW = 128;
    var btnH = 17;
    var bx = Math.round((W - btnW) / 2);
    var startY = 138;
    for (var i = 0; i < items.length; i++) {
      var by = startY + i * 20;
      var sel = game.titleIdx === i;
      if (sel) {
        ctx.fillStyle = 'rgba(85, 238, 255, 0.28)';
        ctx.fillRect(bx - 2, by - 2, btnW + 4, btnH + 4);
        fillPanel(ctx, bx, by, btnW, btnH, '#3be4ff', '#ffffff', '#c8ffff');
        ctx.fillStyle = '#18b5d6';
        ctx.fillRect(bx + 1, by + btnH - 3, btnW - 2, 2);
        drawText(ctx, '▶ ' + items[i], W / 2, by + 5, { align: 'center', color: '#07131e' });
      } else {
        ctx.save();
        ctx.globalAlpha = 0.90;
        fillPanel(ctx, bx, by, btnW, btnH, '#0d1b33', '#355a85', '#234066');
        ctx.restore();
        drawText(ctx, items[i], W / 2, by + 5, { align: 'center', color: '#e2f1ff', shadow: '#060c18' });
      }
      (function (idx, x0, y0) {
        uiRects.push({
          x: x0, y: y0, w: btnW, h: btnH,
          onHover: function () {
            if (game.titleIdx !== idx) { game.titleIdx = idx; audio.uiMove(); }
          },
          onClick: function () {
            game.titleIdx = idx;
            activateTitleItem(idx);
          }
        });
      })(i, bx, by);
    }

    // Sleek semi-transparent footer strip at bottom
    ctx.fillStyle = 'rgba(6, 12, 24, 0.78)';
    ctx.fillRect(0, H - 15, W, 15);
    ctx.fillStyle = '#2a4a70';
    ctx.fillRect(0, H - 15, W, 1);
    drawText(ctx, 'W/S SELECT  C/ENTER GO', 7, H - 11, { color: PALETTE.cyan });
    drawText(ctx, 'V2.0 · ' + settings.lives + ' LIVES', W - 7, H - 11, { align: 'right', color: PALETTE.gold });
  }

  // Helper: Retro Ivory/Cream Bevelled Keycap (matching Snowy Timber How-To-Play reference!)
  function drawCreamKeycap(ctx, label, x, y, w) {
    var kw = w || Math.max(16, measureText(label, 1) + 8);
    var kh = 13;
    ctx.fillStyle = '#120b07';
    ctx.fillRect(x - 1, y - 1, kw + 2, kh + 2);
    ctx.fillStyle = '#d4c6ae';
    ctx.fillRect(x, y, kw, kh);
    ctx.fillStyle = '#f4ecd8';
    ctx.fillRect(x + 1, y + 1, kw - 2, kh - 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 1, y + 1, kw - 2, 1);
    ctx.fillStyle = '#9c8c72';
    ctx.fillRect(x, y + kh - 2, kw, 2);
    drawText(ctx, label, x + Math.floor(kw / 2), y + 3, { align: 'center', color: '#1b110b' });
  }

  // Helper: Puffy 16-bit Pixel Snowdrift Cap + Optional Tiny Icicles
  function drawSnowDrift(ctx, x, y, w, h, withIcicles) {
    ctx.fillStyle = '#162538';
    ctx.fillRect(x - 1, y + 1, w + 2, h);
    ctx.fillRect(x + 1, y - 1, w - 2, h + 2);
    ctx.fillStyle = '#9dc8e6';
    ctx.fillRect(x, y + Math.max(2, h - 2), w, 2);
    ctx.fillStyle = '#d8f1ff';
    ctx.fillRect(x, y + 1, w, Math.max(1, h - 2));
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 2, y, Math.max(2, w - 4), Math.max(1, h - 3));
    if (withIcicles) {
      for (var ix = x + 4; ix < x + w - 4; ix += 11) {
        var il = ((ix * 7) % 3) + 3;
        ctx.fillStyle = '#162538';
        ctx.fillRect(ix - 1, y + h, 4, il);
        ctx.fillStyle = '#8ad2f2';
        ctx.fillRect(ix, y + h, 2, il);
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(ix, y + h, 1, Math.max(1, il - 1));
      }
    }
  }

  // Helper: Snowy Wooden Timber Board Frame shared by BOTH How-To-Play tabs!
  function drawTimberBoardFrame(ctx) {
    // Snowy Pine Forest Backdrop
    if (imgReady(assets.ui['howto-forest-bg'])) {
      ctx.drawImage(assets.ui['howto-forest-bg'], 0, 0, W, H);
    } else {
      drawScenicMenuBg(ctx, 'basic', 0.62);
    }
    drawSnowflakesOverlay(ctx, 0.45);

    // Main Wooden Board Outer Frame (x=14..306, y=14..156)
    // Top Horizontal Beam (x=6..314, y=13..24)
    ctx.fillStyle = '#120a06';
    ctx.fillRect(5, 12, 310, 13);
    ctx.fillStyle = '#5c3f2e';
    ctx.fillRect(6, 13, 308, 11);
    ctx.fillStyle = '#73503b';
    ctx.fillRect(7, 14, 306, 3);
    ctx.fillStyle = '#3d271c';
    ctx.fillRect(6, 21, 308, 3);
    // Horizontal wood grain marks on top beam
    ctx.fillStyle = '#472f22';
    ctx.fillRect(24, 17, 44, 1);
    ctx.fillRect(248, 18, 48, 1);

    // Left & Right Vertical Timber Posts (x=13..22 and x=298..307, y=24..154)
    ctx.fillStyle = '#120a06';
    ctx.fillRect(12, 23, 11, 134);
    ctx.fillRect(297, 23, 11, 134);
    ctx.fillStyle = '#553929';
    ctx.fillRect(13, 24, 9, 132);
    ctx.fillRect(298, 24, 9, 132);
    ctx.fillStyle = '#6e4b37';
    ctx.fillRect(14, 24, 2, 132);
    ctx.fillRect(299, 24, 2, 132);
    ctx.fillStyle = '#362218';
    ctx.fillRect(20, 24, 2, 132);
    ctx.fillRect(305, 24, 2, 132);

    // Warm Dark Timber Board Interior (x=22..298, y=24..154)
    ctx.fillStyle = '#140c08';
    ctx.fillRect(21, 24, 278, 131);
    ctx.fillStyle = '#241812';
    ctx.fillRect(22, 25, 276, 129);
    // Subtle horizontal wooden plank grooves inside board
    for (var plY = 41; plY < 152; plY += 16) {
      ctx.fillStyle = '#1b110c';
      ctx.fillRect(22, plY, 276, 1);
      ctx.fillStyle = '#2d1e17';
      ctx.fillRect(22, plY + 1, 276, 1);
    }

    // Coiled Rope Wraps on Upper-Left & Upper-Right Beams (signature cabin charm!)
    var ropeCoords = [
      [15, 26, 9, 3], [14, 30, 10, 3], [15, 34, 9, 3], [11, 38, 4, 14],
      [296, 26, 9, 3], [297, 30, 10, 3], [296, 34, 9, 3], [306, 38, 4, 12]
    ];
    for (var ri = 0; ri < ropeCoords.length; ri++) {
      var rc = ropeCoords[ri];
      ctx.fillStyle = '#1a100a';
      ctx.fillRect(rc[0] - 1, rc[1] - 1, rc[2] + 2, rc[3] + 2);
      ctx.fillStyle = '#8b684c';
      ctx.fillRect(rc[0], rc[1], rc[2], rc[3]);
      ctx.fillStyle = '#b48d6a';
      ctx.fillRect(rc[0], rc[1], Math.max(1, rc[2] - 2), 1);
    }

    // Thick Puffy Snowdrifts resting on Top Beam Left & Right Corners + Icicles!
    drawSnowDrift(ctx, 8, 9, 54, 6, true);
    drawSnowDrift(ctx, 256, 9, 56, 6, true);

    // Extracted Crisp Icicle HOW TO PLAY Header centered across top beam!
    if (imgReady(assets.ui['howto-title'])) {
      var hti = assets.ui['howto-title'];
      ctx.drawImage(hti, Math.round((W - hti.width) / 2), 1);
    } else {
      drawFloatingTitle(ctx, 'HOW TO PLAY', W / 2, 4, { scale: 2, align: 'center' });
    }
  }

  function renderHowToPlay(ctx) {
    var t = game.time;
    drawTimberBoardFrame(ctx);

    // 2 Switchable Timber / Frosty Tabs inside top of board (y=26..40)
    var tabY = 26;
    var tabH = 14;
    var t0X = 25, t0W = 132;
    var t1X = 163, t1W = 132;

    var tab0Sel = game.howToTab === 0;
    if (tab0Sel) {
      fillPanel(ctx, t0X, tabY, t0W, tabH, '#3f84ab', '#d8f6ff', '#6cb6db');
      drawText(ctx, '1. CONTROLS & SKILLS', t0X + t0W / 2, tabY + 4, { align: 'center', color: '#ffffff', shadow: '#16354a' });
      drawSnowDrift(ctx, t0X + 4, tabY - 2, 26, 3, false);
    } else {
      fillPanel(ctx, t0X, tabY, t0W, tabH, '#2f1f16', '#5a3f2d', '#402b1f');
      drawText(ctx, '1. CONTROLS & SKILLS', t0X + t0W / 2, tabY + 4, { align: 'center', color: '#c4b4a2' });
    }

    var tab1Sel = game.howToTab === 1;
    if (tab1Sel) {
      fillPanel(ctx, t1X, tabY, t1W, tabH, '#3f84ab', '#d8f6ff', '#6cb6db');
      drawText(ctx, '2. 7 GUNS & SURPRISES', t1X + t1W / 2, tabY + 4, { align: 'center', color: '#ffffff', shadow: '#16354a' });
      drawSnowDrift(ctx, t1X + t1W - 32, tabY - 2, 28, 3, false);
    } else {
      fillPanel(ctx, t1X, tabY, t1W, tabH, '#2f1f16', '#5a3f2d', '#402b1f');
      drawText(ctx, '2. 7 GUNS & SURPRISES', t1X + t1W / 2, tabY + 4, { align: 'center', color: '#c4b4a2' });
    }

    uiRects.push({
      x: t0X, y: tabY, w: t0W, h: tabH,
      onClick: function () { if (game.howToTab !== 0) { game.howToTab = 0; audio.uiMove(); } }
    });
    uiRects.push({
      x: t1X, y: tabY, w: t1W, h: tabH,
      onClick: function () { if (game.howToTab !== 1) { game.howToTab = 1; audio.uiMove(); } }
    });

    if (game.howToTab === 0) {
      // TAB 1: CONTROLS & PENGUIN SIGNATURE SKILLS (Snowy Timber Style!)
      var p1X = 24, p2X = 164, py = 44;

      // Center wooden pillar divider between 1P & 2P columns
      ctx.fillStyle = '#120a06';
      ctx.fillRect(157, 42, 6, 108);
      ctx.fillStyle = '#4e3425';
      ctx.fillRect(158, 42, 4, 108);
      ctx.fillStyle = '#694734';
      ctx.fillRect(158, 42, 1, 108);

      // 1P CYAN & 2P CORAL frosted header ribbons with snow accents
      drawSnowDrift(ctx, p1X + 4, py + 2, 24, 4, true);
      drawSnowDrift(ctx, p1X + 104, py + 2, 24, 4, true);
      fillPanel(ctx, p1X + 26, py, 80, 12, '#3d98be', '#d8f6ff', '#6cc8ea');
      drawText(ctx, '▼ 1P CYAN', p1X + 66, py + 3, { align: 'center', color: '#071824' });

      drawSnowDrift(ctx, p2X + 4, py + 2, 24, 4, true);
      drawSnowDrift(ctx, p2X + 104, py + 2, 24, 4, true);
      fillPanel(ctx, p2X + 26, py, 80, 12, '#c86843', '#ffdfc4', '#e58860');
      drawText(ctx, '■ 2P CORAL', p2X + 66, py + 3, { align: 'center', color: '#210a04' });

      var p1Rows = [
        ['MOVE/JUMP', ['A/D', 'W']],
        ['DROP/FIRE', ['S', 'C']],
        ['DASH',      ['V']],
        ['SLIDE/SLAM',['S+V']],
        ['SKILL/NOOT',['S+C', 'E']]
      ];
      var p2Rows = [
        ['MOVE/JUMP', ['</>', 'UP']],
        ['DROP/FIRE', ['DN', '[']],
        ['DASH',      [']']],
        ['SLIDE/SLAM',['DN+]']],
        ['SKILL/NOOT',['DN+[', '/']]
      ];

      for (var i = 0; i < 5; i++) {
        var ry = py + 16 + i * 17;
        drawText(ctx, p1Rows[i][0], p1X + 4, ry + 3, { color: '#f5efe2', shadow: '#140c08' });
        var k1 = p1Rows[i][1];
        if (k1.length === 2) {
          drawCreamKeycap(ctx, k1[0], p1X + 67, ry, 30);
          drawCreamKeycap(ctx, k1[1], p1X + 101, ry, 26);
        } else {
          drawCreamKeycap(ctx, k1[0], p1X + 75, ry, 46);
        }

        drawText(ctx, p2Rows[i][0], p2X + 4, ry + 3, { color: '#f5efe2', shadow: '#140c08' });
        var k2 = p2Rows[i][1];
        if (k2.length === 2) {
          drawCreamKeycap(ctx, k2[0], p2X + 65, ry, 34);
          drawCreamKeycap(ctx, k2[1], p2X + 103, ry, 24);
        } else {
          drawCreamKeycap(ctx, k2[0], p2X + 75, ry, 46);
        }
      }

      // Lower Timber Tray & Snowy Ledge behind 4 Live Skill Cards
      ctx.fillStyle = '#120a06';
      ctx.fillRect(4, 146, 312, 77);
      ctx.fillStyle = '#472f22';
      ctx.fillRect(5, 147, 310, 75);
      drawSnowDrift(ctx, 4, 143, 62, 6, false);
      drawSnowDrift(ctx, 134, 143, 52, 6, false);
      drawSnowDrift(ctx, 254, 143, 62, 6, false);

      // 4 Live Animated Penguin Skill Cards (warm dark timber interior + color-coded frost borders!)
      var gy = 150;
      var gw = 72;
      var gh = 70;
      var gxs = [10, 86, 162, 238];

      // Card 1: BELLY SLIDE
      fillPanel(ctx, gxs[0], gy, gw, gh, '#201610', '#55eeff', '#35667a');
      drawText(ctx, 'BELLY SLIDE', gxs[0] + gw / 2, gy + 4, { align: 'center', color: '#77eeff' });
      drawPenguinSprite(ctx, 'agile', 'p1', 'slide', t, gxs[0] + gw / 2, gy + 46, 1, 1);
      drawText(ctx, 'GND ↓+DASH', gxs[0] + gw / 2, gy + 50, { align: 'center', color: '#ffffff' });
      drawText(ctx, 'PUSH FLOE!', gxs[0] + gw / 2, gy + 59, { align: 'center', color: PALETTE.gold });

      // Card 2: AGILE SNOWBALL
      fillPanel(ctx, gxs[1], gy, gw, gh, '#201610', '#77ccff', '#345878');
      drawText(ctx, 'SNOWBALL', gxs[1] + gw / 2, gy + 4, { align: 'center', color: '#88ddff' });
      drawPenguinSprite(ctx, 'agile', 'p1', 'fire', t, gxs[1] + 22, gy + 45, 1, 1);
      if (imgReady(assets.vfx.snowball)) {
        var sbf = Math.floor(t * 10) % 2;
        var sbx = gxs[1] + 34 + Math.floor((t * 36) % 24);
        ctx.drawImage(assets.vfx.snowball, sbf * 12, 0, 12, 12, sbx, gy + 28, 12, 12);
      }
      drawText(ctx, 'AGILE ↓+C', gxs[1] + gw / 2, gy + 50, { align: 'center', color: '#ffffff' });
      drawText(ctx, 'CHILL SLOW', gxs[1] + gw / 2, gy + 59, { align: 'center', color: '#88ddff' });

      // Card 3: HEAVY BELLY SLAM
      fillPanel(ctx, gxs[2], gy, gw, gh, '#201610', '#ff7755', '#783a28');
      drawText(ctx, 'BELLY SLAM', gxs[2] + gw / 2, gy + 4, { align: 'center', color: '#ff8866' });
      drawPenguinSprite(ctx, 'heavy', 'p2', 'fall', t, gxs[2] + gw / 2, gy + 42, -1, 1);
      if (imgReady(assets.vfx.shockwave)) {
        var swf = Math.floor(t * 7) % 4;
        ctx.drawImage(assets.vfx.shockwave, swf * 44, 0, 44, 16, gxs[2] + 14, gy + 31, 44, 16);
      }
      drawText(ctx, 'HEAVY AIR', gxs[2] + gw / 2, gy + 50, { align: 'center', color: '#ffffff' });
      drawText(ctx, 'SHOCKWAVE!', gxs[2] + gw / 2, gy + 59, { align: 'center', color: PALETTE.gold });

      // Card 4: HIGH JUMPER GALE FLAP
      fillPanel(ctx, gxs[3], gy, gw, gh, '#201610', '#b88aff', '#5a4088');
      drawText(ctx, 'GALE FLAP', gxs[3] + gw / 2, gy + 4, { align: 'center', color: '#cc9eff' });
      drawPenguinSprite(ctx, 'high-jumper', 'p1', 'double_jump', t, gxs[3] + gw / 2, gy + 44, 1, 1);
      if (imgReady(assets.vfx.gale_gust)) {
        var ggf = Math.floor(t * 9) % 3;
        ctx.drawImage(assets.vfx.gale_gust, ggf * 36, 0, 36, 28, gxs[3] + 18, gy + 19, 36, 28);
      }
      drawText(ctx, 'HI-JMP X2', gxs[3] + gw / 2, gy + 50, { align: 'center', color: '#ffffff' });
      drawText(ctx, 'DEFLECTS!', gxs[3] + gw / 2, gy + 59, { align: 'center', color: PALETTE.gold });

      // Decorative Snow Drifts cleanly tucked outside the card margins (ZERO text overlap!)
      drawSnowDrift(ctx, 0, 212, 8, 11, false);
      drawSnowDrift(ctx, 312, 212, 8, 11, false);
    } else {
      // TAB 2: ALL 7 WEAPONS + ALL 5 POLAR SURPRISES (Snowy Timber Style!)
      var wy0 = 43;
      var cardW = 133;
      var cardH = 24;
      for (var wi = 0; wi < WEAPONS.length; wi++) {
        var w = WEAPONS[wi];
        var col = wi < 4 ? 0 : 1;
        var row = wi < 4 ? wi : (wi - 4);
        var wx = col === 0 ? 25 : 162;
        var wy = wy0 + row * 26;
        fillPanel(ctx, wx, wy, cardW, cardH, '#2b1c14', '#5c4130', '#3d291e');
        // Crisp 16-bit weapon sprite
        drawWeaponSprite(ctx, wi, wx + 14, wy + 12, 1, Math.floor(t * 5 + wi) % 6 === 0, true);
        // Name + Gold Ammo
        drawText(ctx, w.name, wx + 28, wy + 4, { color: '#ffffff', shadow: '#140b07' });
        var ammoTxt = isFinite(w.ammo) ? ('X' + w.ammo) : '∞';
        drawText(ctx, ammoTxt, wx + cardW - 4, wy + 4, { align: 'right', color: PALETTE.gold });
        // KB & RCL pip bars
        drawText(ctx, 'KB', wx + 28, wy + 14, { color: '#6ad8ee' });
        for (var k = 0; k < 5; k++) {
          ctx.fillStyle = k < w.kbRating ? '#55d8f5' : '#403028';
          ctx.fillRect(wx + 41 + k * 4, wy + 15, 3, 5);
        }
        drawText(ctx, 'RCL', wx + 63, wy + 14, { color: '#e67855' });
        for (var r = 0; r < 5; r++) {
          ctx.fillStyle = r < w.recoilRating ? '#ee704b' : '#403028';
          ctx.fillRect(wx + 83 + r * 4, wy + 15, 3, 5);
        }
        drawText(ctx, '+' + w.kbPct + '%', wx + cardW - 4, wy + 14, { align: 'right', color: '#d8ccb8' });
      }

      // 8th slot: Gold-bordered KNOCKBACK % METER callout box!
      var kbX = 162, kbY = wy0 + 3 * 26;
      fillPanel(ctx, kbX, kbY, cardW, cardH, '#362411', PALETTE.gold, '#6b4c1d');
      drawText(ctx, 'KNOCKBACK % METER', kbX + 5, kbY + 4, { color: PALETTE.gold });
      drawText(ctx, '0%→180% LAUNCH!', kbX + 5, kbY + 14, { color: '#fff2cc' });

      // Lower Snowy Timber Trough: 5 MID-MATCH POLAR SURPRISES!
      ctx.fillStyle = '#120a06';
      ctx.fillRect(4, 154, 312, 70);
      ctx.fillStyle = '#472f22';
      ctx.fillRect(5, 155, 310, 68);
      drawSnowDrift(ctx, 2, 151, 34, 6, false);
      drawSnowDrift(ctx, 266, 151, 52, 6, false);

      // Header tab tucked cleanly on top-left snowbank
      fillPanel(ctx, 14, 148, 174, 12, '#1d130e', '#5a3f2d');
      drawText(ctx, '5 MID-MATCH POLAR SURPRISES', 101, 151, { align: 'center', color: '#ffffff' });

      var evs = [
        { name: 'ORCA',      desc: 'LEAPS GAP', col: '#55eeff', icon: 'icon-orca' },
        { name: 'BLIZZARD',  desc: 'WIND PUSH', col: '#7ec4ff', icon: 'icon-blizzard' },
        { name: 'GOLD FISH', desc: '1.8X ROF',  col: '#ffd655', icon: 'icon-goldfish' },
        { name: 'CRACK ICE', desc: 'SHATTERS',  col: '#ff6e5a', icon: 'icon-crackice' },
        { name: 'AURORA',    desc: 'LOW GRAV',  col: '#77ee88', icon: 'icon-aurora' }
      ];
      for (var ei = 0; ei < 5; ei++) {
        var ex = 10 + ei * 61;
        var ey = 162;
        var ew = 58;
        var eh = 58;
        fillPanel(ctx, ex, ey, ew, eh, '#201610', evs[ei].col, '#3b291e');
        drawText(ctx, evs[ei].name, ex + ew / 2, ey + 4, { align: 'center', color: evs[ei].col });
        var icImg = assets.ui[evs[ei].icon];
        if (imgReady(icImg)) {
          ctx.drawImage(icImg, Math.round(ex + (ew - icImg.width) / 2), Math.round(ey + 16 + (19 - icImg.height) / 2));
        }
        drawText(ctx, evs[ei].name, ex + ew / 2, ey + 38, { align: 'center', color: '#ffffff' });
        drawText(ctx, evs[ei].desc, ex + ew / 2, ey + 47, { align: 'center', color: evs[ei].col });
      }

      // Snowdrifts tucked cleanly outside left & right card borders (ZERO text overlap!)
      drawSnowDrift(ctx, 0, 213, 8, 10, false);
      drawSnowDrift(ctx, 312, 213, 8, 10, false);
    }

    // Crisp Dark Footer Strip matching reference (zero right-edge clip!)
    ctx.fillStyle = '#070d18';
    ctx.fillRect(0, H - 15, W, 15);
    ctx.fillStyle = '#263a54';
    ctx.fillRect(0, H - 15, W, 1);
    drawText(ctx, 'A/D', 6, H - 11, { color: PALETTE.gold });
    drawText(ctx, 'SWITCH TAB', 27, H - 11, { color: '#ffffff' });
    drawText(ctx, '[C]', 126, H - 11, { color: PALETTE.gold });
    drawText(ctx, 'BACK', 147, H - 11, { color: '#ffffff' });
    drawText(ctx, 'PAUSE IN MATCH', W - 6, H - 11, { align: 'right', color: '#d8e8f8' });
    drawText(ctx, 'ESC', W - 94, H - 11, { align: 'right', color: PALETTE.gold });

    uiRects.push({
      x: 118, y: H - 18, w: 68, h: 18,
      onClick: function () { audio.uiCancel(); game.screen = 'TITLE'; }
    });
  }

  function renderSettings(ctx) {
    // Full-bleed scenic Antarctic background to y=0 (ZERO black header bar!)
    drawScenicMenuBg(ctx, 'layers', 0.56);
    drawSnowflakesOverlay(ctx, 0.45);

    drawFloatingTitle(ctx, 'SETTINGS', W / 2, 6, { scale: 2, align: 'center' });

    var px = 28, py = 26, pw = 264, ph = 192;
    fillPanel(ctx, px, py, pw, ph, 'rgba(12, 24, 44, 0.90)', PALETTE.cyan, '#234267');

    var speedLabel = settings.gameSpeed === 'RELAXED' ? 'RELAXED 82%' : (settings.gameSpeed === 'FAST' ? 'FAST 100%' : 'NORMAL 92%');
    var rows = [
      { label: 'PLAYER MARKERS', value: settings.markerSize, preview: true },
      { label: 'CPU LEVEL',      value: settings.cpuLevel },
      { label: 'GAME SPEED',     value: speedLabel },
      { label: 'LIVES',          value: String(settings.lives) + ' STOCKS' },
      { label: 'START GUN',      value: settings.startGun },
      { label: 'CHAOS MODE',     value: settings.chaosMode },
      { label: 'SURPRISES',      value: settings.surprises ? 'ON' : 'OFF' },
      { label: 'SOUND FX',       value: settings.sfx ? 'ON' : 'OFF' },
      { label: 'RESTORE DEFAULTS', value: 'RESET', action: true },
      { label: 'BACK TO TITLE',  value: 'EXIT', action: true }
    ];

    for (var i = 0; i < rows.length; i++) {
      var ry = py + 6 + i * 18;
      var sel = game.settingsIdx === i;
      if (sel) {
        fillPanel(ctx, px + 7, ry, pw - 14, 16, '#1d3a60', PALETTE.cyan);
      } else {
        fillPanel(ctx, px + 7, ry, pw - 14, 16, '#112038', '#243a5a');
      }
      drawText(ctx, (sel ? '▶ ' : '  ') + rows[i].label, px + 13, ry + 4, {
        color: sel ? '#ffffff' : '#bfd4eb'
      });

      if (rows[i].action) {
        drawText(ctx, '[' + rows[i].value + ']', px + pw - 14, ry + 4, {
          align: 'right', color: sel ? PALETTE.gold : PALETTE.muted
        });
      } else {
        drawText(ctx, '< ' + rows[i].value + ' >', px + pw - 14, ry + 4, {
          align: 'right', color: sel ? PALETTE.cyan : PALETTE.gold
        });
      }

      if (rows[i].preview) {
        drawPlayerMarker(ctx, 0, px + 136, ry + 4, settings.markerSize === 'LARGE');
        drawPlayerMarker(ctx, 1, px + 150, ry + 4, settings.markerSize === 'LARGE');
      }

      (function (idx, y0) {
        uiRects.push({
          x: px + 7, y: y0, w: pw - 14, h: 16,
          onHover: function () {
            if (game.settingsIdx !== idx) { game.settingsIdx = idx; audio.uiMove(); }
          },
          onClick: function () {
            game.settingsIdx = idx;
            changeSettingRow(idx, 1, true);
          }
        });
      })(i, ry);
    }

    ctx.fillStyle = 'rgba(6, 12, 24, 0.85)';
    ctx.fillRect(0, H - 16, W, 16);
    ctx.fillStyle = '#284569';
    ctx.fillRect(0, H - 16, W, 1);
    drawText(ctx, 'W/S ROW   A/D CHANGE   C CONFIRM', 8, H - 11, { color: PALETTE.cyan });
    drawText(ctx, 'ESC BACK', W - 8, H - 11, { align: 'right', color: PALETTE.muted });
  }

  function renderMapVote(ctx) {
    var t = game.time;
    var mv = game.mapVote;
    // Full-bleed scenic Antarctic sky bleeding cleanly to y=0 (ZERO black header bar!)
    var previewStage = STAGES[mv.winnerIdx >= 0 ? mv.winnerIdx : mv.p1Idx] || STAGES[0];
    drawScenicMenuBg(ctx, previewStage.id, 0.48);
    drawSnowflakesOverlay(ctx, 0.45);

    // Bold Frameless Floating Title!
    drawFloatingTitle(ctx, 'MAP VOTE', W / 2, 6, { scale: 2, align: 'center' });
    drawText(ctx, 'GRAND ARENAS · WIDE SIDE GAPS!', W / 2, 24, {
      align: 'center', color: '#e4f6ff', outline: '#070e1d'
    });

    // 3 Arena Cards
    var cardW = 92;
    var cardH = 138;
    var cardY = 42;
    var xs = [12, 114, 216];

    var tieHighlight = mv.tieTimer > 0 ? (Math.floor(t * 16) % 2 === 0 ? mv.p1Idx : mv.p2Idx) : -1;

    for (var i = 0; i < STAGES.length; i++) {
      var st = STAGES[i];
      var cx = xs[i];
      var isWinner = mv.winnerIdx === i;
      var isTieFlash = tieHighlight === i;
      var p1On = mv.p1Idx === i;
      var p2On = game.mode === '2p' && mv.p2Idx === i;

      var border = '#365278';
      var fill = 'rgba(17, 30, 52, 0.92)';
      if (isWinner || isTieFlash) {
        border = PALETTE.gold;
        fill = 'rgba(26, 42, 72, 0.95)';
      } else if (p1On) {
        border = PALETTE.cyan;
        fill = 'rgba(22, 39, 68, 0.95)';
      } else if (p2On) {
        border = PALETTE.coral;
        fill = 'rgba(28, 36, 60, 0.95)';
      }

      if (isWinner) {
        ctx.fillStyle = 'rgba(255, 214, 85, 0.25)';
        ctx.fillRect(cx - 3, cardY - 3, cardW + 6, cardH + 6);
      }
      fillPanel(ctx, cx, cardY, cardW, cardH, fill, border, isWinner ? '#fff1aa' : '#284569');
      if (!isWinner && p1On && p2On) {
        ctx.fillStyle = PALETTE.coral;
        ctx.fillRect(cx + Math.floor(cardW / 2), cardY, Math.ceil(cardW / 2), 2);
        ctx.fillRect(cx + cardW - 1, cardY, 1, cardH);
        ctx.fillRect(cx + Math.floor(cardW / 2), cardY + cardH - 1, Math.ceil(cardW / 2), 1);
      }

      if (isWinner) {
        fillPanel(ctx, cx + 10, cardY - 8, cardW - 20, 13, PALETTE.gold, '#fff6cc');
        drawText(ctx, 'SELECTED!', cx + cardW / 2, cardY - 5, { align: 'center', color: '#1b1102' });
      }

      drawText(ctx, st.tag, cx + cardW / 2, cardY + 7, { align: 'center', color: PALETTE.muted });
      drawText(ctx, st.name, cx + cardW / 2, cardY + 18, { align: 'center', color: '#ffffff', shadow: '#070c18' });

      // Live Miniature Stage Thumbnail (80x60) using crisp 160x120 custom arena preview!
      var tx = cx + 6;
      var ty = cardY + 30;
      var tw = 80;
      var th = 60;
      ctx.fillStyle = PALETTE.outline;
      ctx.fillRect(tx - 1, ty - 1, tw + 2, th + 2);
      var stThumb = (assets.stageThumbs && assets.stageThumbs[st.id]) || assets.stages[st.id];
      if (imgReady(stThumb)) {
        ctx.drawImage(stThumb, 0, 0, stThumb.width, stThumb.height, tx, ty, tw, th);
      } else {
        ctx.fillStyle = '#0d1b33';
        ctx.fillRect(tx, ty, tw, th);
      }
      drawMiniStagePlatforms(ctx, st, tx, ty, tw, th);

      // Trait pill
      var isFloeCard = st.id === 'gaps';
      var traitBg = isWinner ? PALETTE.gold : (isFloeCard ? '#243a59' : '#1c304f');
      var traitFg = isWinner ? '#181004' : (isFloeCard ? PALETTE.gold : '#b7cee6');
      fillPanel(ctx, cx + 12, cardY + 98, cardW - 24, 13, traitBg, isWinner ? '#fff2aa' : (isFloeCard ? PALETTE.gold : '#2e4a6e'));
      drawText(ctx, st.trait, cx + cardW / 2, cardY + 101, { align: 'center', color: traitFg });

      // P1 / P2 Vote Badges
      if (p1On && p2On) {
        fillPanel(ctx, cx + 8, cardY + 117, 36, 13, PALETTE.cyan, '#ffffff');
        drawText(ctx, (mv.p1Locked ? '✓' : '▼') + 'P1', cx + 26, cardY + 120, { align: 'center', color: '#07131e' });
        fillPanel(ctx, cx + 48, cardY + 117, 36, 13, PALETTE.coral, '#ffddcc');
        drawText(ctx, (mv.p2Locked ? '✓' : '■') + 'P2', cx + 66, cardY + 120, { align: 'center', color: '#1f0805' });
      } else if (p1On) {
        fillPanel(ctx, cx + 24, cardY + 117, 44, 13, PALETTE.cyan, '#ffffff');
        drawText(ctx, (mv.p1Locked ? '✓ ' : '▼ ') + 'P1', cx + 46, cardY + 120, { align: 'center', color: '#07131e' });
      } else if (p2On) {
        fillPanel(ctx, cx + 24, cardY + 117, 44, 13, PALETTE.coral, '#ffddcc');
        drawText(ctx, (mv.p2Locked ? '✓ ' : '■ ') + 'P2', cx + 46, cardY + 120, { align: 'center', color: '#1f0805' });
      }

      (function (idx, x0) {
        uiRects.push({
          x: x0, y: cardY, w: cardW, h: cardH,
          onHover: function () {
            if (mv.winnerIdx >= 0 || mv.tieTimer > 0) return;
            if (!mv.p1Locked && mv.p1Idx !== idx) { mv.p1Idx = idx; audio.uiMove(); }
            else if (game.mode === '2p' && mv.p1Locked && !mv.p2Locked && mv.p2Idx !== idx) { mv.p2Idx = idx; audio.uiMove(); }
          },
          onClick: function () {
            if (mv.winnerIdx >= 0 || mv.tieTimer > 0) return;
            if (game.mode === '1p') {
              mv.p1Idx = idx; mv.p1Locked = true; mv.winnerIdx = idx; mv.lockTimer = 0.7;
              audio.uiConfirm();
            } else if (!mv.p1Locked) {
              mv.p1Idx = idx; mv.p1Locked = true; audio.uiConfirm();
            } else if (!mv.p2Locked) {
              mv.p2Idx = idx; mv.p2Locked = true; audio.uiConfirm();
              if (mv.p1Idx === mv.p2Idx) { mv.winnerIdx = mv.p1Idx; mv.lockTimer = 0.7; }
              else mv.tieTimer = 0.45;
            }
          }
        });
      })(i, cx);
    }

    // Discovery Tip Banner linked directly below Broken Floe card (always readable before match start!)
    var floeFocused = (mv.winnerIdx === 1) || (mv.p1Idx === 1) || (game.mode === '2p' && mv.p2Idx === 1);
    var tipBorder = floeFocused ? PALETTE.gold : PALETTE.cyan;
    var tipTextCol = floeFocused ? PALETTE.gold : '#c8f5ff';
    fillPanel(ctx, 44, 183, 232, 15, 'rgba(11, 22, 42, 0.94)', tipBorder);
    // Tiny visual connector triangle pointing up to the center Broken Floe card
    ctx.fillStyle = tipBorder;
    ctx.fillRect(W / 2 - 2, 181, 4, 2);
    drawText(ctx, 'BELLY SLIDE TO PUSH THE FLOE', W / 2, 187, { align: 'center', color: tipTextCol });

    // Status Banner
    var statusText = mv.winnerIdx >= 0
      ? ('PLAYING: ' + STAGES[mv.winnerIdx].name)
      : (mv.tieTimer > 0 ? 'TIE BREAKER...' : (game.mode === '1p' ? 'CHOOSE YOUR ARENA' : 'BOTH PLAYERS VOTE!'));
    fillPanel(ctx, 56, 202, 208, 16, 'rgba(12, 22, 41, 0.92)', mv.winnerIdx >= 0 ? PALETTE.gold : '#365278');
    drawText(ctx, statusText, W / 2, 207, { align: 'center', color: mv.winnerIdx >= 0 ? PALETTE.gold : '#d8e9fa' });

    // Footer
    ctx.fillStyle = 'rgba(6, 12, 24, 0.85)';
    ctx.fillRect(0, H - 16, W, 16);
    ctx.fillStyle = '#284569';
    ctx.fillRect(0, H - 16, W, 1);
    if (game.mode === '1p') {
      drawText(ctx, 'A/D SELECT   C CONFIRM', 8, H - 11, { color: PALETTE.cyan });
      drawText(ctx, 'ESC BACK', W - 8, H - 11, { align: 'right', color: PALETTE.muted });
    } else {
      drawText(ctx, 'P1 A/D C VOTE', 8, H - 11, { color: PALETTE.cyan });
      drawText(ctx, 'P2 </> [ VOTE', W - 8, H - 11, { align: 'right', color: PALETTE.coral });
    }
  }

  // Helper: Frosted Ice-Steel Fighter Portrait Frame with Dripping Corner Icicles!
  function drawFrostedPortraitBox(ctx, x, y, size, imgKey, flipX, accentCol, isReady) {
    // Outer shadow + frosted steel-ice border
    ctx.fillStyle = '#07101f';
    ctx.fillRect(x - 1, y - 1, size + 2, size + 2);
    ctx.fillStyle = isReady ? accentCol : '#7ba6c8';
    ctx.fillRect(x, y, size, size);
    ctx.fillStyle = isReady ? '#ffffff' : '#d6f2ff';
    ctx.fillRect(x + 1, y + 1, size - 2, 2);
    ctx.fillStyle = '#244060';
    ctx.fillRect(x + 2, y + 2, size - 4, size - 4);
    ctx.fillStyle = '#0c182c';
    ctx.fillRect(x + 4, y + 4, size - 8, size - 8);

    // Draw crisp 64x64 portrait inside (x+5, y+5, size-10)
    var pImg = assets.ui[imgKey];
    var inner = size - 10;
    if (imgReady(pImg)) {
      ctx.save();
      if (flipX) {
        ctx.translate(x + 5 + inner, y + 5);
        ctx.scale(-1, 1);
        ctx.drawImage(pImg, 0, 0, inner, inner);
      } else {
        ctx.drawImage(pImg, x + 5, y + 5, inner, inner);
      }
      ctx.restore();
    }

    // Crisp icy corner rivets + tiny hanging pixel icicles at top corners!
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x + 2, y + 2, 11, 2);
    ctx.fillRect(x + size - 13, y + 2, 11, 2);
    // Tiny hanging icicles left & right top inner corners
    var iciclePts = [x + 5, x + 9, x + size - 10, x + size - 6];
    for (var ii = 0; ii < iciclePts.length; ii++) {
      var il = ii % 2 === 0 ? 5 : 3;
      ctx.fillStyle = '#a8e4ff';
      ctx.fillRect(iciclePts[ii], y + 4, 2, il);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(iciclePts[ii], y + 4, 1, il - 1);
    }
    if (isReady) {
      fillPanel(ctx, x + Math.floor(size / 2) - 22, y + size - 11, 44, 10, accentCol, '#ffffff');
      drawText(ctx, '✓ READY', x + Math.floor(size / 2), y + size - 9, { align: 'center', color: '#07131e' });
    }
  }

  function renderCharSelect(ctx) {
    var t = game.time;
    var cs = game.charSel;
    var stage = STAGE_MAP[game.stageId] || STAGES[0];
    var roster = [
      { key: 'agile',       shortName: 'AGILE',     fullName: 'AGILE',     stats: CLASSES[0].stats, sk1: '↓+C SNOWBALL', sk2: '↓+V SLIDE' },
      { key: 'heavy',       shortName: 'HEAVY',     fullName: 'HEAVY',     stats: CLASSES[1].stats, sk1: 'AIR ↓+V SLAM', sk2: '↓+V SLIDE' },
      { key: 'high-jumper', shortName: 'HI-JUMPER', fullName: 'HI-JUMPER', stats: CLASSES[2].stats, sk1: 'X2 GALE FLAP', sk2: 'GLIDE+SLIDE' },
      { key: 'random',      shortName: 'RANDOM',    fullName: 'RANDOM ?',  stats: null,             sk1: 'MYSTERY PICK', sk2: 'SURPRISE!' }
    ];

    var p1R = roster[cs.p1Idx] || roster[0];
    var p2R = roster[cs.p2Idx] || roster[1];
    var isMirror = cs.p1Idx < 3 && cs.p1Idx === cs.p2Idx;

    // 1. Starry Snowy Alpine Peak Backdrop (matching Fighter VS mockup!)
    if (imgReady(assets.ui['charsel-bg'])) {
      ctx.drawImage(assets.ui['charsel-bg'], 0, 0, W, H);
    } else {
      drawScenicMenuBg(ctx, stage.id, 0.50);
    }
    drawSnowflakesOverlay(ctx, 0.35);

    // 2. Top P1 & P2/CPU Nameplates (y=5..15)
    drawText(ctx, '◀ 1P ' + p1R.shortName, 6, 6, { color: '#ffffff', outline: '#070f1d' });
    drawText(ctx, '◀ 1P', 6, 6, { color: PALETTE.cyan, outline: '#070f1d' });

    var p2Prefix = game.mode === '1p' ? 'CPU' : '2P';
    drawText(ctx, p2Prefix + ' ' + p2R.shortName + ' ▶', W - 6, 6, { align: 'right', color: '#ffffff', outline: '#070f1d' });
    drawText(ctx, '▶', W - 6, 6, { align: 'right', color: PALETTE.gold, outline: '#070f1d' });

    // 3. BIG Frosted-Ice Portrait Frames (Left P1: x=7..81, Right P2/CPU: x=239..313, y=18..92)
    drawFrostedPortraitBox(ctx, 7, 18, 74, 'portrait-big-' + p1R.key, false, PALETTE.cyan, cs.p1Ready);
    drawFrostedPortraitBox(ctx, 239, 18, 74, 'portrait-big-' + p2R.key, p2R.key !== 'random', PALETTE.coral, game.mode === '2p' && cs.p2Ready);

    if (isMirror) {
      fillPanel(ctx, 250, 14, 52, 10, PALETTE.coral, '#ffeecc');
      drawText(ctx, 'ALT COLOR', 276, 16, { align: 'center', color: '#1d0804' });
    }

    // 4. Center Top: Icy VS Emblem + [ STAGE SELECT ] Live Preview Box!
    if (imgReady(assets.ui['vs-badge'])) {
      var vsImg = assets.ui['vs-badge'];
      ctx.drawImage(vsImg, Math.round((W - vsImg.width) / 2), 2);
    } else {
      drawFloatingTitle(ctx, 'VS', W / 2, 5, { scale: 2, align: 'center' });
    }

    drawText(ctx, 'STAGE SELECT', W / 2, 35, { align: 'center', color: '#ffffff', outline: '#070f1d' });

    // Bracketed live stage preview ([  thumb  ]) — clickable to cycle stages right here!
    var stBoxX = 126, stBoxY = 44, stBoxW = 68, stBoxH = 40;
    // White-outlined [ and ] brackets
    ctx.fillStyle = '#070f1d';
    ctx.fillRect(stBoxX - 7, stBoxY + 5, 6, 30);
    ctx.fillRect(stBoxX + stBoxW + 1, stBoxY + 5, 6, 30);
    ctx.fillStyle = '#eef8ff';
    ctx.fillRect(stBoxX - 6, stBoxY + 6, 4, 2);
    ctx.fillRect(stBoxX - 6, stBoxY + 6, 2, 28);
    ctx.fillRect(stBoxX - 6, stBoxY + 32, 4, 2);
    ctx.fillRect(stBoxX + stBoxW + 2, stBoxY + 6, 4, 2);
    ctx.fillRect(stBoxX + stBoxW + 4, stBoxY + 6, 2, 28);
    ctx.fillRect(stBoxX + stBoxW + 2, stBoxY + 32, 4, 2);

    fillPanel(ctx, stBoxX, stBoxY, stBoxW, stBoxH, '#0d1b30', PALETTE.gold, '#fff2aa');
    var stThumb = (assets.stageThumbs && assets.stageThumbs[stage.id]) || assets.stages[stage.id];
    if (imgReady(stThumb)) {
      ctx.drawImage(stThumb, stBoxX + 2, stBoxY + 2, stBoxW - 4, stBoxH - 4);
    }
    drawText(ctx, stage.name, W / 2, 87, { align: 'center', color: PALETTE.gold, outline: '#070f1d' });

    uiRects.push({
      x: stBoxX - 6, y: stBoxY, w: stBoxW + 12, h: stBoxH + 14,
      onClick: function () {
        if (cs.launchTimer > 0) return;
        var curI = Math.max(0, STAGES.findIndex(function (s) { return s.id === game.stageId; }));
        game.stageId = STAGES[(curI + 1) % STAGES.length].id;
        audio.uiMove();
      }
    });

    // 5. Left & Right STATS & SKILLS Cards (y=96..188, w=78)
    function drawStatsCard(bx, by, rObj, borderCol, titleCol, barCol, isP2) {
      fillPanel(ctx, bx, by, 78, 92, 'rgba(10, 19, 36, 0.94)', borderCol, '#213a5c');
      drawText(ctx, 'STATS&SKILLS', bx + 39, by + 6, { align: 'center', color: titleCol });
      var labels = ['SPD', 'JMP', 'WT'];
      var vals = rObj.stats ? [rObj.stats.spd, rObj.stats.jmp, rObj.stats.wt] : null;
      for (var si = 0; si < 3; si++) {
        var ry = by + 20 + si * 13;
        drawText(ctx, labels[si], bx + 5, ry, { color: '#eaf4ff' });
        for (var seg = 0; seg < 5; seg++) {
          var lit = vals ? (seg < vals[si]) : (Math.floor(t * 7 + seg + si) % 3 === 0);
          ctx.fillStyle = lit ? barCol : '#223149';
          ctx.fillRect(bx + 29 + seg * 8, ry, 6, 7);
          if (lit) {
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(bx + 29 + seg * 8, ry, 6, 1);
          }
        }
      }
      // Divider line
      ctx.fillStyle = '#203654';
      ctx.fillRect(bx + 5, by + 61, 68, 1);
      drawText(ctx, rObj.sk1, bx + 39, by + 67, { align: 'center', color: isP2 ? PALETTE.gold : '#99f0ff' });
      drawText(ctx, rObj.sk2, bx + 39, by + 79, { align: 'center', color: '#d5e9ff' });
    }
    drawStatsCard(6, 96, p1R, PALETTE.cyan, PALETTE.coral, '#48d6f5', false);
    drawStatsCard(236, 96, p2R, PALETTE.coral, PALETTE.cyan, '#f27844', true);

    // 6. Center 4-Slot Fighter Roster Row (AGILE | HEAVY | HIGH JUMPER | ? RANDOM)
    var tileW = 30, tileH = 30, tileY = 123;
    var tileXs = [95, 128, 161, 194];
    for (var ri = 0; ri < 4; ri++) {
      var tx = tileXs[ri];
      var p1On = cs.p1Idx === ri;
      var p2On = cs.p2Idx === ri;

      // Floating Pointer Arrows above tiles (y=102..121)
      if (p1On && p2On) {
        drawText(ctx, '1P', tx + 8, 105, { align: 'center', color: PALETTE.cyan, outline: '#070f1d' });
        drawText(ctx, '▼', tx + 8, 114, { align: 'center', color: PALETTE.cyan, outline: '#070f1d' });
        drawText(ctx, game.mode === '1p' ? 'CP' : '2P', tx + 23, 105, { align: 'center', color: PALETTE.gold, outline: '#070f1d' });
        drawText(ctx, '▼', tx + 23, 114, { align: 'center', color: PALETTE.gold, outline: '#070f1d' });
      } else if (p1On) {
        drawText(ctx, '1P', tx + 15, 105, { align: 'center', color: PALETTE.cyan, outline: '#070f1d' });
        drawText(ctx, '▼', tx + 15, 114, { align: 'center', color: PALETTE.cyan, outline: '#070f1d' });
      } else if (p2On) {
        drawText(ctx, p2Prefix, tx + 15, 105, { align: 'center', color: PALETTE.gold, outline: '#070f1d' });
        drawText(ctx, '▼', tx + 15, 114, { align: 'center', color: PALETTE.gold, outline: '#070f1d' });
      } else if (ri === 2) {
        drawText(ctx, 'HIGH', tx + 15, 104, { align: 'center', color: '#d8e8fa', outline: '#070f1d' });
        drawText(ctx, 'JMP', tx + 15, 113, { align: 'center', color: '#d8e8fa', outline: '#070f1d' });
      } else if (ri === 3) {
        drawText(ctx, '?', tx + 15, 108, { align: 'center', color: '#ff66cc', outline: '#070f1d', scale: 1 });
      }

      // Square Tile Frame
      var tBorder = (p1On && p2On) ? PALETTE.cyan : (p1On ? PALETTE.cyan : (p2On ? PALETTE.gold : '#c8dff5'));
      fillPanel(ctx, tx, tileY, tileW, tileH, '#0d192c', tBorder);
      if (p1On && p2On) {
        ctx.fillStyle = PALETTE.gold;
        ctx.fillRect(tx + 15, tileY, 15, 1);
        ctx.fillRect(tx + tileW - 1, tileY, 1, tileH);
        ctx.fillRect(tx + 15, tileY + tileH - 1, 15, 1);
      }
      var tImg = assets.ui['tile-' + roster[ri].key];
      if (imgReady(tImg)) {
        ctx.drawImage(tImg, tx + 1, tileY + 1, 28, 28);
      }

      (function (idx, x0) {
        uiRects.push({
          x: x0, y: tileY - 12, w: tileW, h: tileH + 14,
          onHover: function () {
            if (cs.launchTimer > 0) return;
            if (!cs.p1Ready && cs.p1Idx !== idx) { cs.p1Idx = idx; audio.uiMove(); }
            else if (game.mode === '2p' && cs.p1Ready && !cs.p2Ready && cs.p2Idx !== idx) { cs.p2Idx = idx; audio.uiMove(); }
          },
          onClick: function () {
            if (cs.launchTimer > 0) return;
            if (!cs.p1Ready) {
              cs.p1Idx = idx; cs.p1Ready = true; audio.uiConfirm();
              if (game.mode === '1p') { cs.p2Ready = true; cs.launchTimer = 0.45; }
            } else if (game.mode === '2p' && !cs.p2Ready) {
              cs.p2Idx = idx; cs.p2Ready = true; audio.uiConfirm();
              cs.launchTimer = 0.45;
            }
          }
        });
      })(ri, tx);
    }

    // Center Compact Mode / CPU Swap Pill right below the 4 roster tiles (y=161..182)
    if (game.mode === '1p') {
      fillPanel(ctx, 102, 162, 116, 20, 'rgba(13, 25, 46, 0.92)', '#3c5d87');
      drawText(ctx, 'CPU: ' + settings.cpuLevel, 160, 165, { align: 'center', color: PALETTE.gold });
      drawText(ctx, '</> SWAP CPU CLASS', 160, 173, { align: 'center', color: '#9fc2e6' });
      uiRects.push({
        x: 102, y: 162, w: 116, h: 20,
        onClick: function () {
          if (cs.launchTimer > 0) return;
          cs.p2Idx = (cs.p2Idx + 1) % 4;
          audio.uiMove();
        }
      });
    } else {
      var stMsg = (cs.p1Ready && cs.p2Ready) ? 'FIGHT STARTING!' : (cs.p1Ready ? 'P2 PRESS [ READY' : 'BOTH PICK CLASS');
      fillPanel(ctx, 102, 164, 116, 16, 'rgba(13, 25, 46, 0.92)', (cs.p1Ready && cs.p2Ready) ? PALETTE.gold : '#3c5d87');
      drawText(ctx, stMsg, 160, 169, { align: 'center', color: (cs.p1Ready && cs.p2Ready) ? PALETTE.gold : '#d8eeff' });
    }

    // 7. Bottom Arcade Banner: CHARACTER SELECT + Key Hints!
    ctx.fillStyle = '#091224';
    ctx.fillRect(0, 193, W, H - 193);
    ctx.fillStyle = '#26446b';
    ctx.fillRect(0, 193, W, 1);

    drawFloatingTitle(ctx, 'CHARACTER SELECT', W / 2, 199, {
      scale: 2,
      align: 'center',
      gradientColors: ['#ffffff', '#e8fcff', '#a8f2ff', '#62d9ff', '#3bb4e8', '#2a8ec8', '#1d6aa3']
    });

    var footHint = game.mode === '1p'
      ? 'P1 A/D: CHOOSE · C: READY · </> CPU · ESC: BACK'
      : 'P1 A/D C · P2 </> [ · V/]: UNDO · ESC: BACK';
    drawText(ctx, footHint, W / 2, 224, { align: 'center', color: '#cfe4fa' });
  }

  function renderArenaWorld(ctx) {
    var stage = STAGE_MAP[game.stageId] || STAGES[0];
    var stageImg = assets.stages[stage.id];
    var t = game.time;

    var shakeX = 0;
    var shakeY = 0;
    if (game.shakeTime > 0 && game.shakeMag > 0) {
      shakeX = Math.round((Math.random() - 0.5) * 2 * game.shakeMag);
      shakeY = Math.round((Math.random() - 0.5) * 2 * game.shakeMag);
    }

    // 1. AMBIENT STAGE SKY / ABYSS BACKDROP
    ctx.fillStyle = stage.bgColor || '#040b18';
    ctx.fillRect(0, 0, W, H);
    if (!stage.customArt) {
      if (imgReady(stageImg)) {
        var bx = Math.round(shakeX * 0.35);
        var by = Math.round(shakeY * 0.35);
        ctx.drawImage(stageImg, 0, 0, W, H, bx, by, W, H);
      } else {
        drawStarrySky(ctx, t);
      }
    }

    // Low Gravity Aurora Sky Intensifier!
    if (game.lowGravityTimer > 0) {
      var aFade = Math.min(1, game.lowGravityTimer);
      for (var ax = 0; ax < W; ax += 6) {
        var wave = Math.sin(ax * 0.04 + t * 2.8) * 14 + Math.cos(ax * 0.025 - t * 1.9) * 9;
        var ay = Math.round(24 + wave);
        ctx.fillStyle = 'rgba(80, 255, 190, ' + (0.16 * aFade).toFixed(2) + ')';
        ctx.fillRect(ax, ay, 6, 36);
        ctx.fillStyle = 'rgba(170, 110, 255, ' + (0.14 * aFade).toFixed(2) + ')';
        ctx.fillRect(ax, ay - 10, 6, 18);
      }
    }

    // 2. WORLD-SPACE DYNAMIC CAMERA TRANSFORM (zoom ∈ [0.45, 1.05])
    ctx.save();
    ctx.translate(Math.round(W * 0.5 + shakeX), Math.round(H * 0.5 + shakeY));
    ctx.scale(game.cam.zoom, game.cam.zoom);
    ctx.translate(-game.cam.x, -game.cam.y);

    // Custom Hand-Drawn World-Space Arena Map (660x350 pixel-locked to platform hitboxes!)
    if (stage.customArt && imgReady(stageImg)) {
      ctx.drawImage(stageImg, 0, 0, WORLD_W, WORLD_H);
    }

    // Subtle open-sea water horizon & animated polar ripples in world space
    ctx.fillStyle = stage.customArt ? 'rgba(14, 34, 58, 0.42)' : 'rgba(7, 22, 46, 0.72)';
    ctx.fillRect(-260, SEA_Y, WORLD_W + 520, 240);
    ctx.fillStyle = stage.customArt ? 'rgba(180, 236, 255, 0.34)' : 'rgba(85, 220, 255, 0.35)';
    ctx.fillRect(-260, SEA_Y, WORLD_W + 520, 2);
    for (var wy = SEA_Y + 6; wy < SEA_Y + 70; wy += 8) {
      var wShift = Math.round(Math.sin(t * 2.4 + wy * 0.3) * 10);
      ctx.fillStyle = 'rgba(120, 200, 240, 0.24)';
      for (var wx = -120; wx < WORLD_W + 120; wx += 74) {
        ctx.fillRect(wx + wShift, wy, 28, 1);
      }
    }

    // Orca Ambush Warning Ripples in Center Sea!
    if (game.orca && game.orca.phase === 'warning') {
      var pulseW = 24 + Math.round(Math.sin(t * 22) * 8);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(ARENA_CX - pulseW, SEA_Y - 1, pulseW * 2, 3);
      ctx.fillStyle = PALETTE.cyan;
      ctx.fillRect(ARENA_CX - pulseW - 6, SEA_Y + 2, (pulseW + 6) * 2, 2);
      // Warning dorsal fin poking out!
      var finY = Math.round(SEA_Y - 8 - Math.sin(game.orca.timer * 8) * 3);
      ctx.fillStyle = '#091220';
      ctx.fillRect(ARENA_CX - 5, finY, 10, 9);
      ctx.fillStyle = '#1f3454';
      ctx.fillRect(ARENA_CX - 3, finY + 1, 6, 7);
    }

    // Custom Crisp 16-Bit Themed Platforms / Custom-Art Live State Overlays (EXACT hitbox match!)
    for (var pli = 0; pli < stage.platforms.length; pli++) {
      drawStagePlatform(ctx, stage.platforms[pli], stage.theme, game.platformStates[pli], t, !!stage.customArt);
    }
    // Movable Push Floe in Broken Floe center channel (reads exact live physics position!)
    if (game.pushFloe) {
      drawPushFloe(ctx, game.pushFloe, t);
    }

    // Dash afterimages
    for (var ai = 0; ai < game.afterimages.length; ai++) {
      var aft = game.afterimages[ai];
      var alpha = 0.45 * (1 - aft.timer / aft.duration);
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      drawPenguinSprite(ctx, aft.classId, aft.team, 'dash', 0, aft.x, aft.y, aft.facing, 1);
      ctx.restore();
    }

    // Crates (Normal + Golden Fish Crates!)
    for (var cri = 0; cri < game.crates.length; cri++) {
      var cr = game.crates[cri];
      var cx = Math.round(cr.x);
      var cy = Math.round(cr.y);
      if (cr.state === 'parachute') {
        var pKey = cr.golden ? 'golden_crate_parachute' : 'crate_parachute';
        var cpImg = assets.vfx[pKey];
        if (imgReady(cpImg)) {
          var pf = Math.floor((cr.timer * 1000) / VFX_META[pKey].ms) % 4;
          ctx.drawImage(cpImg, pf * 28, 0, 28, 36, cx - 14, cy - 35, 28, 36);
        }
        if (cr.golden) {
          drawText(ctx, 'GOLD!', cx, cy - 42, { align: 'center', color: PALETTE.gold, outline: '#1a1102' });
        }
      } else {
        var iKey = cr.golden ? 'golden_crate_idle' : 'crate_idle';
        var ciImg = assets.vfx[iKey];
        if (imgReady(ciImg)) {
          if (cr.golden) {
            ctx.fillStyle = 'rgba(255, 214, 85, 0.26)';
            ctx.fillRect(cx - 11, cy - 18, 22, 19);
          }
          ctx.drawImage(ciImg, cx - 8, cy - 15);
        }
        var bob = Math.round(Math.sin(t * 6.5) * 2);
        drawText(ctx, cr.golden ? '▼ GOLD' : '▼', cx, cy - 26 + bob, { align: 'center', color: PALETTE.gold, outline: '#1a1102' });
      }
    }

    // Stage 3 (Aurora Tower) Thermal Updraft visual sparkle column in center shaft!
    if (stage.id === 'layers') {
      ctx.save();
      ctx.fillStyle = 'rgba(85, 238, 255, 0.08)';
      ctx.fillRect(ARENA_CX - 28, 96, 56, 162);
      for (var ui = 0; ui < 11; ui++) {
        var uy = 256 - ((t * 58 + ui * 15) % 158);
        var ux = (ARENA_CX - 24) + ((ui * 23 + Math.floor(t * 10)) % 48);
        ctx.fillStyle = ui % 2 === 0 ? 'rgba(136, 255, 221, 0.55)' : 'rgba(187, 136, 255, 0.5)';
        ctx.fillRect(Math.round(ux), Math.round(uy), 2, 5);
      }
      ctx.restore();
    }

    // Explosive Cryo-Barrels (16-bit red-and-steel kickable & shootable hazard!)
    if (game.barrels) {
      for (var bri = 0; bri < game.barrels.length; bri++) {
        var br = game.barrels[bri];
        if (br.exploded) continue;
        var brx = Math.round(br.x) - 6;
        var bry = Math.round(br.y) - 15;
        var flash = br.ignited && Math.floor(t * 28) % 2 === 0;
        var jx = br.ignited ? (Math.floor(t * 40) % 2 === 0 ? -1 : 1) : 0;
        ctx.fillStyle = '#0b1222';
        ctx.fillRect(brx - 1 + jx, bry - 1, 14, 16);
        ctx.fillStyle = flash ? '#ffffff' : '#cc3333';
        ctx.fillRect(brx + jx, bry, 12, 14);
        ctx.fillStyle = flash ? '#ffee88' : '#ff6655';
        ctx.fillRect(brx + 1 + jx, bry + 1, 4, 12);
        // Steel top & bottom bands + yellow hazard stripe
        ctx.fillStyle = '#a8bed8';
        ctx.fillRect(brx + jx, bry, 12, 2);
        ctx.fillRect(brx + jx, bry + 12, 12, 2);
        ctx.fillStyle = flash ? '#ff3344' : PALETTE.gold;
        ctx.fillRect(brx + 1 + jx, bry + 6, 10, 3);
        ctx.fillStyle = '#0b1222';
        ctx.fillRect(brx + 3 + jx, bry + 6, 2, 3);
        ctx.fillRect(brx + 7 + jx, bry + 6, 2, 3);
      }
    }

    // Shell casings
    for (var csi = 0; csi < game.casings.length; csi++) {
      var cs = game.casings[csi];
      ctx.fillStyle = PALETTE.gold;
      ctx.fillRect(Math.round(cs.x), Math.round(cs.y), 2, 1);
    }

    // Leaping ORCA AMBUSH Sprite!
    if (game.orca && game.orca.phase === 'leap' && imgReady(assets.vfx.orca)) {
      var oc = game.orca;
      var oframe = Math.floor((t * 1000) / VFX_META.orca.ms) % 2;
      var ang = Math.atan2(oc.vy, Math.abs(oc.vx));
      ctx.save();
      ctx.translate(Math.round(oc.x), Math.round(oc.y));
      if (oc.dir === -1) ctx.scale(-1, 1);
      ctx.rotate(ang * 0.55);
      ctx.drawImage(assets.vfx.orca, oframe * 56, 0, 56, 32, -28, -16, 56, 32);
      ctx.restore();
    }

    // Penguins + equipped weapons + Golden Overcharge / Chill aura + respawn shield + markers
    var largeMarkers = settings.markerSize === 'LARGE';
    for (var pi = 0; pi < game.players.length; pi++) {
      var p = game.players[pi];
      if (!p.alive) continue;

      // Golden Overcharge Aura behind penguin
      if (p.overchargeTimer > 0) {
        var gPulse = Math.floor(t * 14) % 2 === 0;
        ctx.fillStyle = gPulse ? 'rgba(255, 214, 85, 0.36)' : 'rgba(255, 245, 160, 0.24)';
        ctx.fillRect(Math.round(p.x - 11), Math.round(p.y - 24), 22, 25);
      }

      var blinkSkip = p.invulnTimer > 0 && (Math.floor(p.invulnTimer * 16) % 2 === 1);
      if (!blinkSkip) {
        var honkOffset = p.honkAnimTimer > 0 ? -2 : 0;
        drawPenguinSprite(ctx, p.classId, p.team, p.animState, p.animTime, p.x, p.y + honkOffset, p.facing, 1);
        // Hide weapon during Belly Slide so the awesome belly-sliding silhouette reads cleanly!
        if (p.slideTimer <= 0 && !p.bellySlamming) {
          var hand = getWeaponHandPos(p);
          drawWeaponSprite(ctx, p.weaponId, hand.x, hand.y + honkOffset, p.facing, p.recoilAnimTimer > 0, false);
        }
        // Chilled icy frost overlay tint!
        if (p.chillTimer > 0) {
          ctx.fillStyle = 'rgba(120, 240, 255, 0.34)';
          ctx.fillRect(Math.round(p.x - 8), Math.round(p.y - getPlayerHeight(p) - 1), 16, getPlayerHeight(p) + 1);
        }
      }

      if (p.invulnTimer > 0 && imgReady(assets.vfx.respawn_shield)) {
        var rf = Math.floor((t * 1000) / VFX_META.respawn_shield.ms) % 4;
        ctx.drawImage(assets.vfx.respawn_shield, rf * 36, 0, 36, 36, Math.round(p.x - 18), Math.round(p.y - 29), 36, 36);
      }

      // Team Marker directly above head
      var markerY = p.y - (p.slideTimer > 0 ? 22 : 31) - (largeMarkers ? 2 : 0);
      drawPlayerMarker(ctx, p.slot, p.x, markerY, largeMarkers);
    }

    // Electric Railgun Beams
    for (var ri = 0; ri < game.railBeams.length; ri++) {
      var rb = game.railBeams[ri];
      var frac = 1 - rb.timer / rb.duration;
      var y0 = Math.round(rb.y1);
      var minX = Math.round(Math.min(rb.x1, rb.x2));
      var len = Math.round(Math.abs(rb.x2 - rb.x1));
      ctx.save();
      ctx.globalAlpha = Math.min(1, frac * 1.4);
      ctx.fillStyle = rb.color;
      ctx.fillRect(minX, y0 - 3, len, 7);
      ctx.fillStyle = '#aaf6ff';
      ctx.fillRect(minX, y0 - 2, len, 5);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(minX, y0 - 1, len, 3);
      ctx.fillStyle = PALETTE.gold;
      for (var zx = minX; zx < minX + len; zx += 12) {
        var zy = y0 + ((Math.floor(zx + t * 90) % 3) - 1) * 3;
        ctx.fillRect(zx, zy, 5, 1);
      }
      ctx.restore();
    }

    // Projectiles (Snowballs + All Weapon Projectiles)
    for (var bi = 0; bi < game.bullets.length; bi++) {
      var b = game.bullets[bi];
      var bx = Math.round(b.x);
      var by = Math.round(b.y);
      if (b.snowball) {
        if (imgReady(assets.vfx.snowball)) {
          var sbf = Math.floor((b.life * 1000) / VFX_META.snowball.ms) % 2;
          ctx.drawImage(assets.vfx.snowball, sbf * 12, 0, 12, 12, bx - 6, by - 6, 12, 12);
        } else {
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(bx - 3, by - 3, 6, 6);
        }
        continue;
      }

      var w = WEAPONS[b.weaponId];
      var bw = w.size[0];
      var bh = w.size[1];

      if (w.rocket) {
        ctx.fillStyle = PALETTE.outline;
        ctx.fillRect(bx - 5, by - 3, 10, 6);
        ctx.fillStyle = '#dce6f2';
        ctx.fillRect(bx - 4, by - 2, 8, 4);
        ctx.fillStyle = PALETTE.coral;
        ctx.fillRect(b.dir === 1 ? bx + 1 : bx - 4, by - 2, 3, 4);
        ctx.fillStyle = PALETTE.gold;
        ctx.fillRect(b.dir === 1 ? bx - 8 : bx + 5, by - 1, 3, 2);
      } else {
        ctx.fillStyle = w.color;
        ctx.globalAlpha = 0.45;
        ctx.fillRect(b.dir === 1 ? bx - bw - 5 : bx + 3, by - Math.floor(bh / 2), bw + 4, Math.max(1, bh - 1));
        ctx.globalAlpha = 1;
        ctx.fillStyle = PALETTE.outline;
        ctx.fillRect(bx - Math.floor(bw / 2) - 1, by - Math.floor(bh / 2) - 1, bw + 2, bh + 2);
        ctx.fillStyle = w.color;
        ctx.fillRect(bx - Math.floor(bw / 2), by - Math.floor(bh / 2), bw, bh);
        ctx.fillStyle = w.core;
        ctx.fillRect(bx - Math.floor(bw / 2) + 1, by - Math.floor(bh / 2), Math.max(2, bw - 2), Math.max(1, bh - 1));
      }
    }

    // World-Space VFX Strips (muzzle, spark, explosion, shockwave, gale_gust, splash, crate_open)
    drawVfxList(ctx, game.vfx);

    // Pixel Particles
    for (var pti = 0; pti < game.particles.length; pti++) {
      var pt = game.particles[pti];
      ctx.fillStyle = pt.color;
      ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
    }

    // Floating Arcade Callouts & Pickup Banners in World Space
    for (var bni = 0; bni < game.banners.length; bni++) {
      var bn = game.banners[bni];
      ctx.save();
      ctx.globalAlpha = Math.min(1, (1 - bn.timer / bn.duration) * 2.1);
      drawText(ctx, bn.text, bn.x, bn.y, {
        scale: bn.scale || 1,
        align: 'center',
        color: bn.color,
        outline: '#070c18'
      });
      ctx.restore();
    }

    ctx.restore(); // END WORLD CAMERA SPACE

    // 3. SCREEN-SPACE WEATHER, SIDE-RINGOUT VFX & OFFSCREEN EDGE INDICATORS!
    // Blizzard Gust driving snowstorm streaks!
    if (game.blizzardTimer > 0) {
      var bFade = Math.min(1, game.blizzardTimer);
      ctx.fillStyle = 'rgba(205, 245, 255, ' + (0.65 * bFade).toFixed(2) + ')';
      for (var sn = 0; sn < 42; sn++) {
        var speed = 180 + (sn % 5) * 45;
        var sx = ((sn * 47 + game.windDir * t * speed) % (W + 40) + (W + 40)) % (W + 40) - 20;
        var sy = ((sn * 29 + t * 88) % H);
        ctx.fillRect(Math.round(sx), Math.round(sy), 6 + (sn % 4) * 2, 1);
      }
      // Subtle wind ribbon bands
      ctx.fillStyle = 'rgba(130, 235, 255, ' + (0.14 * bFade).toFixed(2) + ')';
      for (var wr = 0; wr < 4; wr++) {
        var wy2 = 52 + wr * 44;
        var wx2 = ((wr * 95 + game.windDir * t * 240) % (W + 90) + (W + 90)) % (W + 90) - 70;
        ctx.fillRect(Math.round(wx2), wy2, 64, 2);
      }
    }

    // Screen-Space VFX (Side Ring-Out Bursts)
    drawVfxList(ctx, game.screenVfx);

    // Offscreen Edge Indicators (◄ P1 / P2 ►) when a fighter flies beyond viewport!
    for (var oi = 0; oi < game.players.length; oi++) {
      var op = game.players[oi];
      if (!op.alive) continue;
      var scr = worldToScreen(op.x, op.y - 10);
      if (scr.x < 6 || scr.x > W - 6 || scr.y < 6 || scr.y > H - 6) {
        var ix = Math.max(24, Math.min(W - 24, Math.round(scr.x)));
        var iy = Math.max(44, Math.min(H - 40, Math.round(scr.y)));
        var isP1 = op.slot === 0;
        var pillCol = isP1 ? PALETTE.cyan : PALETTE.coral;
        var textCol = isP1 ? '#07131e' : '#1f0805';
        var tag;
        if (scr.x < 6) tag = '◄ ' + op.label;
        else if (scr.x > W - 6) tag = op.label + ' ►';
        else if (scr.y < 6) tag = '▲ ' + op.label;
        else tag = '▼ ' + op.label;
        var pw = measureText(tag, 1, 1) + 8;
        fillPanel(ctx, ix - pw / 2, iy - 6, pw, 12, pillCol, '#ffffff');
        drawText(ctx, tag, ix, iy - 3, { align: 'center', color: textCol });
      }
    }
  }

  function renderHud(ctx) {
    if (game.players.length < 2) return;
    var p1 = game.players[0];
    var p2 = game.players[1];

    // --- TOP-LEFT: P1 CYAN PORTRAIT + NAME + STOCKS + KNOCKBACK % ---
    fillPanel(ctx, 4, 4, 32, 32, '#0e1b30', PALETTE.cyan, '#99f8ff');
    var p1Port = assets.portraits[p1.classId + '-p1'];
    if (imgReady(p1Port)) ctx.drawImage(p1Port, 6, 6, 28, 28);

    fillPanel(ctx, 39, 5, 16, 10, PALETTE.cyan, '#ffffff');
    drawText(ctx, 'P1', 47, 7, { align: 'center', color: '#07131e' });
    drawText(ctx, p1.cls.name, 59, 7, { color: '#ffffff', outline: '#070c18' });
    drawStockBars(ctx, 40, 18, p1.lives, p1.maxLives, false, p1.stockFlashTimer);

    // P1 Knockback % Meter (color ramps white -> gold -> coral -> red!)
    var p1PctCol = p1.kbFlashTimer > 0 && Math.floor(p1.kbFlashTimer * 24) % 2 === 0 ? '#ffffff' : kbPctColor(p1.kbPct);
    var p1ShakeY = (p1.kbPct >= 130 && Math.floor(game.time * 18) % 2 === 0) ? -1 : 0;
    drawText(ctx, 'KB ' + p1.kbPct + '%', 40, 28 + p1ShakeY, { color: p1PctCol, outline: '#070c18' });
    if (p1.overchargeTimer > 0) {
      drawText(ctx, 'GOLD ' + Math.ceil(p1.overchargeTimer) + 'S', 84, 28, { color: PALETTE.gold, outline: '#1a1102' });
    } else if (p1.chillTimer > 0) {
      drawText(ctx, 'CHILL', 84, 28, { color: '#99f4ff', outline: '#070c18' });
    }

    // --- TOP-RIGHT: P2 CORAL PORTRAIT + NAME + MIRRORED STOCKS + KNOCKBACK % ---
    fillPanel(ctx, W - 36, 4, 32, 32, '#0e1b30', PALETTE.coral, '#ffbb99');
    var p2Port = assets.portraits[p2.classId + '-p2'];
    if (imgReady(p2Port)) {
      ctx.save();
      ctx.translate(W - 6, 6);
      ctx.scale(-1, 1);
      ctx.drawImage(p2Port, 0, 0, 28, 28);
      ctx.restore();
    }

    var p2Tag = p2.isCpu ? 'CPU' : 'P2';
    var tagW = p2.isCpu ? 22 : 16;
    fillPanel(ctx, W - 39 - tagW, 5, tagW, 10, PALETTE.coral, '#ffddcc');
    drawText(ctx, p2Tag, W - 39 - tagW / 2, 7, { align: 'center', color: '#1f0805' });
    drawText(ctx, p2.cls.name, W - 43 - tagW, 7, { align: 'right', color: '#ffffff', outline: '#070c18' });
    drawStockBars(ctx, W - 40, 18, p2.lives, p2.maxLives, true, p2.stockFlashTimer);

    var p2PctCol = p2.kbFlashTimer > 0 && Math.floor(p2.kbFlashTimer * 24) % 2 === 0 ? '#ffffff' : kbPctColor(p2.kbPct);
    var p2ShakeY = (p2.kbPct >= 130 && Math.floor(game.time * 18) % 2 === 0) ? -1 : 0;
    drawText(ctx, p2.kbPct + '% KB', W - 40, 28 + p2ShakeY, { align: 'right', color: p2PctCol, outline: '#070c18' });
    if (p2.overchargeTimer > 0) {
      drawText(ctx, 'GOLD ' + Math.ceil(p2.overchargeTimer) + 'S', W - 88, 28, { align: 'right', color: PALETTE.gold, outline: '#1a1102' });
    } else if (p2.chillTimer > 0) {
      drawText(ctx, 'CHILL', W - 88, 28, { align: 'right', color: '#99f4ff', outline: '#070c18' });
    }

    // --- TOP-CENTER ACTIVE SURPRISE STATUS PILL (Sudden Death / Blizzard / Low Gravity) ---
    if (!game.surpriseBanner) {
      if (game.suddenDeath) {
        var sdPulse = Math.floor(game.time * 12) % 2 === 0;
        fillPanel(ctx, W / 2 - 42, 6, 84, 12, 'rgba(62, 10, 18, 0.92)', sdPulse ? '#ff4455' : PALETTE.gold);
        drawText(ctx, 'SUDDEN DEATH!', W / 2, 9, { align: 'center', color: sdPulse ? '#ffffff' : PALETTE.gold });
      } else if (game.blizzardTimer > 0) {
        var wStr = (game.windDir < 0 ? '◄ WIND ' : 'WIND ► ') + Math.ceil(game.blizzardTimer) + 'S';
        fillPanel(ctx, W / 2 - 34, 6, 68, 12, 'rgba(12, 30, 56, 0.88)', '#99f4ff');
        drawText(ctx, wStr, W / 2, 9, { align: 'center', color: '#ccfbff' });
      } else if (game.lowGravityTimer > 0) {
        var gStr = 'LOW GRAV ' + Math.ceil(game.lowGravityTimer) + 'S';
        fillPanel(ctx, W / 2 - 36, 6, 72, 12, 'rgba(12, 38, 42, 0.88)', '#88ffbb');
        drawText(ctx, gStr, W / 2, 9, { align: 'center', color: '#aaffcc' });
      }
    }

    // --- FLOATING TOP-CENTER POLAR SURPRISE WARNING BANNER ---
    if (game.surpriseBanner) {
      var sb = game.surpriseBanner;
      var pulse = Math.floor(game.time * 14) % 2 === 0;
      var bw = Math.max(134, measureText(sb.text, 1, 1) + 22);
      var bx = Math.round(W / 2 - bw / 2);
      var by = 38;
      ctx.save();
      ctx.globalAlpha = Math.min(1, Math.min(sb.timer * 5, (sb.duration - sb.timer) * 3));
      fillPanel(ctx, bx, by, bw, 21, 'rgba(9, 17, 34, 0.94)', pulse ? sb.color : '#ffffff');
      drawText(ctx, sb.text, W / 2, by + 3, { align: 'center', color: pulse ? sb.color : '#ffffff', outline: '#060b16' });
      drawText(ctx, sb.sub, W / 2, by + 12, { align: 'center', color: '#d6eafd' });
      ctx.restore();
    }

    // --- BOTTOM-LEFT & BOTTOM-RIGHT WEAPON + DASH HUD ---
    renderWeaponDashHud(ctx, p1, false);
    renderWeaponDashHud(ctx, p2, true);
  }

  function renderWeaponDashHud(ctx, p, isRight) {
    var teamCol = p.overchargeTimer > 0 ? PALETTE.gold : (isRight ? PALETTE.coral : PALETTE.cyan);
    var teamDark = p.overchargeTimer > 0 ? '#5c4108' : (isRight ? '#4a1b16' : '#0f3d52');
    var w = WEAPONS[p.weaponId] || WEAPONS[0];

    var wBoxW = 58;
    var wBoxH = 29;
    var wBoxY = H - wBoxH - 4;
    var wBoxX = isRight ? (W - 4 - wBoxW) : 4;

    var dBoxW = 22;
    var dBoxH = 23;
    var dBoxY = H - dBoxH - 4;
    var dBoxX = isRight ? (wBoxX - 4 - dBoxW) : (wBoxX + wBoxW + 4);

    ctx.save();
    ctx.globalAlpha = 0.92;
    fillPanel(ctx, wBoxX, wBoxY, wBoxW, wBoxH, '#0b1528', teamCol);
    ctx.restore();

    drawWeaponSprite(ctx, p.weaponId, wBoxX + wBoxW / 2, wBoxY + 9, isRight ? -1 : 1, p.recoilAnimTimer > 0, true);

    var isInf = !isFinite(p.ammo);
    var ammoStr = isInf ? '∞' : (p.ammo < 10 ? '0' + p.ammo : String(p.ammo));
    var ammoRatio = isInf ? 1 : Math.max(0, p.ammo / w.ammo);
    var barW = 32;
    var barH = 5;
    if (!isRight) {
      drawText(ctx, ammoStr, wBoxX + 4, wBoxY + 19, { color: isInf ? teamCol : '#ffffff' });
      var bx1 = wBoxX + 22;
      ctx.fillStyle = '#14243e'; ctx.fillRect(bx1, wBoxY + 20, barW, barH);
      ctx.fillStyle = teamCol; ctx.fillRect(bx1, wBoxY + 20, Math.round(barW * ammoRatio), barH);
    } else {
      var bx2 = wBoxX + 4;
      var fillW = Math.round(barW * ammoRatio);
      ctx.fillStyle = '#14243e'; ctx.fillRect(bx2, wBoxY + 20, barW, barH);
      ctx.fillStyle = teamCol; ctx.fillRect(bx2 + (barW - fillW), wBoxY + 20, fillW, barH);
      drawText(ctx, ammoStr, wBoxX + wBoxW - 4, wBoxY + 19, { align: 'right', color: isInf ? teamCol : '#ffffff' });
    }

    drawText(ctx, 'DASH', dBoxX + dBoxW / 2, dBoxY - 8, { align: 'center', color: teamCol, outline: '#070c18' });
    var dashReady = p.dashCdTimer <= 0;
    var dashRatio = dashReady ? 1 : Math.max(0, 1 - p.dashCdTimer / p.cls.dashCd);
    fillPanel(ctx, dBoxX, dBoxY, dBoxW, dBoxH, '#0b1528', dashReady ? teamCol : '#314968');

    var innerH = dBoxH - 2;
    var fillH = Math.round(innerH * dashRatio);
    if (fillH > 0) {
      ctx.fillStyle = dashReady
        ? (p.dashReadyFlash > 0 ? '#ffffff' : teamDark)
        : 'rgba(65, 110, 150, 0.35)';
      ctx.fillRect(dBoxX + 1, dBoxY + 1 + (innerH - fillH), dBoxW - 2, fillH);
    }

    var chevColor = dashReady ? teamCol : '#4b6587';
    drawText(ctx, isRight ? '◀' : '▶', dBoxX + dBoxW / 2, dBoxY + 8, {
      align: 'center', color: chevColor, outline: '#070c18'
    });
  }

  function renderCountdownOverlay(ctx) {
    var step = Math.max(1, Math.min(3, game.countdownStep));
    var subFrac = (game.countdownTimer % 0.8) / 0.8;
    var popScale = subFrac > 0.72 ? 5 : 4;
    drawText(ctx, String(step), W / 2, 54, {
      scale: popScale,
      align: 'center',
      outline: '#070c18',
      outlineDist: 2,
      shadow: '#040812',
      gradientColors: ['#ffffff', '#fff4aa', '#ffd655', '#ffd655', '#ffaa22', '#ffaa22', '#55eeff']
    });
    drawText(ctx, 'GET READY!', W / 2, 138, {
      align: 'center',
      color: PALETTE.cyan,
      outline: '#070c18'
    });
  }

  function renderPlayingOverlays(ctx) {
    if (game.goBannerTimer > 0) {
      drawText(ctx, 'GO!', W / 2, 56, {
        scale: 4,
        align: 'center',
        outline: '#070c18',
        outlineDist: 2,
        gradientColors: ['#ffffff', '#ccffff', '#66ffaa', '#44dd66', '#44dd66', '#22aa55', '#187733']
      });
    }
    if (game.finalKoTimer > 0) {
      if (game.finalKoFlash > 0) {
        ctx.fillStyle = 'rgba(255, 255, 255, ' + (game.finalKoFlash * 2.2).toFixed(2) + ')';
        ctx.fillRect(0, 0, W, H);
      }
      var banner = game.winner === 'draw' ? 'DOUBLE KO!' : 'FINAL KO!';
      drawText(ctx, banner, W / 2, 68, {
        scale: 3,
        align: 'center',
        outline: '#070c18',
        outlineDist: 2,
        shadow: '#040812',
        gradientColors: ['#ffffff', '#fff299', '#ffd655', '#ff9944', '#ff5533', '#dd2222', '#991111']
      });
    }
  }

  function renderPausedOverlay(ctx) {
    ctx.fillStyle = 'rgba(6, 11, 22, 0.74)';
    ctx.fillRect(0, 0, W, H);

    if (game.pauseSub === 'CONTROLS') {
      fillPanel(ctx, 18, 28, 284, 178, '#101d34', PALETTE.cyan, '#264a70');
      drawFloatingTitle(ctx, 'CONTROLS', W / 2, 35, { scale: 2, align: 'center' });

      drawText(ctx, '▼ P1 CYAN', 88, 56, { align: 'center', color: PALETTE.cyan });
      drawText(ctx, '■ P2 CORAL', 232, 56, { align: 'center', color: PALETTE.coral });

      var c1 = ['MOVE     A / D', 'JUMP     W (X2)', 'DROP     S', 'FIRE     C', 'DASH     V', 'SLIDE    S + V', 'SKILL    S + C', 'NOOT!    E'];
      var c2 = ['MOVE     < / >', 'JUMP     UP (X2)', 'DROP     DOWN', 'FIRE     [', 'DASH     ]', 'SLIDE    DN + ]', 'SKILL    DN + [', 'NOOT!    /'];
      for (var i = 0; i < c1.length; i++) {
        drawText(ctx, c1[i], 30, 70 + i * 13, { color: PALETTE.text });
        drawText(ctx, c2[i], 172, 70 + i * 13, { color: PALETTE.text });
      }
      fillPanel(ctx, 114, 180, 92, 18, PALETTE.cyan, '#ffffff');
      drawText(ctx, 'BACK', W / 2, 185, { align: 'center', color: '#07131e' });
      uiRects.push({
        x: 114, y: 180, w: 92, h: 18,
        onClick: function () { audio.uiCancel(); game.pauseSub = 'MAIN'; }
      });
      return;
    }

    if (game.pauseSub.indexOf('CONFIRM_') === 0) {
      var title = 'RESTART MATCH?';
      var sub = 'CURRENT MATCH PROGRESS WILL RESET.';
      if (game.pauseSub === 'CONFIRM_MAP') {
        title = 'RETURN TO MAP VOTE?';
        sub = 'LEAVE MATCH AND VOTE NEW ARENA.';
      } else if (game.pauseSub === 'CONFIRM_TITLE') {
        title = 'RETURN TO TITLE?';
        sub = 'EXIT CURRENT MATCH TO MAIN MENU.';
      }

      fillPanel(ctx, 36, 62, 248, 108, '#101d34', PALETTE.cyan, '#264a70');
      drawText(ctx, title, W / 2, 76, { scale: 2, align: 'center', color: '#ffffff', shadow: '#070c18' });
      drawText(ctx, sub, W / 2, 99, { align: 'center', color: '#bfd4eb' });

      var bY = 126;
      var bW = 98;
      var bH = 24;
      var cX = 56;
      var okX = 166;

      var cSel = game.confirmIdx === 0;
      fillPanel(ctx, cX, bY, bW, bH, cSel ? '#c6fbff' : '#162742', cSel ? '#ffffff' : '#3d5c82');
      drawText(ctx, (cSel ? '▶ ' : '') + 'CANCEL', cX + bW / 2, bY + 8, { align: 'center', color: cSel ? '#07131e' : '#dbe9f8' });

      var okSel = game.confirmIdx === 1;
      fillPanel(ctx, okX, bY, bW, bH, okSel ? PALETTE.coral : '#162742', okSel ? '#ffddcc' : '#3d5c82');
      drawText(ctx, (okSel ? '▶ ' : '') + 'CONFIRM', okX + bW / 2, bY + 8, { align: 'center', color: okSel ? '#1f0805' : '#dbe9f8' });

      uiRects.push({
        x: cX, y: bY, w: bW, h: bH,
        onHover: function () { if (game.confirmIdx !== 0) { game.confirmIdx = 0; audio.uiMove(); } },
        onClick: function () { executePauseConfirm(false); }
      });
      uiRects.push({
        x: okX, y: bY, w: bW, h: bH,
        onHover: function () { if (game.confirmIdx !== 1) { game.confirmIdx = 1; audio.uiMove(); } },
        onClick: function () { executePauseConfirm(true); }
      });

      fillPanel(ctx, 82, H - 27, 156, 23, '#0b1426', '#33557a');
      drawText(ctx, 'A/D SELECT  C CONFIRM', W / 2, H - 23, { align: 'center', color: PALETTE.cyan });
      drawText(ctx, 'ESC RESUME', W / 2, H - 13, { align: 'center', color: '#d8e9fa' });
      return;
    }

    var px = 84, py = 30, pw = 152, ph = 176;
    fillPanel(ctx, px, py, pw, ph, '#101d34', PALETTE.cyan, '#264a70');
    drawText(ctx, 'PAUSED', W / 2, py + 9, { scale: 2, align: 'center', color: '#ffffff', shadow: '#070c18' });

    var items = [
      'RESUME',
      'CONTROLS',
      'MARKERS: ' + (settings.markerSize === 'STANDARD' ? 'STD' : 'LRG'),
      'RESTART',
      'MAP VOTE',
      'TITLE'
    ];
    for (var i = 0; i < items.length; i++) {
      var by = py + 32 + i * 22;
      var sel = game.pauseIdx === i;
      fillPanel(ctx, px + 10, by, pw - 20, 18, sel ? PALETTE.cyan : '#162742', sel ? '#ffffff' : '#314c70');
      drawText(ctx, (sel ? '▶ ' : '') + items[i], W / 2, by + 5, { align: 'center', color: sel ? '#07131e' : '#e0eefc' });

      (function (idx, y0) {
        uiRects.push({
          x: px + 10, y: y0, w: pw - 20, h: 18,
          onHover: function () { if (game.pauseIdx !== idx) { game.pauseIdx = idx; audio.uiMove(); } },
          onClick: function () { game.pauseIdx = idx; activatePauseItem(idx); }
        });
      })(i, by);
    }

    ctx.fillStyle = '#070d19';
    ctx.fillRect(0, H - 16, W, 16);
    drawText(ctx, 'W/S SELECT   C CONFIRM   ESC RESUME', W / 2, H - 11, { align: 'center', color: PALETTE.cyan });
  }

  function renderResult(ctx) {
    var t = game.time;
    var stage = STAGE_MAP[game.stageId] || STAGES[0];
    var p1 = game.players[0];
    var p2 = game.players[1];

    // Full-bleed scenic stage backdrop all the way to y=0 (ZERO black header bar!)
    drawScenicMenuBg(ctx, stage.id, 0.44);

    // Falling Pixel Confetti across the entire sky!
    for (var fi = 0; fi < game.confetti.length; fi++) {
      var cf = game.confetti[fi];
      ctx.fillStyle = cf.color;
      ctx.fillRect(Math.round(cf.x), Math.round(cf.y), cf.w, cf.h);
    }

    // Bold Frameless Floating Title + stage pill directly over the polar sky!
    drawFloatingTitle(ctx, 'MATCH RESULT', 12, 7, { scale: 2, align: 'left', gold: true });
    fillPanel(ctx, 212, 8, 98, 13, 'rgba(13, 25, 46, 0.88)', PALETTE.cyan);
    drawText(ctx, stage.name, 261, 11, { align: 'center', color: PALETTE.cyan });

    // Snowy Victory Podium (Left Side)
    var podX = 76;
    var podY = 178;
    ctx.fillStyle = '#cbe7ff'; ctx.fillRect(0, 206, W, 18);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 204, W, 4);
    fillPanel(ctx, 18, 190, 34, 22, '#6f4b32', '#26180f');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(17, 187, 36, 5);
    ctx.fillStyle = '#a8d6f5'; ctx.fillRect(19, 192, 32, 2);
    fillPanel(ctx, 100, 194, 34, 18, '#6f4b32', '#26180f');
    ctx.fillStyle = '#ffffff'; ctx.fillRect(99, 191, 36, 5);
    ctx.fillStyle = '#a8d6f5'; ctx.fillRect(101, 196, 32, 2);
    fillPanel(ctx, 50, podY, 52, 36, '#8a5d3b', '#26180f');
    ctx.fillStyle = '#6f4b32'; ctx.fillRect(62, podY + 6, 2, 28); ctx.fillRect(88, podY + 6, 2, 28);
    ctx.fillStyle = '#ffffff'; ctx.fillRect(49, podY - 4, 54, 7);
    ctx.fillStyle = '#a8d6f5'; ctx.fillRect(51, podY + 3, 50, 3);

    if (game.winner === 'p1' && p1) {
      drawPenguinSprite(ctx, p1.classId, 'p1', 'win', t, podX, podY - 2, 1, 2);
    } else if (game.winner === 'p2' && p2) {
      drawPenguinSprite(ctx, p2.classId, 'p2', 'win', t, podX, podY - 2, 1, 2);
    } else if (p1 && p2) {
      drawPenguinSprite(ctx, p1.classId, 'p1', 'idle', t, podX - 18, podY - 2, 1, 1);
      drawPenguinSprite(ctx, p2.classId, 'p2', 'idle', t, podX + 18, podY - 2, -1, 1);
    }

    // Right-Side Result Panel
    var winCol = game.winner === 'p1' ? PALETTE.cyan : (game.winner === 'p2' ? PALETTE.coral : PALETTE.gold);
    var winTitle = game.winner === 'p1'
      ? 'P1 WINS!'
      : (game.winner === 'p2' ? (p2 && p2.isCpu ? 'CPU WINS!' : 'P2 WINS!') : 'DRAW!');

    fillPanel(ctx, 146, 42, 162, 110, 'rgba(13, 25, 46, 0.93)', '#36557d', '#1d3252');
    ctx.fillStyle = '#1b2d4a'; ctx.fillRect(151, 48, 4, 98);
    ctx.fillStyle = winCol; ctx.fillRect(151, 74, 4, 72);

    drawText(ctx, winTitle, 230, 52, {
      scale: 2, align: 'center', color: winCol, outline: '#070c18'
    });

    if (p1 && p2) {
      drawText(ctx, 'P1', 162, 82, { color: PALETTE.cyan });
      drawStockBars(ctx, 180, 82, p1.lives, p1.maxLives, false, 0);
      drawText(ctx, p1.lives + (p1.lives === 1 ? ' LIFE' : ' LIVES'), 302, 82, { align: 'right', color: '#e6f2ff' });

      drawText(ctx, p2.isCpu ? 'CPU' : 'P2', 160, 104, { color: PALETTE.coral });
      drawStockBars(ctx, 180, 104, p2.lives, p2.maxLives, false, 0);
      drawText(ctx, p2.lives + (p2.lives === 1 ? ' LIFE' : ' LIVES'), 302, 104, { align: 'right', color: '#e6f2ff' });

      drawText(ctx, p1.cls.name + ' VS ' + p2.cls.name, 230, 124, { align: 'center', color: PALETTE.muted });
      var ms = game.matchStats || { skills: 0, barrels: 0, maxKb: 0 };
      drawText(ctx, 'KOS ' + p1.kos + '-' + p2.kos + '  MAX ' + ms.maxKb + '%', 230, 136, { align: 'center', color: PALETTE.gold });
      if (ms.skills > 0 || ms.barrels > 0) {
        drawText(ctx, 'SKILLS:' + ms.skills + '  BOOMS:' + ms.barrels, 230, 146, { align: 'center', color: PALETTE.cyan });
      }
    }

    var btns = [
      { l1: 'REMATCH', l2: null, x: 144, w: 60 },
      { l1: 'CHOOSE',  l2: 'AGAIN', x: 208, w: 54 },
      { l1: 'TITLE',   l2: null, x: 266, w: 42 }
    ];
    for (var bi = 0; bi < btns.length; bi++) {
      var bt = btns[bi];
      var sel = game.resultIdx === bi;
      fillPanel(ctx, bt.x, 162, bt.w, 28, sel ? PALETTE.cyan : '#152540', sel ? '#ffffff' : '#35547a');
      var fg = sel ? '#07131e' : '#e0eefc';
      if (bt.l2) {
        drawText(ctx, (sel ? '▶ ' : '') + bt.l1, bt.x + bt.w / 2, 168, { align: 'center', color: fg });
        drawText(ctx, bt.l2, bt.x + bt.w / 2, 177, { align: 'center', color: fg });
      } else {
        drawText(ctx, (sel ? '▶ ' : '') + bt.l1, bt.x + bt.w / 2, 172, { align: 'center', color: fg });
      }
      (function (idx, bObj) {
        uiRects.push({
          x: bObj.x, y: 162, w: bObj.w, h: 28,
          onHover: function () { if (game.resultIdx !== idx) { game.resultIdx = idx; audio.uiMove(); } },
          onClick: function () { game.resultIdx = idx; activateResultItem(idx); }
        });
      })(bi, bt);
    }

    ctx.fillStyle = 'rgba(6, 12, 24, 0.85)';
    ctx.fillRect(0, H - 16, W, 16);
    ctx.fillStyle = '#284569';
    ctx.fillRect(0, H - 16, W, 1);
    drawText(ctx, 'P1 A/D SELECT   C CONFIRM', W - 8, H - 11, { align: 'right', color: PALETTE.cyan });
  }

  // =========================================================================
  // 12. MAIN LOOP & CANVAS BINDING
  // =========================================================================
  var canvas = document.getElementById('game');
  var ctx = canvas ? canvas.getContext('2d') : null;

  function stepFixed(dt) {
    game.time += dt;

    if (game.screen === 'PLAYING' || game.screen === 'COUNTDOWN') {
      if (anyPressed(['Escape', 'p']) && game.finalKoTimer <= 0) {
        audio.uiMove();
        game.pauseIdx = 0;
        game.pauseSub = 'MAIN';
        game.screen = 'PAUSED';
      } else {
        updateMatch(dt);
      }
    } else {
      updateMenus(dt);
    }

    clearPressed();
  }

  function renderFrame() {
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    uiRects = [];

    if (game.screen === 'TITLE') {
      renderTitle(ctx);
    } else if (game.screen === 'HOW_TO_PLAY') {
      renderHowToPlay(ctx);
    } else if (game.screen === 'SETTINGS') {
      renderSettings(ctx);
    } else if (game.screen === 'MAP_VOTE') {
      renderMapVote(ctx);
    } else if (game.screen === 'CHAR_SELECT') {
      renderCharSelect(ctx);
    } else if (game.screen === 'COUNTDOWN') {
      renderArenaWorld(ctx);
      renderHud(ctx);
      renderCountdownOverlay(ctx);
    } else if (game.screen === 'PLAYING') {
      renderArenaWorld(ctx);
      renderHud(ctx);
      renderPlayingOverlays(ctx);
    } else if (game.screen === 'PAUSED') {
      renderArenaWorld(ctx);
      renderHud(ctx);
      renderPausedOverlay(ctx);
    } else if (game.screen === 'RESULT') {
      renderResult(ctx);
    }
  }

  var lastTs = 0;
  var accum = 0;

  function rafLoop(ts) {
    if (!lastTs) lastTs = ts;
    var delta = Math.min(0.05, Math.max(0, (ts - lastTs) / 1000));
    lastTs = ts;
    // Snap near-60Hz and near-120Hz vblank jitter so fixed-step never skips/doubles frames!
    if (Math.abs(delta - FIXED_DT) < 0.0025) delta = FIXED_DT;
    else if (Math.abs(delta - FIXED_DT * 0.5) < 0.0015) delta = FIXED_DT * 0.5;
    accum += delta;
    while (accum >= FIXED_DT - 0.0001) {
      stepFixed(FIXED_DT);
      accum = Math.max(0, accum - FIXED_DT);
    }
    renderFrame();
    window.requestAnimationFrame(rafLoop);
  }

  function bindEvents() {
    var btnFs = document.getElementById('btn-fs');
    window.addEventListener('keydown', function (e) {
      if (btnFs && e.target === btnFs && (e.code === 'Enter' || e.code === 'Space')) return;
      audio.unlock();
      if (BLOCK_KEYS[e.code]) e.preventDefault();
      var k = normKey(e);
      if (!keysDown[k]) keysPressed[k] = true;
      keysDown[k] = true;
    });

    window.addEventListener('keyup', function (e) {
      var k = normKey(e);
      keysDown[k] = false;
    });

    window.addEventListener('blur', function () {
      keysDown = {};
    });

    if (canvas) {
      function mapCanvasPoint(e) {
        var rect = canvas.getBoundingClientRect();
        return {
          x: ((e.clientX - rect.left) / rect.width) * W,
          y: ((e.clientY - rect.top) / rect.height) * H
        };
      }
      canvas.addEventListener('pointermove', function (e) {
        var pt = mapCanvasPoint(e);
        mouse.x = pt.x;
        mouse.y = pt.y;
        mouse.moved = true;
      });
      canvas.addEventListener('pointerdown', function (e) {
        audio.unlock();
        var pt = mapCanvasPoint(e);
        mouse.x = pt.x;
        mouse.y = pt.y;
        mouse.clicked = true;
        canvas.focus();
      });
      canvas.addEventListener('pointerleave', function () {
        mouse.x = -1;
        mouse.y = -1;
      });
    }

    var btnMute = document.getElementById('btn-mute');
    if (btnMute) {
      btnMute.addEventListener('click', function () {
        audio.unlock();
        settings.sfx = !settings.sfx;
        syncMuteButton();
        if (settings.sfx) audio.uiMove();
      });
    }

    var btnCrt = document.getElementById('btn-crt');
    var bezel = document.getElementById('bezel');
    if (btnCrt && bezel) {
      btnCrt.addEventListener('click', function () {
        var on = bezel.classList.toggle('crt-on');
        btnCrt.textContent = on ? 'CRT: ON' : 'CRT: OFF';
        btnCrt.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    var btnScale = document.getElementById('btn-scale');
    var cabinet = document.getElementById('cabinet');
    if (btnScale && cabinet) {
      btnScale.addEventListener('click', function () {
        var big = cabinet.classList.toggle('scale-3x');
        btnScale.textContent = big ? 'SIZE: 3×' : 'SIZE: 2×';
        btnScale.setAttribute('aria-pressed', big ? 'true' : 'false');
      });
    }

    if (btnFs && cabinet) {
      btnFs.addEventListener('click', function () {
        if (!document.fullscreenElement) {
          if (cabinet.requestFullscreen) cabinet.requestFullscreen();
        } else {
          if (document.exitFullscreen) document.exitFullscreen();
        }
      });
      document.addEventListener('fullscreenchange', function () {
        btnFs.setAttribute('aria-pressed', document.fullscreenElement === cabinet ? 'true' : 'false');
        if (canvas) canvas.focus();
      });
    }
  }

  // =========================================================================
  // 13. AUTOMATION & VISUAL INSPECTION HOOK (window.__PENGUIN_GAME__)
  // =========================================================================
  function spawnDemoAction() {
    if (game.players.length < 2 || game.screen !== 'PLAYING') {
      startMatch({ mode: '2p', map: game.stageId || 'basic', p1Class: 'agile', p2Class: 'heavy', lives: 3, skipCountdown: true });
    }
    var stage = STAGE_MAP[game.stageId] || STAGES[0];
    var p1 = game.players[0];
    var p2 = game.players[1];

    p1.x = stage.spawns[0].x + 20;
    p1.y = stage.spawns[0].y;
    p1.facing = 1;
    p1.grounded = true;
    p1.alive = true;
    p1.lives = 3;
    p1.kbPct = 46;
    p1.weaponId = 5; // Machine Gun
    p1.ammo = 28;
    p1.fireAnimTimer = 0.14;
    p1.recoilAnimTimer = 0.08;
    p1.animState = 'fire';

    p2.x = stage.spawns[1].x - 16;
    p2.y = stage.spawns[1].y;
    p2.facing = -1;
    p2.grounded = true;
    p2.alive = true;
    p2.lives = 2;
    p2.kbPct = 94;
    p2.weaponId = 6; // Shotgun
    p2.ammo = 5;
    p2.fireAnimTimer = 0.14;
    p2.recoilAnimTimer = 0.08;
    p2.animState = 'fire';

    game.cam = { x: ARENA_CX, y: ARENA_CY, zoom: 0.64 };

    game.bullets = [
      { owner: 0, weaponId: 5, x: p1.x + 36, y: p1.y - 12, vx: 355, vy: -4, dir: 1, life: 0.1, maxLife: 2.0 },
      { owner: 0, weaponId: 5, x: p1.x + 68, y: p1.y - 10, vx: 355, vy: 5, dir: 1, life: 0.15, maxLife: 2.0 },
      { owner: 1, weaponId: 6, x: p2.x - 32, y: p2.y - 16, vx: -300, vy: -35, dir: -1, life: 0.1, maxLife: 1.0 },
      { owner: 1, weaponId: 6, x: p2.x - 48, y: p2.y - 11, vx: -305, vy: 0, dir: -1, life: 0.1, maxLife: 1.0 },
      { owner: 1, weaponId: 6, x: p2.x - 34, y: p2.y - 6,  vx: -300, vy: 32, dir: -1, life: 0.1, maxLife: 1.0 }
    ];

    var midPlat = stage.platforms[3] || stage.platforms[2] || stage.platforms[0];
    game.crates = [
      { baseX: Math.round((midPlat.x1 + midPlat.x2) / 2), x: Math.round((midPlat.x1 + midPlat.x2) / 2), y: midPlat.y, state: 'landed', golden: false, platformIdx: 3, timer: 1.0, swayPhase: 0, life: 2 },
      { baseX: 266, x: 266, y: 126, state: 'parachute', golden: true, platformIdx: -1, timer: 0.6, swayPhase: 0.4, life: 1 }
    ];

    game.vfx = [];
    var m1 = getWeaponMuzzlePos(p1);
    var m2 = getWeaponMuzzlePos(p2);
    spawnVfx('muzzle_flash', m1.x + 3, m1.y, { flip: false });
    spawnVfx('muzzle_flash', m2.x - 3, m2.y, { flip: true });
    spawnVfx('hit_spark', ARENA_CX, p1.y - 14);
    spawnVfx('explosion', 474, 128);
    spawnVfx('ringout_splash', ARENA_CX, SEA_Y + 8, { anchorBottom: true });
    for (var i = 0; i < game.vfx.length; i++) {
      game.vfx[i].timer = game.vfx[i].duration * 0.32;
    }

    renderFrame();
  }

  function spawnSurpriseShowcase() {
    startMatch({ mode: '2p', map: game.stageId || 'basic', p1Class: 'agile', p2Class: 'heavy', lives: 3, skipCountdown: true });
    var stage = STAGE_MAP[game.stageId] || STAGES[0];
    var p1 = game.players[0];
    var p2 = game.players[1];
    var solidBases = stage.platforms.filter(function (pl) { return !pl.oneWay; });
    var leftBase = solidBases[0] || stage.platforms[stage.platforms.length - 1];
    var rightBase = solidBases[solidBases.length - 1] || leftBase;
    var upperLeft = stage.platforms[1] || stage.platforms[0];

    // P1 performing Belly Slide on the compact bottom steel deck!
    p1.x = leftBase.x1 + 66;
    p1.y = leftBase.y;
    p1.facing = 1;
    p1.grounded = true;
    p1.slideTimer = 0.20;
    p1.slideDir = 1;
    p1.animState = 'slide';
    p1.kbPct = 68;
    p1.weaponId = 3; // Railgun
    p1.ammo = 5;
    p1.overchargeTimer = 6.2;

    // P2 visibly blasted OUT over the HUGE right open ocean gap, falling DOWN toward the water!
    p2.x = rightBase.x2 + 48;
    p2.y = rightBase.y + 18;
    p2.facing = -1;
    p2.grounded = false;
    p2.animState = 'hurt';
    p2.lives = 2;
    p2.kbPct = 136;
    p2.weaponId = 4; // Launcher
    p2.ammo = 4;

    // Camera cleanly framing compact center stage + MASSIVE open side ocean gaps on BOTH sides!
    game.cam = { x: ARENA_CX, y: ARENA_CY, zoom: 0.58 };

    // Active leaping ORCA AMBUSH arcing across center + Warning Banner!
    game.orca = {
      phase: 'leap',
      timer: 0.55,
      warnDur: 1.05,
      dir: 1,
      x: ARENA_CX,
      y: 162,
      vx: 185,
      vy: -72,
      hitSlots: {},
      bubbleTimer: 0
    };
    game.surpriseBanner = {
      text: '! ORCA AMBUSH !',
      sub: 'WATCH THE CENTER GAP',
      color: PALETTE.cyan,
      timer: 0.7,
      duration: 2.6
    };

    // Parachuting Golden Fish Crate + Landed Crate + Cryo-Barrel + Snowball!
    game.crates = [
      { baseX: 468, x: 468, y: 118, state: 'parachute', golden: true, platformIdx: -1, timer: 0.5, swayPhase: 0.2, life: 1.2 },
      { baseX: Math.round((upperLeft.x1 + upperLeft.x2) / 2), x: Math.round((upperLeft.x1 + upperLeft.x2) / 2), y: upperLeft.y, state: 'landed', golden: false, platformIdx: 1, timer: 1.0, swayPhase: 0, life: 3 }
    ];
    game.barrels = [
      { x: ARENA_CX + 56, y: rightBase.y, vx: 0, vy: 0, grounded: true, ignited: false, fuseTimer: 0, ignitedBy: -1, kickedBy: -1, exploded: false, life: 1.5 }
    ];
    game.bullets = [
      { owner: 0, weaponId: -1, snowball: true, x: p1.x + 76, y: p1.y - 24, vx: 265, vy: -20, gravity: 165, dir: 1, life: 0.25, maxLife: 2.0 },
      { owner: 1, weaponId: 4, x: rightBase.x2 - 20, y: rightBase.y - 16, vx: -245, vy: 0, dir: -1, life: 0.2, maxLife: 2.8, smokeTimer: 0 }
    ];
    game.banners = [
      { text: 'BELLY BOWL!', x: p1.x + 6, y: p1.y - 30, vy: -12, color: PALETTE.gold, scale: 1, timer: 0.25, duration: 1.25 }
    ];

    // Shockwave + Splash right in the HUGE side ocean drop + Snow spray VFX!
    game.vfx = [];
    spawnVfx('ringout_splash', 112, SEA_Y + 8, { anchorBottom: true });
    spawnVfx('shockwave', rightBase.x2 - 58, rightBase.y + 1, { anchorBottom: true });
    for (var i = 0; i < game.vfx.length; i++) {
      game.vfx[i].timer = game.vfx[i].duration * 0.35;
    }
    spawnParticles(p1.x - 14, p1.y - 2, 10, {
      angle: Math.PI - 0.4, spread: 0.7, minSpd: 25, maxSpd: 75, gravity: 180,
      colors: ['#ffffff', '#ccf6ff', '#88ddff']
    });

    // Crack the center bridge slightly so Cracking Ice visuals are inspectable!
    if (game.platformStates[3]) {
      game.platformStates[3].crackState = 'cracking';
      game.platformStates[3].timer = 0.9;
    }

    renderFrame();
  }

  window.__PENGUIN_GAME__ = {
    getState: function () {
      return {
        version: '2.1',
        screen: game.screen,
        mode: game.mode,
        map: game.stageId,
        p1Class: game.p1Class,
        p2Class: game.p2Class,
        howToTab: game.howToTab,
        livesSetting: settings.lives,
        cpuLevel: settings.cpuLevel,
        gameSpeed: settings.gameSpeed,
        gameSpeedScale: getGameSpeed(),
        markerSize: settings.markerSize,
        startGun: settings.startGun,
        chaosMode: settings.chaosMode,
        surprises: settings.surprises,
        muted: !settings.sfx,
        pausedSub: game.pauseSub,
        countdownStep: game.countdownStep,
        winner: game.winner,
        finalKoTimer: game.finalKoTimer,
        cam: { x: Math.round(game.cam.x), y: Math.round(game.cam.y), zoom: Number(game.cam.zoom.toFixed(2)) },
        world: { w: WORLD_W, h: WORLD_H },
        assetsReady: assets.ready,
        assetsLoaded: assets.loaded,
        assetsTotal: assets.total,
        activeSurprise: {
          banner: game.surpriseBanner ? game.surpriseBanner.text : null,
          orca: game.orca ? game.orca.phase : null,
          blizzard: Number(game.blizzardTimer.toFixed(2)),
          lowGravity: Number(game.lowGravityTimer.toFixed(2))
        },
        pushFloe: game.pushFloe ? {
          x: Number(game.pushFloe.x.toFixed(2)),
          x1: Number(game.pushFloe.x1.toFixed(2)),
          x2: Number(game.pushFloe.x2.toFixed(2)),
          y: game.pushFloe.y,
          w: game.pushFloe.w,
          dir: game.pushFloe.dir,
          vx: Math.round(game.pushFloe.vx),
          minX1: game.pushFloe.minX1,
          maxX1: game.pushFloe.maxX1,
          lastPusher: game.pushFloe.lastPusher,
          pushCount: game.pushFloe.pushCount,
          scrapeSoundCount: game.pushFloe.scrapeSoundCount
        } : null,
        players: game.players.map(function (p) {
          return {
            slot: p.slot,
            classId: p.classId,
            x: Math.round(p.x),
            y: Math.round(p.y),
            vx: Math.round(p.vx),
            vy: Math.round(p.vy),
            lives: p.lives,
            kbPct: p.kbPct,
            weapon: WEAPONS[p.weaponId].name,
            weaponId: p.weaponId,
            ammo: isFinite(p.ammo) ? p.ammo : 'INF',
            alive: p.alive,
            grounded: p.grounded,
            ridingFloe: !!p.ridingFloe,
            sliding: p.slideTimer > 0,
            slidePushedFloe: !!p.slidePushedFloe,
            overcharged: p.overchargeTimer > 0,
            chilled: p.chillTimer > 0
          };
        }),
        cratesCount: game.crates.length,
        bulletsCount: game.bullets.length,
        vfxCount: game.vfx.length
      };
    },

    goTo: function (screen) {
      var target = String(screen || 'TITLE').toUpperCase();
      if (target === 'MAP_VOTE') {
        enterMapVote();
      } else if (target === 'CHAR_SELECT') {
        enterCharSelect();
      } else if (target === 'ARSENAL') {
        game.howToTab = 1;
        game.screen = 'HOW_TO_PLAY';
      } else if (target === 'ORCA' || target === 'SURPRISE') {
        spawnSurpriseShowcase();
        return game.screen;
      } else if (target === 'COUNTDOWN') {
        startMatch({ skipCountdown: false });
      } else if (target === 'PLAYING') {
        if (game.players.length < 2) startMatch({ skipCountdown: true });
        else game.screen = 'PLAYING';
      } else if (target === 'PAUSED') {
        if (game.players.length < 2) startMatch({ skipCountdown: true });
        game.pauseSub = 'MAIN';
        game.pauseIdx = 0;
        game.screen = 'PAUSED';
      } else if (target === 'RESULT') {
        if (game.players.length < 2) startMatch({ skipCountdown: true });
        game.players[0].lives = 2;
        game.players[1].lives = 0;
        game.players[0].kos = 3;
        game.players[1].kos = 1;
        game.winner = 'p1';
        enterResultScreen();
      } else if (target === 'HOW_TO_PLAY' || target === 'SETTINGS' || target === 'TITLE') {
        if (target === 'HOW_TO_PLAY') game.howToTab = 0;
        game.screen = target;
      }
      renderFrame();
      return game.screen;
    },

    setHowToTab: function (tab) {
      game.howToTab = tab ? 1 : 0;
      game.screen = 'HOW_TO_PLAY';
      renderFrame();
      return game.howToTab;
    },

    triggerSurprise: function (type) {
      var res = triggerSurprise(type);
      renderFrame();
      return res;
    },

    startMatch: function (opts) {
      startMatch(opts || {});
      renderFrame();
      return this.getState();
    },

    spawnDemoAction: function () {
      spawnDemoAction();
      return this.getState();
    },

    spawnSurpriseShowcase: function () {
      spawnSurpriseShowcase();
      return this.getState();
    },

    setPauseConfirm: function (kind) {
      if (game.players.length < 2) startMatch({ skipCountdown: true });
      game.screen = 'PAUSED';
      var map = { restart: 'CONFIRM_RESTART', map: 'CONFIRM_MAP', title: 'CONFIRM_TITLE' };
      game.pauseSub = map[kind] || 'CONFIRM_RESTART';
      game.confirmIdx = 0;
      renderFrame();
      return this.getState();
    },

    // Deterministic step & input helpers for automated Node VM testing
    step: function (frames) {
      var n = frames || 1;
      for (var i = 0; i < n; i++) {
        stepFixed(FIXED_DT);
      }
      renderFrame();
      return this.getState();
    },

    pressKey: function (key) {
      keysDown[key] = true;
      keysPressed[key] = true;
    },

    releaseKey: function (key) {
      keysDown[key] = false;
    },

    setPlayerWeapon: function (slot, weaponId) {
      if (game.players[slot] && WEAPONS[weaponId]) {
        game.players[slot].weaponId = weaponId;
        game.players[slot].ammo = WEAPONS[weaponId].ammo;
        game.players[slot].fireCdTimer = 0;
      }
    },

    getInternalPlayers: function () {
      return game.players;
    }
  };

  // Optional URL query boot shortcut (?screen=DEMO|ORCA|SURPRISE|ARSENAL|TITLE|HOW_TO_PLAY|SETTINGS|MAP_VOTE|CHAR_SELECT|COUNTDOWN|PAUSED|RESULT&map=basic|gaps|layers&mirror=1)
  function applyBootQuery() {
    try {
      var q = new URLSearchParams(window.location.search || '');
      var mp = (q.get('map') || '').toLowerCase();
      if (mp && STAGE_MAP[mp]) game.stageId = mp;
      var sc = (q.get('screen') || '').toUpperCase();
      if (!sc) return;
      if (q.get('mirror') === '1') {
        game.p1Class = CLASSES[0].id;
        game.p2Class = CLASSES[0].id;
      }
      if (sc === 'DEMO') {
        window.__PENGUIN_GAME__.spawnDemoAction();
      } else if (sc === 'ORCA' || sc === 'SURPRISE') {
        window.__PENGUIN_GAME__.spawnSurpriseShowcase();
      } else if (sc === 'ARSENAL') {
        window.__PENGUIN_GAME__.setHowToTab(1);
      } else if (sc === 'CONFIRM_RESTART') {
        window.__PENGUIN_GAME__.setPauseConfirm('restart');
      } else {
        window.__PENGUIN_GAME__.goTo(sc);
        if (sc === 'CHAR_SELECT' && q.get('mirror') === '1' && game.charSel) {
          game.charSel.p1Idx = 0;
          game.charSel.p2Idx = 0;
          renderFrame();
        }
      }
    } catch (e) {}
  }

  // Boot
  preloadAssets();
  bindEvents();
  syncMuteButton();
  applyBootQuery();
  if (canvas && ctx) {
    renderFrame();
    window.requestAnimationFrame(rafLoop);
  }
})();
