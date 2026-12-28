/* ==========================================================================
   THE DIAMOND WORLD — Application Engine (Customer Boutique & Admin Console)
   Strictly Carat-Based Acquisition Architecture · Zero Monetary Pricing
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'tdw_atelier_state_v1';
  const ADMIN_TOKEN_KEY = 'tdw_admin_token_v1';
  const ADMIN_IDLE_TIMEOUT_MS = 15 * 60 * 1000; // Auto-lock Admin Console after 15 mins idle
  const OWNER_PHONE = '9820760499';
  const OWNER_EMAIL = 'thediamondworld2022@gmail.com';

  const STUDIO_FILE_EXT = {
    logo: 'png',
    hero: 'jpg',
    ring_toi_et_moi: 'jpg',
    ring_heart_halo: 'jpg',
    ring_oval_eternity: 'jpg',
    necklace_lumiere: 'jpg',
    necklace_laurel: 'jpg',
    necklace_sovereign: 'jpg',
    necklace_maharani: 'jpg',
    earrings_emerald_worn: 'jpg',
    necklace_etoile: 'jpg',
    earrings_cascada: 'jpg',
    necklace_symphony: 'jpg',
    necklace_polaris: 'jpg',
    earrings_imperial: 'jpg',
  };

  function resolveMedia(src) {
    if (!src) return '';
    if (src.startsWith('data:') || src.startsWith('http://') || src.startsWith('https://') || src.startsWith('assets/')) {
      return src;
    }
    if (window.TDW_MEDIA && window.TDW_MEDIA[src]) {
      return window.TDW_MEDIA[src];
    }
    const ext = STUDIO_FILE_EXT[src] || 'jpg';
    return `assets/${src}.${ext}`;
  }

  const ALL_METALS = [
    'Yellow Gold',
    'White Gold',
    'Rose Gold',
    'Champagne Gold',
    'Platinum',
    'Two-Tone Gold (White & Yellow)',
    'Two-Tone Gold (Rose & White)',
    'Palladium',
    'Sterling Silver',
  ];

  const ALL_CATEGORIES = [
    'Rings',
    'Necklaces',
    'Bracelets',
    'Earrings',
    'Pendants',
    'High Jewellery',
    'Loose Diamonds',
  ];

  const ALL_DIAMOND_CUTS = [
    'Round Brilliant',
    'Oval',
    'Emerald',
    'Pear',
    'Princess',
    'Marquise',
    'Cushion',
    'Radiant',
    'Heart',
    'Asscher',
    'Baguette',
    'Trillion',
  ];

  const CLARITY_OPTIONS = [
    'As Listed',
    'FL / IF (Flawless)',
    'VVS1',
    'VVS2',
    'VS1',
    'VS2',
    'SI1',
  ];

  const COLOR_OPTIONS = [
    'As Listed',
    'D (Colorless)',
    'E (Colorless)',
    'F (Colorless)',
    'G (Near Colorless)',
    'H (Near Colorless)',
    'I (Near Colorless)',
    'Fancy Yellow',
    'Fancy Pink',
    'Fancy Blue',
  ];

  const STYLES_BY_CATEGORY = {
    All: [
      'Solitaire',
      'Halo',
      'Tennis',
      'Riviera',
      'Studs',
      'Drop',
      'Eternity',
      'Toi et Moi',
      'Bezel',
      'Collar',
      'Pavé',
      'Cuff',
      'Cluster',
      'Vintage',
      'Statement',
    ],
    Rings: [
      'Solitaire',
      'Halo',
      'Hidden Halo',
      'Toi et Moi',
      'Three-Stone (Trilogy)',
      'Eternity Band',
      'Half-Eternity',
      'Pavé Band',
      'Cathedral',
      'Bezel Set',
      'East-West',
      'Split Shank',
      'Cocktail / Statement',
      'Cluster',
      'Vintage / Milgrain',
      'Tension Set',
      'Bypass / Twist',
      'Signet',
    ],
    Necklaces: [
      'Riviera',
      'Tennis Necklace',
      'Collar / Choker',
      'Lariat / Y-Necklace',
      'Graduated',
      'Station / By-the-Yard',
      'Torque / Rigid Collar',
      'Floating Solitaire',
      'Layered / Multi-Strand',
      'Bib / Statement',
      'Paperclip / Link Chain',
      'Cluster',
    ],
    Bracelets: [
      'Tennis Bracelet',
      'Cuff Bracelet',
      'Link / Paperclip',
      'Station Bracelet',
      'Chain / Slider',
      'Bolo / Adjustable',
      'Flexi / Stretch Diamond',
      'Multi-Row Tennis',
      'Halo Link',
      'Illusion / Cluster',
      'Charm Bracelet',
    ],
    Earrings: [
      'Solitaire Studs',
      'Halo Studs',
      'Bezel Studs',
      'Drop / Dangle',
      'Chandelier',
      'Hoop Earrings',
      'Huggie Hoops',
      'Ear Climbers / Crawlers',
      'Jacket Earrings',
      'Cluster Studs',
      'Threader / Linear',
      'Ear Cuff',
    ],
    Pendants: [
      'Solitaire Pendant',
      'Halo Pendant',
      'Floating / Sliding',
      'Heart Pendant',
      'Cross / Motif',
      'Journey / Graduated',
      'Cluster Pendant',
      'Locket / Medallion',
      'Initial / Nameplate',
      'Bezel Pendant',
      'Drop Pendant',
    ],
    'High Jewellery': [
      'Royal Collar',
      'Chandelier Suite',
      'Transformable / Convertible',
      'Gemstone & Diamond Fusion',
      'Architectural Torque',
      'Cascade / Waterfall',
      'Haute Couture Solitaire',
      'Heritage Statement',
    ],
    'Loose Diamonds': [
      'Certified Natural Solitaire',
      'Matched Pair (Earrings)',
      'Three-Stone Layout',
      'Full Necklace Layout',
      'Tennis Bracelet Parcel',
      'Fancy Colored Diamond',
      'Calibrated Melee',
    ],
  };

  const SETTING_OPTIONS = [
    'As Listed',
    'Prong (4-Prong)',
    'Prong (6-Prong)',
    'Bezel Set',
    'Micro-Pavé',
    'French Pavé',
    'Channel Set',
    'Bar Set',
    'Shared Prong',
    'Flush / Gypsy',
    'Tension Set',
    'Illusion Set',
    'Cluster Set',
  ];

  const FINISH_OPTIONS = [
    'As Listed',
    'High Polish Mirror',
    'Satin / Brushed',
    'Matte Velvet',
    'Hammered Artisan',
    'Milgrain Vintage',
    'Two-Tone Contrast',
  ];

  const DIAMOND_ORIGIN_OPTIONS = [
    'Natural Earth-Mined',
    'Lab-Grown (CVD / HPHT)',
    'Owner Recommendation',
  ];

  function getStylesForCategory(category) {
    if (category && STYLES_BY_CATEGORY[category]) {
      return STYLES_BY_CATEGORY[category];
    }
    return STYLES_BY_CATEGORY.All;
  }

  function getSizingConfigForCategory(category) {
    if (category === 'Rings') {
      return {
        label: 'Ring Size (Indian / US)',
        options: [
          'Standard / Confirm Later',
          'IN 8 (US 4.5)',
          'IN 10 (US 5.25)',
          'IN 12 (US 6)',
          'IN 14 (US 7)',
          'IN 16 (US 7.75)',
          'IN 18 (US 8.5)',
          'IN 20 (US 9.25)',
          'IN 22 (US 10)',
          'IN 24 (US 10.75)',
          'Custom Size (Specify in Notes)',
        ],
      };
    }
    if (category === 'Bracelets') {
      return {
        label: 'Wrist Length / Fit',
        options: [
          'Standard 7.0" (17.8 cm)',
          'Petite 6.0" (15.2 cm)',
          'Small 6.5" (16.5 cm)',
          'Medium 7.0" (17.8 cm)',
          'Large 7.5" (19.0 cm)',
          'Extra Large 8.0" (20.3 cm)',
          'Adjustable / Custom Fit',
        ],
      };
    }
    if (category === 'Necklaces' || category === 'Pendants' || category === 'High Jewellery') {
      return {
        label: 'Necklace / Chain Length',
        options: [
          'Standard 16" – 18"',
          'Choker 14" (35 cm)',
          'Collar 15" (38 cm)',
          'Princess 16" (41 cm)',
          'Classic 18" (46 cm)',
          'Matinee 20" (51 cm)',
          'Opera 22" – 24" (56–61 cm)',
          'Custom Length',
        ],
      };
    }
    if (category === 'Earrings') {
      return {
        label: 'Earring Backing / Clasp',
        options: [
          'Standard / As Designed',
          'Push Back (Butterfly)',
          'Screw Back (Secure)',
          'La Poussette (Locking)',
          'Leverback',
          'Hinged Snap / Huggie',
          'Clip-On (Non-Pierced)',
        ],
      };
    }
    return {
      label: 'Certification Preference',
      options: ['GIA Certified', 'IGI Certified', 'HRD Certified', 'Owner Choice'],
    };
  }

  function getKaratOptionsForMetal(metal) {
    const m = (metal || '').toLowerCase();
    if (m.includes('platinum') || m.includes('palladium')) {
      return ['900 Purity', '950 Purity', '999 Pure'];
    }
    if (m.includes('silver')) {
      return ['925 Sterling', '999 Fine'];
    }
    return ['10K', '14K', '18K', '22K', '24K'];
  }

  function stripHardcodedPurity(str) {
    if (!str) return '';
    return String(str)
      .replace(/\b(10|14|18|22|24)\s*[kK]\s+/g, '')
      .replace(/\b950\s+/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function normalizeProductRecord(p) {
    if (!p) return p;
    p.metal = String(p.metal || 'White Gold').trim() || 'White Gold';
    p.metals = ALL_METALS.includes(p.metal) ? [...ALL_METALS] : [p.metal, ...ALL_METALS];
    return p;
  }

  function hydrateStaticMedia() {
    document.querySelectorAll('img[data-media]').forEach((img) => {
      const key = img.getAttribute('data-media');
      img.src = resolveMedia(key);
    });
  }

  /* ---------- Default Seed Data (All 13 Pieces Using All User Photos) ---------- */
  function createSeedState() {
    const products = [
      {
        id: 'tdw-101',
        sku: 'TDW-RG-001',
        name: 'Toi et Moi Pear & Fancy Pink Radiant Ring',
        category: 'Rings',
        image: 'ring_toi_et_moi',
        gallery: ['ring_toi_et_moi'],
        defaultCarat: 3.2,
        caratOptions: [2.0, 3.2, 4.5, 6.0],
        minCarat: 1.5,
        maxCarat: 12.0,
        cut: 'Pear & Radiant',
        clarity: 'VVS1 · D / Fancy Pink',
        metal: '950 Platinum',
        metals: ['950 Platinum', '18K White Gold', '18K Rose Gold'],
        certification: 'GIA Certified',
        status: 'Available',
        likes: 34,
        description:
          'A poetic duo uniting a colorless pear-cut solitaire alongside a vivid fancy pink radiant diamond on a sleek hand-polished platinum band.',
      },
      {
        id: 'tdw-102',
        sku: 'TDW-RG-002',
        name: 'Celestial Heart Halo Solitaire Ring',
        category: 'Rings',
        image: 'ring_heart_halo',
        gallery: ['ring_heart_halo'],
        defaultCarat: 2.5,
        caratOptions: [1.5, 2.5, 3.5, 5.0],
        minCarat: 1.0,
        maxCarat: 10.0,
        cut: 'Heart Brilliant',
        clarity: 'IF · D Color',
        metal: '18K White Gold',
        metals: ['18K White Gold', '950 Platinum', '18K Rose Gold'],
        certification: 'GIA Certified',
        status: 'Available',
        likes: 47,
        description:
          'An iconic heart-cut center diamond framed by a whisper-thin micro-pavé halo and scintillating French-cut pavé shoulders.',
      },
      {
        id: 'tdw-103',
        sku: 'TDW-RG-003',
        name: 'Aurelia Oval Milgrain Eternity Band',
        category: 'Rings',
        image: 'ring_oval_eternity',
        gallery: ['ring_oval_eternity'],
        defaultCarat: 4.0,
        caratOptions: [2.5, 4.0, 5.5, 7.0],
        minCarat: 1.5,
        maxCarat: 10.0,
        cut: 'Oval Brilliant',
        clarity: 'VVS2 · E Color',
        metal: '18K Yellow Gold',
        metals: ['18K Yellow Gold', '18K Rose Gold', '18K White Gold'],
        certification: 'GIA Certified',
        status: 'Available',
        likes: 29,
        description:
          'Continuous calibrated oval diamonds cradled in hand-beaded milgrain 18K yellow gold bezels for architectural warmth and uninterrupted radiance.',
      },
      {
        id: 'tdw-104',
        sku: 'TDW-NK-004',
        name: 'Lumière Mixed-Cut Riviera Necklace',
        category: 'Necklaces',
        image: 'necklace_lumiere',
        gallery: ['necklace_lumiere'],
        defaultCarat: 12.5,
        caratOptions: [8.0, 12.5, 16.0, 22.0],
        minCarat: 5.0,
        maxCarat: 30.0,
        cut: 'Pear, Emerald, Heart & Round',
        clarity: 'VVS1 · D-E Color',
        metal: '18K White Gold',
        metals: ['18K White Gold', '950 Platinum'],
        certification: 'GIA Certified',
        status: 'Available',
        likes: 52,
        description:
          'A luminous fluid collar rhythmically alternating emerald, pear, heart, and brilliant round diamonds articulated to rest effortlessly along the collarbone.',
      },
      {
        id: 'tdw-105',
        sku: 'TDW-NK-005',
        name: 'Laurel Marquise Chevron Collar',
        category: 'Necklaces',
        image: 'necklace_laurel',
        gallery: ['necklace_laurel'],
        defaultCarat: 14.0,
        caratOptions: [10.0, 14.0, 18.0, 24.0],
        minCarat: 6.0,
        maxCarat: 32.0,
        cut: 'Marquise Brilliant',
        clarity: 'VVS1 · D Color',
        metal: '950 Platinum',
        metals: ['950 Platinum', '18K White Gold'],
        certification: 'GIA Certified',
        status: 'Available',
        likes: 41,
        description:
          'Interlocking botanical marquise-cut diamonds woven into an immaculate chevron silhouette that drapes like liquid starlight.',
      },
      {
        id: 'tdw-106',
        sku: 'TDW-NK-006',
        name: 'Sovereign Pear-Drop Gold Torque',
        category: 'Necklaces',
        image: 'necklace_sovereign',
        gallery: ['necklace_sovereign'],
        defaultCarat: 4.8,
        caratOptions: [3.0, 4.8, 6.5, 9.0],
        minCarat: 2.0,
        maxCarat: 14.0,
        cut: 'Graduated Pear',
        clarity: 'VVS2 · E Color',
        metal: '18K Rose Gold',
        metals: ['18K Rose Gold', '18K Yellow Gold', '18K White Gold'],
        certification: 'IGI Certified',
        status: 'Available',
        likes: 38,
        description:
          'A sculptural open collar in mirror-polished 18K rose gold accented with eleven graduated floating pear-cut diamonds.',
      },
      {
        id: 'tdw-107',
        sku: 'TDW-HJ-007',
        name: 'Maharani Royal Ruby & Emerald Collar',
        category: 'High Jewellery',
        image: 'necklace_maharani',
        gallery: ['necklace_maharani'],
        defaultCarat: 24.5,
        caratOptions: [18.0, 24.5, 32.0],
        minCarat: 15.0,
        maxCarat: 45.0,
        cut: 'Pavé, Calibre Ruby & Cabochon Emerald',
        clarity: 'IF-VVS1 · D Color Diamonds',
        metal: '18K White Gold',
        metals: ['18K White Gold', '950 Platinum', '18K Yellow Gold'],
        certification: 'GIA High Jewellery Dossier',
        status: 'Private Vault',
        likes: 63,
        description:
          'Our signature high-jewellery bib collar uniting hundreds of pavé-set white diamonds with custom-cut Burmese rubies and luminous emerald cabochons.',
      },
      {
        id: 'tdw-108',
        sku: 'TDW-ER-008',
        name: 'Atelier Emerald-Cut Bezel Studs',
        category: 'Earrings',
        image: 'earrings_emerald_worn',
        gallery: ['earrings_emerald_worn', 'earrings_imperial'],
        defaultCarat: 3.0,
        caratOptions: [1.5, 2.0, 3.0, 4.5],
        minCarat: 1.0,
        maxCarat: 10.0,
        cut: 'Step-Cut Emerald',
        clarity: 'VVS1 · D Color',
        metal: '18K Yellow Gold',
        metals: ['18K Yellow Gold', '18K White Gold', '18K Rose Gold', '950 Platinum'],
        certification: 'GIA Certified Pair',
        status: 'Available',
        likes: 44,
        description:
          'Architectural step-cut emerald diamonds framed in razor-crisp 18K yellow gold bezels — understated power designed for daily wear and evening poise.',
      },
      {
        id: 'tdw-109',
        sku: 'TDW-NK-009',
        name: 'Étoile Multi-Shape Diamond Charm Chain',
        category: 'Necklaces',
        image: 'necklace_etoile',
        gallery: ['necklace_etoile'],
        defaultCarat: 6.2,
        caratOptions: [3.5, 6.2, 8.5, 11.0],
        minCarat: 2.0,
        maxCarat: 15.0,
        cut: 'Heart, Cushion, Asscher, Round & Pear',
        clarity: 'VVS2 · E Color',
        metal: '18K Rose Gold',
        metals: ['18K Rose Gold', '18K Yellow Gold', '18K White Gold'],
        certification: 'GIA Certified',
        status: 'Available',
        likes: 36,
        description:
          'An elongated 18K rose gold paperclip link necklace suspended with seven individually certified fancy-cut solitaire charms that catch light with every movement.',
      },
      {
        id: 'tdw-110',
        sku: 'TDW-NK-010',
        name: 'Symphony Fancy-Cut Tennis Necklace',
        category: 'Necklaces',
        image: 'necklace_symphony',
        gallery: ['necklace_symphony'],
        defaultCarat: 15.0,
        caratOptions: [10.0, 15.0, 20.0, 25.0],
        minCarat: 7.0,
        maxCarat: 35.0,
        cut: 'Emerald, Pear, Trillion, Heart & Round',
        clarity: 'VVS1 · D Color',
        metal: '950 Platinum',
        metals: ['950 Platinum', '18K White Gold'],
        certification: 'GIA Certified',
        status: 'Made to Order',
        likes: 49,
        description:
          'A continuous mosaic of matched fancy-cut diamonds linked with whisper-low platinum galleries for seamless articulation and hypnotic fire.',
      },
      {
        id: 'tdw-111',
        sku: 'TDW-ER-011',
        name: 'Imperial High-Carat Emerald Studs',
        category: 'Earrings',
        image: 'earrings_imperial',
        gallery: ['earrings_imperial', 'earrings_emerald_worn'],
        defaultCarat: 5.0,
        caratOptions: [4.0, 5.0, 6.5, 8.0],
        minCarat: 3.0,
        maxCarat: 14.0,
        cut: 'Hall-of-Mirrors Emerald',
        clarity: 'IF · D Color',
        metal: '18K Yellow Gold',
        metals: ['18K Yellow Gold', '18K Rose Gold', '950 Platinum'],
        certification: 'Twin GIA Dossiers',
        status: 'Available',
        likes: 39,
        description:
          'Matched high-carat internally flawless emerald-cut solitaires hand-set into chamfered gold frames showcasing crisp geometric hall-of-mirrors clarity.',
      },
      {
        id: 'tdw-112',
        sku: 'TDW-HJ-012',
        name: 'Polaris Starburst Diamond Pendant',
        category: 'High Jewellery',
        image: 'necklace_polaris',
        gallery: ['necklace_polaris'],
        defaultCarat: 9.5,
        caratOptions: [6.0, 9.5, 13.0, 18.0],
        minCarat: 4.0,
        maxCarat: 24.0,
        cut: 'Custom Star-Cut Mosaic & Round Tennis',
        clarity: 'VVS1 · D Color',
        metal: '18K White Gold',
        metals: ['18K White Gold', '950 Platinum'],
        certification: 'GIA Certified',
        status: 'Made to Order',
        likes: 55,
        description:
          'A commanding celestial five-point star diamond centerpiece suspended effortlessly on a full round-brilliant tennis diamond line.',
      },
      {
        id: 'tdw-113',
        sku: 'TDW-ER-013',
        name: 'Cascada Marquise & Pavé Drop Earrings',
        category: 'Earrings',
        image: 'earrings_cascada',
        gallery: ['earrings_cascada'],
        defaultCarat: 7.4,
        caratOptions: [4.5, 7.4, 10.0, 12.5],
        minCarat: 3.0,
        maxCarat: 16.0,
        cut: 'Marquise Cluster & Micro-Pavé Teardrop',
        clarity: 'VVS1 · D-E Color',
        metal: '950 Platinum',
        metals: ['950 Platinum', '18K White Gold'],
        certification: 'GIA Certified',
        status: 'Available',
        likes: 43,
        description:
          'Sculptural ear-climbing marquise diamond fronds flowing into luminous three-dimensional micro-pavé teardrops engineered for featherlight elegance.',
      },
    ];

    const orders = [
      {
        id: 'TDW-2026-1041',
        date: '2026-12-05T14:20:00',
        customerName: 'Meera Kapoor',
        customerEmail: 'meera.kapoor@example.com',
        customerPhone: '9820112233',
        city: 'Mumbai',
        notes: 'Bridal trousseau — request GIA laser inscription verification.',
        status: 'In Crafting',
        items: [
          {
            productId: 'tdw-104',
            name: 'Lumière Mixed-Cut Riviera Necklace',
            category: 'Necklaces',
            carat: 12.5,
            qty: 1,
            metal: '18K White Gold',
            image: 'necklace_lumiere',
          },
          {
            productId: 'tdw-113',
            name: 'Cascada Marquise & Pavé Drop Earrings',
            category: 'Earrings',
            carat: 7.4,
            qty: 1,
            metal: '950 Platinum',
            image: 'earrings_cascada',
          },
        ],
        totalCarats: 19.9,
      },
      {
        id: 'TDW-2026-1039',
        date: '2026-12-03T11:05:00',
        customerName: 'Rohan Malhotra',
        customerEmail: 'rohan.m@example.com',
        customerPhone: '9819445566',
        city: 'South Mumbai',
        notes: 'Ring size 52 (EU). Engraving inside band: "R & A".',
        status: 'Carat Allocated',
        items: [
          {
            productId: 'tdw-102',
            name: 'Celestial Heart Halo Solitaire Ring',
            category: 'Rings',
            carat: 3.5,
            qty: 1,
            metal: '950 Platinum',
            image: 'ring_heart_halo',
          },
        ],
        totalCarats: 3.5,
      },
      {
        id: 'TDW-2026-1036',
        date: '2026-11-29T17:40:00',
        customerName: 'Kavita Singhania',
        customerEmail: 'kavita.singhania@example.com',
        customerPhone: '9820887766',
        city: 'New Delhi',
        notes: 'Private showroom handover preferred next Friday.',
        status: 'Completed',
        items: [
          {
            productId: 'tdw-108',
            name: 'Atelier Emerald-Cut Bezel Studs',
            category: 'Earrings',
            carat: 3.0,
            qty: 1,
            metal: '18K Yellow Gold',
            image: 'earrings_emerald_worn',
          },
          {
            productId: 'tdw-103',
            name: 'Aurelia Oval Milgrain Eternity Band',
            category: 'Rings',
            carat: 4.0,
            qty: 1,
            metal: '18K Yellow Gold',
            image: 'ring_oval_eternity',
          },
        ],
        totalCarats: 7.0,
      },
      {
        id: 'TDW-2026-1034',
        date: '2026-11-25T10:15:00',
        customerName: 'Devika Joshi',
        customerEmail: 'devika.joshi@example.com',
        customerPhone: '9833221100',
        city: 'Pune',
        notes: 'Interested in matching Fancy Pink radiant clarity video before setting.',
        status: 'Pending Review',
        items: [
          {
            productId: 'tdw-101',
            name: 'Toi et Moi Pear & Fancy Pink Radiant Ring',
            category: 'Rings',
            carat: 4.5,
            qty: 1,
            metal: '950 Platinum',
            image: 'ring_toi_et_moi',
          },
        ],
        totalCarats: 4.5,
      },
    ];

    const emails = [
      {
        id: 'MSG-501',
        date: '2026-12-06T07:45:00',
        name: 'Aarav Mehta',
        email: 'aarav.mehta@example.com',
        phone: '9820554433',
        subject: 'Bridal & High Jewellery Enquiry',
        preferredCarat: '22.00 ct – 28.00 ct',
        message:
          'Hello The Diamond World team, we are interested in the Maharani Royal Ruby & Emerald Collar and would like to order a 25 ct bridal suite for February.',
        read: false,
        replied: false,
        starred: true,
        replies: [],
      },
      {
        id: 'MSG-500',
        date: '2026-12-04T16:10:00',
        name: 'Meera Kapoor',
        email: 'meera.kapoor@example.com',
        phone: '9820112233',
        subject: 'Order Status & Certification',
        preferredCarat: '19.90 ct',
        message:
          'Hi! Could you kindly share the GIA dossier numbers for my Lumière Riviera Necklace order (TDW-2026-1041) once the stones are matched?',
        read: false,
        replied: false,
        starred: false,
        replies: [],
      },
      {
        id: 'MSG-498',
        date: '2026-12-01T12:30:00',
        name: 'Nisha Deshmukh',
        email: 'nisha.d@example.com',
        phone: '9821009988',
        subject: 'Custom Carat & Metal Request',
        preferredCarat: '6.00 ct',
        message:
          'Looking for Sovereign Pear-Drop Gold Torque customized to 6.00 ct total weight in 18K yellow gold instead of rose gold. Please advise timeline.',
        read: true,
        replied: true,
        starred: false,
        replies: [
          {
            date: '2026-12-01T15:00:00',
            text: 'Spoke with Nisha on phone (9820760499). Confirmed 18K yellow gold 6.00 ct pear allocation takes 3 weeks. Sending CAD sketches.',
          },
        ],
      },
    ];

    const customers = [
      {
        id: 'CUST-01',
        name: 'Meera Kapoor',
        email: 'meera.kapoor@example.com',
        phone: '9820112233',
        city: 'Mumbai',
        tier: 'High Jewellery VIP',
        notes: 'Bridal client. Prefers D-E VVS1 white gold & platinum pieces.',
        joinedAt: '2026-11-12',
      },
      {
        id: 'CUST-02',
        name: 'Kavita Singhania',
        email: 'kavita.singhania@example.com',
        phone: '9820887766',
        city: 'New Delhi',
        tier: 'Private Client',
        notes: 'Loves 18K yellow gold bezel & milgrain designs. Repeat client.',
        joinedAt: '2026-10-08',
      },
      {
        id: 'CUST-03',
        name: 'Rohan Malhotra',
        email: 'rohan.m@example.com',
        phone: '9819445566',
        city: 'South Mumbai',
        tier: 'Private Client',
        notes: 'Engagement solitaire buyer. Ring size 52.',
        joinedAt: '2026-12-03',
      },
      {
        id: 'CUST-04',
        name: 'Devika Joshi',
        email: 'devika.joshi@example.com',
        phone: '9833221100',
        city: 'Pune',
        tier: 'Standard',
        notes: 'Interested in fancy colored radiant & pear combinations.',
        joinedAt: '2026-11-25',
      },
      {
        id: 'CUST-05',
        name: 'Aarav Mehta',
        email: 'aarav.mehta@example.com',
        phone: '9820554433',
        city: 'Mumbai',
        tier: 'High Jewellery VIP',
        notes: 'High-carat bridal collar inquiry (25+ ct).',
        joinedAt: '2026-12-06',
      },
    ];

    const accounts = [
      {
        id: 'ACC-01',
        name: 'Meera Kapoor',
        email: 'meera.kapoor@example.com',
        phone: '9820112233',
        city: 'Mumbai',
        password: 'diamond123',
      },
      {
        id: 'ACC-02',
        name: 'Rohan Malhotra',
        email: 'rohan.m@example.com',
        phone: '9819445566',
        city: 'South Mumbai',
        password: 'diamond123',
      },
    ];

    products.forEach(normalizeProductRecord);
    orders.forEach((o) => {
      (o.items || []).forEach((it) => {
        it.metal = stripHardcodedPurity(it.metal || 'White Gold');
      });
    });

    return {
      products,
      orders,
      emails,
      customers,
      accounts,
      currentUser: null,
      cart: [],
      likedIds: [],
      myOrderIds: [],
      likeEvents: [],
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createSeedState();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') {
        return createSeedState();
      }
      // ONLY seed products if the products property is missing/corrupted — NEVER overwrite an intentional [] empty catalogue!
      if (!Array.isArray(parsed.products)) {
        parsed.products = createSeedState().products;
      }
      parsed.products.forEach(normalizeProductRecord);
      if (!Array.isArray(parsed.orders)) {
        parsed.orders = createSeedState().orders;
      }
      if (!Array.isArray(parsed.emails)) {
        parsed.emails = createSeedState().emails;
      }
      if (!Array.isArray(parsed.customers)) {
        parsed.customers = createSeedState().customers;
      }
      if (!Array.isArray(parsed.accounts)) {
        parsed.accounts = createSeedState().accounts;
      }
      if (typeof parsed.currentUser === 'undefined') {
        parsed.currentUser = null;
      }
      if (!Array.isArray(parsed.cart)) {
        parsed.cart = [];
      }
      if (!Array.isArray(parsed.likedIds)) {
        parsed.likedIds = [];
      }
      if (!Array.isArray(parsed.myOrderIds)) {
        parsed.myOrderIds = [];
      }
      if (!Array.isArray(parsed.likeEvents)) {
        parsed.likeEvents = [];
      }
      return parsed;
    } catch {
      return createSeedState();
    }
  }

  let state = loadState();

  function getAdminToken() {
    try {
      return sessionStorage.getItem(ADMIN_TOKEN_KEY) || '';
    } catch {
      return '';
    }
  }

  function setAdminToken(token) {
    try {
      if (token) {
        sessionStorage.setItem(ADMIN_TOKEN_KEY, token);
      } else {
        sessionStorage.removeItem(ADMIN_TOKEN_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }

  function clearAdminToken() {
    setAdminToken('');
  }

  function getAdminAuthHeaders(extra = {}) {
    const token = getAdminToken();
    return token ? { ...extra, Authorization: `Bearer ${token}` } : { ...extra };
  }

  function saveState() {
    try {
      const safeToStore = {
        ...state,
        // Never persist private Admin credentials or raw client passwords into localStorage
        ownerPasscode: undefined,
        adminPasscode: undefined,
        securityLog: undefined,
        accounts: (state.accounts || []).map((a) => {
          const { password, passwordHash, ...rest } = a || {};
          return rest;
        }),
      };
      // On hosted cloud mode, avoid caching private Admin inbox/CRM in localStorage when not in Admin
      if (CLOUD_API_URL && ui.portal !== 'admin') {
        safeToStore.emails = [];
        safeToStore.customers = [];
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(safeToStore));
    } catch (err) {
      console.warn('Storage quota exceeded or unavailable:', err);
    }
  }

  /* ---------- Real-Time Cloud Sync Engine (Vercel Blob API) ---------- */
  const CLOUD_API_URL =
    typeof window !== 'undefined' && /^https?:$/i.test(window.location.protocol)
      ? '/api/store'
      : null;
  let cloudQueue = Promise.resolve();
  let cloudSyncInFlight = false;
  let cloudMutationPending = 0;
  let lastAdminActivityAt = Date.now();

  function touchAdminActivity() {
    lastAdminActivityAt = Date.now();
  }

  function lockAdminSession(message = 'Owner Admin Console locked.') {
    clearAdminToken();
    if (CLOUD_API_URL) {
      state.emails = [];
      state.customers = [];
      state.securityLog = [];
    }
    saveState();
    closeAllOverlays();
    if (ui.portal === 'admin') {
      openAdminAuthPortal();
    }
    if (message) showToast(message);
  }

  function startAdminIdleGuard() {
    ['mousemove', 'keydown', 'click', 'touchstart', 'scroll'].forEach((evt) => {
      window.addEventListener(evt, touchAdminActivity, { passive: true });
    });
    setInterval(() => {
      if (ui.portal === 'admin' && Date.now() - lastAdminActivityAt > ADMIN_IDLE_TIMEOUT_MS) {
        lockAdminSession('Admin Console locked automatically after 15 minutes of inactivity.');
      }
    }, 30000);
  }

  function getSharedSnapshot(src = state) {
    return {
      version: 3,
      catalogInitialized: true,
      products: Array.isArray(src.products) ? src.products : [],
      orders: Array.isArray(src.orders) ? src.orders : [],
      emails: Array.isArray(src.emails) ? src.emails : [],
      customers: Array.isArray(src.customers) ? src.customers : [],
      accounts: Array.isArray(src.accounts) ? src.accounts : [],
      likeEvents: Array.isArray(src.likeEvents) ? src.likeEvents : [],
    };
  }

  function refreshActiveViewsAfterSync() {
    updateHeaderCounters();
    renderCatalog();
    if (ui.portal === 'admin') {
      renderAdminPortal();
    }
    const ordersDrawer = document.getElementById('orders-drawer');
    if (ordersDrawer && ordersDrawer.classList.contains('open')) {
      renderOrdersDrawer();
    }
    const likesDrawer = document.getElementById('likes-drawer');
    if (likesDrawer && likesDrawer.classList.contains('open')) {
      renderLikesDrawer();
    }
    const accountDrawer = document.getElementById('account-drawer');
    if (accountDrawer && accountDrawer.classList.contains('open')) {
      renderAccountDrawer();
    }
  }

  function applyCloudState(cloud, role = 'public') {
    if (!cloud || typeof cloud !== 'object') return;
    const products = Array.isArray(cloud.products) ? cloud.products : [];
    products.forEach(normalizeProductRecord);
    state.products = products;
    state.catalogInitialized = true;

    if (role === 'admin') {
      state.orders = Array.isArray(cloud.orders) ? cloud.orders : [];
      state.emails = Array.isArray(cloud.emails) ? cloud.emails : [];
      state.customers = Array.isArray(cloud.customers) ? cloud.customers : [];
      state.accounts = Array.isArray(cloud.accounts) ? cloud.accounts : [];
      state.likeEvents = Array.isArray(cloud.likeEvents) ? cloud.likeEvents : [];
      state.securityLog = Array.isArray(cloud.securityLog) ? cloud.securityLog : [];
    } else {
      // Public/client view: only sync this signed-in customer's own orders
      if (Array.isArray(cloud.orders)) {
        state.orders = cloud.orders;
      }
    }

    // Keep likedIds aligned with existing products so counters never show deleted pieces
    const validIds = new Set(state.products.map((p) => p.id));
    state.likedIds = (state.likedIds || []).filter((id) => validIds.has(id));

    saveState();
    refreshActiveViewsAfterSync();
  }

  async function syncFromCloud({ silent = true } = {}) {
    if (!CLOUD_API_URL || cloudSyncInFlight || cloudMutationPending > 0) return false;
    cloudSyncInFlight = true;
    const syncBtn = document.getElementById('admin-sync-btn');
    if (!silent && syncBtn) syncBtn.textContent = '↻ Syncing...';
    try {
      const wantAdmin = ui.portal === 'admin';
      const params = new URLSearchParams({ t: String(Date.now()) });
      if (wantAdmin) {
        params.set('scope', 'admin');
      } else if (state.currentUser) {
        if (state.currentUser.email) params.set('email', state.currentUser.email);
        if (state.currentUser.phone) params.set('phone', state.currentUser.phone);
      }

      const resp = await fetch(`${CLOUD_API_URL}?${params.toString()}`, {
        method: 'GET',
        cache: 'no-store',
        headers: getAdminAuthHeaders({ Accept: 'application/json' }),
      });

      if (resp.status === 401 && wantAdmin) {
        lockAdminSession('Admin session expired — please sign in again.');
        return false;
      }
      if (!resp.ok) return false;

      const data = await resp.json();
      if (data && data.ok) {
        if (data.initialized && data.state) {
          applyCloudState(data.state, data.role || (wantAdmin ? 'admin' : 'public'));
          if (!silent) showToast('Synced latest orders & jewellery from cloud.');
          return true;
        }
        if (!data.initialized) {
          const seedResp = await fetch(CLOUD_API_URL, {
            method: 'POST',
            cache: 'no-store',
            headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
            body: JSON.stringify({ action: 'init_seed', payload: { seed: getSharedSnapshot(state) } }),
          });
          if (seedResp.ok) {
            const seeded = await seedResp.json();
            if (seeded && seeded.ok && seeded.state) {
              applyCloudState(seeded.state, 'public');
              if (!silent) showToast('Cloud database initialized & synced.');
              return true;
            }
          }
        }
      }
      return false;
    } catch (err) {
      if (!silent) showToast('Could not reach cloud sync right now. Using local data.');
      return false;
    } finally {
      cloudSyncInFlight = false;
      if (syncBtn) syncBtn.textContent = '↻ Sync Live';
    }
  }

  function mutateCloud(action, payload = {}) {
    if (!CLOUD_API_URL) return Promise.resolve(false);
    cloudMutationPending += 1;
    const run = async () => {
      try {
        const enrichedPayload = { ...payload };
        if (state.currentUser && !enrichedPayload.clientEmail && !enrichedPayload.clientPhone) {
          enrichedPayload.clientEmail = state.currentUser.email || '';
          enrichedPayload.clientPhone = state.currentUser.phone || '';
        }
        const resp = await fetch(CLOUD_API_URL, {
          method: 'POST',
          cache: 'no-store',
          headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify({
            action,
            payload: enrichedPayload,
            seed: getSharedSnapshot(createSeedState()),
          }),
        });
        if (resp.status === 401) {
          lockAdminSession('Owner Admin session expired — please sign in again.');
          return false;
        }
        if (!resp.ok) return false;
        const data = await resp.json();
        if (data && data.ok && data.state) {
          applyCloudState(data.state, ui.portal === 'admin' ? 'admin' : 'public');
          return true;
        }
        return false;
      } catch (err) {
        console.warn('Cloud sync write failed (kept locally):', err);
        return false;
      } finally {
        cloudMutationPending = Math.max(0, cloudMutationPending - 1);
      }
    };
    cloudQueue = cloudQueue.then(run, run);
    return cloudQueue;
  }

  function startCloudPolling() {
    if (!CLOUD_API_URL) return;
    window.addEventListener('focus', () => syncFromCloud({ silent: true }));
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        syncFromCloud({ silent: true });
      }
    });
    setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      if (ui.portal === 'admin') {
        syncFromCloud({ silent: true });
      }
    }, 12000);
    setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      if (ui.portal === 'customer') {
        syncFromCloud({ silent: true });
      }
    }, 25000);
  }

  /* ---------- UI Ephemeral State ---------- */
  const ui = {
    portal: 'customer', // 'customer' | 'admin' | 'auth' | 'admin-auth'
    authTab: 'client-signin',
    pendingAction: null,
    category: 'All',
    cutFilter: 'All',
    styleFilter: 'All',
    search: '',
    sort: 'featured',
    cardCaratSelection: {}, // productId -> selected carat number
    adminTab: 'overview',
    emailFilter: 'All',
    selectedEmailId: null,
    ordersSearch: '',
    ordersStatus: 'All',
    customersSearch: '',
    customersTier: 'All',
    catalogueSearch: '',
    catalogueCat: 'All',
    uploadedImageDataUrl: '',
  };

  /* ---------- Helpers ---------- */
  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtCarat(val) {
    const n = Number(val) || 0;
    return `${n.toFixed(2)} ct`;
  }

  function fmtDate(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso || '');
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function fmtDateTime(iso) {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso || '');
    return d.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  function statusBadgeClass(status) {
    if (status === 'Pending Review') return 'status-pending';
    if (status === 'Carat Allocated' || status === 'In Crafting' || status === 'Ready for Handover') return 'status-progress';
    if (status === 'Completed' || status === 'Available') return 'status-success';
    if (status === 'Cancelled' || status === 'Hidden') return 'status-danger';
    return 'status-pending';
  }

  function showToast(message) {
    const stack = document.getElementById('toast-stack');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    stack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function normPhoneDigits(phone) {
    return String(phone || '').replace(/\D+/g, '').slice(-10);
  }

  function upsertCustomerRecord({ name, email, phone, city, note }) {
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanPhone = normPhoneDigits(phone);
    let existing = state.customers.find(
      (c) =>
        (cleanEmail && (c.email || '').trim().toLowerCase() === cleanEmail) ||
        (cleanPhone && normPhoneDigits(c.phone) === cleanPhone)
    );
    if (existing) {
      if (name) existing.name = name;
      if (city && !existing.city) existing.city = city;
      if (note) {
        existing.notes = existing.notes ? `${existing.notes}\n• ${note}` : note;
      }
      return existing;
    }
    const created = {
      id: `CUST-${String(state.customers.length + 1).padStart(2, '0')}-${Date.now().toString().slice(-3)}`,
      name: name || 'Boutique Client',
      email: email || '',
      phone: phone || '',
      city: city || 'Mumbai',
      tier: 'Standard',
      notes: note || '',
      joinedAt: new Date().toISOString().slice(0, 10),
    };
    state.customers.unshift(created);
    return created;
  }

  function getCustomerStats(cust) {
    const emailKey = (cust.email || '').trim().toLowerCase();
    const phoneKey = normPhoneDigits(cust.phone);
    const clientOrders = state.orders.filter(
      (o) =>
        (emailKey && (o.customerEmail || '').trim().toLowerCase() === emailKey) ||
        (phoneKey && normPhoneDigits(o.customerPhone) === phoneKey)
    );
    const clientEmails = state.emails.filter(
      (m) =>
        (emailKey && (m.email || '').trim().toLowerCase() === emailKey) ||
        (phoneKey && normPhoneDigits(m.phone) === phoneKey)
    );
    const totalCarats = clientOrders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((acc, o) => acc + (Number(o.totalCarats) || 0), 0);
    return { clientOrders, clientEmails, totalCarats };
  }

  /* ---------- Overlay Management ---------- */
  function closeAllOverlays() {
    document.getElementById('backdrop').classList.remove('open');
    document.querySelectorAll('.drawer, .modal').forEach((el) => el.classList.remove('open'));
  }

  function openOverlay(id) {
    closeAllOverlays();
    document.getElementById('backdrop').classList.add('open');
    const el = document.getElementById(id);
    if (el) el.classList.add('open');
  }

  function getMyOrders() {
    const myIds = new Set(state.myOrderIds || []);
    const u = state.currentUser;
    const uEmail = u && u.email ? u.email.trim().toLowerCase() : '';
    const uPhone = u && u.phone ? normPhoneDigits(u.phone) : '';

    return (state.orders || []).filter((o) => {
      if (myIds.has(o.id)) return true;
      if (uEmail && (o.customerEmail || '').trim().toLowerCase() === uEmail) return true;
      if (uPhone && normPhoneDigits(o.customerPhone) === uPhone) return true;
      return false;
    });
  }

  /* ==========================================================================
     CUSTOMER BOUTIQUE RENDERING
     ========================================================================== */
  function updateHeaderCounters() {
    const likedCount = (state.likedIds || []).length;
    const myOrdersCount = getMyOrders().length;
    const totalPieces = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const totalCarats = state.cart.reduce((sum, item) => sum + item.carat * item.qty, 0);

    document.getElementById('likes-count-badge').textContent = likedCount;
    const ordersBadge = document.getElementById('orders-count-badge');
    if (ordersBadge) ordersBadge.textContent = myOrdersCount;
    document.getElementById('cart-count-badge').textContent = totalPieces;
    document.getElementById('cart-carat-pill').textContent = fmtCarat(totalCarats);

    const likedTab = document.querySelector('#category-tabs .filter-tab[data-category="Liked"]');
    if (likedTab) {
      likedTab.textContent = likedCount > 0 ? `Saved Likes (${likedCount})` : 'Saved Likes';
    }
  }

  function syncCutFilterUI() {
    document.querySelectorAll('#cut-filter-bar .cut-chip[data-cut-filter]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cutFilter === ui.cutFilter);
    });
  }

  function renderStyleFilterBar() {
    const bar = document.getElementById('style-filter-bar');
    const heading = document.getElementById('style-filter-heading');
    if (!bar) return;
    const activeCat = ui.category && ui.category !== 'Liked' ? ui.category : 'All';
    const styles = getStylesForCategory(activeCat);
    if (ui.styleFilter !== 'All' && !styles.includes(ui.styleFilter)) {
      ui.styleFilter = 'All';
    }
    if (heading) {
      heading.textContent = activeCat === 'All' ? 'Jewellery Style' : `${activeCat} Style`;
    }
    bar.innerHTML =
      `<button type="button" class="style-chip ${ui.styleFilter === 'All' ? 'active' : ''}" data-style-filter="All">All Styles</button>` +
      styles
        .map(
          (st) => `
          <button type="button" class="style-chip ${ui.styleFilter === st ? 'active' : ''}" data-style-filter="${escapeHtml(st)}">
            ${escapeHtml(st)}
          </button>`
        )
        .join('');
  }

  function renderCatalog() {
    const grid = document.getElementById('product-grid');
    let list = state.products.filter((p) => p.status !== 'Hidden');

    if (ui.category === 'Liked') {
      list = list.filter((p) => state.likedIds.includes(p.id));
    } else if (ui.category !== 'All') {
      list = list.filter((p) => p.category === ui.category);
    }

    if (ui.cutFilter && ui.cutFilter !== 'All') {
      const cutKey = ui.cutFilter.toLowerCase();
      list = list.filter((p) => {
        const hay = `${p.cut || ''} ${p.name || ''} ${p.description || ''}`.toLowerCase();
        return hay.includes(cutKey);
      });
    }

    if (ui.styleFilter && ui.styleFilter !== 'All') {
      const styleWords = ui.styleFilter
        .toLowerCase()
        .replace(/[()]/g, '')
        .split(/[\s/&,-]+/)
        .filter((w) => w.length >= 3 && !['the', 'set', 'and', 'for'].includes(w));
      const fullKey = ui.styleFilter.toLowerCase();
      list = list.filter((p) => {
        const hay = `${p.style || ''} ${p.setting || ''} ${p.name || ''} ${p.description || ''}`.toLowerCase();
        if (hay.includes(fullKey)) return true;
        return styleWords.some((w) => hay.includes(w));
      });
    }

    if (ui.search.trim()) {
      const q = ui.search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.style || '').toLowerCase().includes(q) ||
          (p.setting || '').toLowerCase().includes(q) ||
          p.cut.toLowerCase().includes(q) ||
          p.metal.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q)
      );
    }

    if (ui.sort === 'carat-asc') {
      list.sort((a, b) => a.defaultCarat - b.defaultCarat);
    } else if (ui.sort === 'carat-desc') {
      list.sort((a, b) => b.defaultCarat - a.defaultCarat);
    } else if (ui.sort === 'likes-desc') {
      list.sort((a, b) => (b.likes || 0) - (a.likes || 0));
    }

    const totalVisibleProducts = state.products.filter((p) => p.status !== 'Hidden').length;

    if (!list.length) {
      if (totalVisibleProducts === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column:1 / -1;">
            <h4>Collection Updating</h4>
            <p>New diamond creations are currently being added by The Diamond World. Reach us directly on <strong class="tabular">+91 98207 60499</strong> for bespoke carat requests.</p>
            <a href="#contact-owner" class="btn btn-outline btn-sm">Contact the Owner</a>
          </div>`;
        return;
      }
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1 / -1;">
          <h4>No creations match your selection</h4>
          <p>Explore another category, style, or diamond shape, or clear filters to view the full collection. Any piece can also be custom-crafted in your preferred style &amp; shape.</p>
          <button type="button" class="btn btn-outline btn-sm" id="reset-catalog-filter">View All Creations</button>
        </div>`;
      const resetBtn = document.getElementById('reset-catalog-filter');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          ui.category = 'All';
          ui.cutFilter = 'All';
          ui.styleFilter = 'All';
          ui.search = '';
          document.getElementById('catalog-search').value = '';
          syncCategoryTabUI();
          syncCutFilterUI();
          renderStyleFilterBar();
          renderCatalog();
        });
      }
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const isLiked = (state.likedIds || []).includes(p.id);
        const chosenCarat = ui.cardCaratSelection[p.id] ?? p.defaultCarat;
        const pills = (p.caratOptions || [p.defaultCarat])
          .map(
            (ct) => `
            <button type="button"
              class="carat-pill tabular ${Number(chosenCarat) === Number(ct) ? 'selected' : ''}"
              data-card-carat="${p.id}"
              data-carat="${ct}">
              ${Number(ct).toFixed(2)} ct
            </button>`
          )
          .join('');

        return `
          <article class="product-card" data-product-card="${p.id}">
            <div class="product-media" data-open-detail="${p.id}">
              <img src="${resolveMedia(p.image)}" alt="${escapeHtml(p.name)}" />
              <div class="product-badges">
                <span class="carat-tag tabular">${fmtCarat(chosenCarat)} · ${escapeHtml(p.status)}</span>
              </div>
              <button type="button" class="like-btn ${isLiked ? 'liked' : ''}" data-toggle-like="${p.id}" aria-label="Like ${escapeHtml(p.name)}">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              </button>
            </div>

            <div class="product-body">
              <div class="product-meta-row">
                <span class="product-cat">${escapeHtml(p.category)}${p.style ? ` · ${escapeHtml(p.style)}` : ''}</span>
                <button type="button" class="product-likes-count tabular" data-toggle-like="${p.id}" aria-label="${isLiked ? 'Unlike' : 'Like'} ${escapeHtml(p.name)}" title="${isLiked ? 'Remove from Saved Likes' : 'Save to Likes'}">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="${isLiked ? '#9e2f3d' : 'none'}" stroke="${isLiked ? '#9e2f3d' : 'currentColor'}" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                  ${p.likes || 0}
                </button>
              </div>

              <h3 class="product-name" data-open-detail="${p.id}">${escapeHtml(p.name)}</h3>
              <p class="product-specs">${escapeHtml(p.cut)} · ${escapeHtml(p.clarity)}${p.setting ? ` · ${escapeHtml(p.setting)}` : ''}</p>

              <div class="carat-selector-row">
                <div class="carat-selector-label">
                  <span>Select Diamond Carat</span>
                  <span class="tabular" style="color:var(--ink-primary);font-weight:600;">${fmtCarat(chosenCarat)}</span>
                </div>
                <div class="carat-pills">${pills}</div>
              </div>

              <div class="product-card-actions">
                <button type="button" class="btn btn-primary btn-sm" data-quick-add="${p.id}">Add to Bag</button>
                <button type="button" class="btn btn-outline btn-sm" data-open-detail="${p.id}">Customize</button>
              </div>
            </div>
          </article>`;
      })
      .join('');
  }

  function syncCategoryTabUI() {
    document.querySelectorAll('#category-tabs .filter-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === ui.category);
    });
    document.querySelectorAll('.nav-link[data-nav-cat]').forEach((link) => {
      link.classList.toggle('active', link.dataset.navCat === ui.category);
    });
    renderStyleFilterBar();
  }

  function requireClientSignIn(noticeText, pendingFn) {
    if (state.currentUser) return true;
    ui.pendingAction = pendingFn || null;
    openAuthPortal('client-signin', noticeText || 'Sign in with Gmail or your account to use your Acquisition Bag and Orders.');
    return false;
  }

  function toggleLike(productId) {
    const product = state.products.find((p) => p.id === productId);
    if (!product) return;
    state.likedIds = state.likedIds || [];
    state.likeEvents = state.likeEvents || [];
    const idx = state.likedIds.indexOf(productId);
    let delta = 0;
    let likeEvent = null;
    if (idx === -1) {
      state.likedIds.unshift(productId);
      product.likes = (product.likes || 0) + 1;
      delta = 1;
      likeEvent = {
        productId: product.id,
        name: product.name,
        category: product.category,
        carat: product.defaultCarat,
        customerName: state.currentUser ? state.currentUser.name : 'Boutique Guest',
        customerEmail: state.currentUser ? state.currentUser.email : '',
        date: new Date().toISOString(),
      };
      state.likeEvents.unshift(likeEvent);
      if (state.likeEvents.length > 40) state.likeEvents = state.likeEvents.slice(0, 40);
      showToast(`Liked "${product.name}" — saved to your Likes Vault.`);
    } else {
      state.likedIds.splice(idx, 1);
      product.likes = Math.max(0, (product.likes || 1) - 1);
      delta = -1;
      showToast(`Removed "${product.name}" from Saved Likes.`);
    }
    saveState();
    mutateCloud('toggle_like', { productId, delta, likeEvent });
    updateHeaderCounters();
    renderCatalog();
    if (document.getElementById('likes-drawer').classList.contains('open')) {
      renderLikesDrawer();
    }
    if (state.currentUser && document.getElementById('account-drawer').classList.contains('open')) {
      renderAccountDrawer();
    }
  }

  function formatItemSpecs(it) {
    const parts = [];
    if (it.style) parts.push(`Style: ${it.style}`);
    if (it.cut) parts.push(`Shape: ${it.cut}`);
    if (it.setting) parts.push(`Setting: ${it.setting}`);
    if (it.finish) parts.push(`Finish: ${it.finish}`);
    if (it.clarity) parts.push(`Grade: ${it.clarity}`);
    if (it.origin) parts.push(it.origin);
    if (it.sizing) parts.push(it.sizing);
    return parts.join(' · ');
  }

  function addToCart(
    productId,
    caratWeight,
    metalChoice,
    qty = 1,
    karatChoice = '',
    cutChoice = '',
    clarityChoice = '',
    extraOpts = {}
  ) {
    if (
      !requireClientSignIn('Sign in with Gmail or your account to add pieces to your bag and place carat orders.', () =>
        addToCart(productId, caratWeight, metalChoice, qty, karatChoice, cutChoice, clarityChoice, extraOpts)
      )
    ) {
      return false;
    }
    const product = state.products.find((p) => p.id === productId);
    if (!product) return false;
    const carat = Number(Number(caratWeight || product.defaultCarat).toFixed(2));
    const baseMetal = stripHardcodedPurity(metalChoice || product.metal || 'White Gold');
    const karat = (karatChoice || '').trim();
    const metalLabel = karat ? `${baseMetal} (${karat})` : baseMetal;
    const cutLabel = (cutChoice || product.cut || '').trim();
    const clarityLabel = (clarityChoice || product.clarity || '').trim();
    const styleLabel = (extraOpts.style || product.style || '').trim();
    const settingLabel = (extraOpts.setting || product.setting || '').trim();
    const finishLabel = (extraOpts.finish || product.finish || '').trim();
    const originLabel = (extraOpts.origin || '').trim();
    const sizingLabel = (extraOpts.sizing || '').trim();
    const quantity = Math.max(1, Number(qty) || 1);

    const specKey = `${productId}_${carat}_${metalLabel}_${cutLabel}_${clarityLabel}_${styleLabel}_${settingLabel}_${finishLabel}_${originLabel}_${sizingLabel}`;
    const existing = state.cart.find((item) => item.key === specKey);
    if (existing) {
      existing.qty += quantity;
    } else {
      state.cart.push({
        key: specKey,
        productId,
        name: product.name,
        category: product.category,
        image: product.image,
        carat,
        metal: metalLabel,
        karat,
        cut: cutLabel,
        clarity: clarityLabel,
        style: styleLabel,
        setting: settingLabel,
        finish: finishLabel,
        origin: originLabel,
        sizing: sizingLabel,
        qty: quantity,
      });
    }
    saveState();
    updateHeaderCounters();
    renderCartDrawer();
    showToast(`Added ${product.name} (${styleLabel ? `${styleLabel} · ` : ''}${metalLabel} · ${fmtCarat(carat)}) to your Acquisition Bag.`);
    return true;
  }

  /* ---------- Product Detail & Bespoke Style / Cut / Setting / Finish / Metal / Karat / Carat Configurator ---------- */
  function openProductDetail(productId) {
    const p = state.products.find((item) => item.id === productId);
    if (!p) return;

    const initialCarat = ui.cardCaratSelection[p.id] ?? p.defaultCarat;
    const gallery = p.gallery && p.gallery.length ? p.gallery : [p.image];
    const metals = p.metal && !ALL_METALS.includes(p.metal) ? [p.metal, ...ALL_METALS] : [...ALL_METALS];
    const initialMetal = p.metal || metals[0];
    const settingList = p.setting && !SETTING_OPTIONS.includes(p.setting) ? [p.setting, ...SETTING_OPTIONS] : [...SETTING_OPTIONS];
    const finishList = p.finish && !FINISH_OPTIONS.includes(p.finish) ? [p.finish, ...FINISH_OPTIONS] : [...FINISH_OPTIONS];
    const isLiked = (state.likedIds || []).includes(p.id);
    const cutList = p.cut && !ALL_DIAMOND_CUTS.includes(p.cut) ? [p.cut, ...ALL_DIAMOND_CUTS] : [...ALL_DIAMOND_CUTS];
    const initialCut = p.cut || cutList[0];
    const catStyles = getStylesForCategory(p.category);
    const styleList = p.style && !catStyles.includes(p.style) ? [p.style, ...catStyles] : [...catStyles];
    const initialStyle = p.style || styleList[0];
    const sizingCfg = getSizingConfigForCategory(p.category);

    document.getElementById('product-modal-cat').textContent = `${p.category}${p.style ? ` · ${p.style}` : ''} · ${p.sku}`;
    document.getElementById('product-modal-title').textContent = p.name;

    const body = document.getElementById('product-modal-body');
    body.innerHTML = `
      <div class="product-detail-layout">
        <div>
          <div class="detail-gallery-main" id="detail-gallery-main">
            <img id="detail-main-img" src="${resolveMedia(gallery[0])}" alt="${escapeHtml(p.name)}" />
            <div class="loupe-lens" id="detail-loupe-lens" aria-hidden="true"></div>
            <button type="button" class="loupe-toggle-btn" id="detail-loupe-toggle" aria-pressed="false">◎ 10× Loupe</button>
          </div>
          ${
            gallery.length > 1
              ? `<div class="detail-thumbs">
                  ${gallery
                    .map(
                      (imgKey, i) => `
                    <button type="button" class="detail-thumb-btn ${i === 0 ? 'active' : ''}" data-thumb-src="${resolveMedia(imgKey)}">
                      <img src="${resolveMedia(imgKey)}" alt="Angle ${i + 1}" />
                    </button>`
                    )
                    .join('')}
                </div>`
              : ''
          }
        </div>

        <div>
          <p style="margin:0 0 14px;color:var(--ink-secondary);line-height:1.75;font-size:14px;">${escapeHtml(p.description)}</p>

          <div class="spec-grid">
            <div class="spec-box">
              <div class="spec-box-label">Signature Cut</div>
              <div class="spec-box-val">${escapeHtml(p.cut)}</div>
            </div>
            <div class="spec-box">
              <div class="spec-box-label">Signature Grade</div>
              <div class="spec-box-val">${escapeHtml(p.clarity)}</div>
            </div>
            <div class="spec-box">
              <div class="spec-box-label">Certification</div>
              <div class="spec-box-val">${escapeHtml(p.certification || 'GIA Certified')}</div>
            </div>
            <div class="spec-box">
              <div class="spec-box-label">Bespoke Options</div>
              <div class="spec-box-val">Style, Shape, Setting &amp; Carat</div>
            </div>
          </div>

          <div class="form-field" style="margin-bottom:14px;">
            <label class="field-label" for="detail-style-select">Choose ${escapeHtml(p.category)} Style</label>
            <select id="detail-style-select" class="select">
              ${styleList.map((st) => `<option value="${escapeHtml(st)}" ${st === initialStyle ? 'selected' : ''}>${escapeHtml(st)}${st === p.style ? ' (Signature)' : ''}</option>`).join('')}
            </select>
            <input type="text" id="detail-custom-style" class="input" style="margin-top:8px;height:36px;" placeholder="Or describe your custom jewellery style (e.g. Hidden Halo with Split Shank)..." />
          </div>

          <div class="form-field" style="margin-bottom:14px;">
            <label class="field-label" for="detail-cut-select">Choose Diamond Cut / Shape</label>
            <select id="detail-cut-select" class="select">
              ${cutList.map((c) => `<option value="${escapeHtml(c)}" ${c === initialCut ? 'selected' : ''}>${escapeHtml(c)}${c === p.cut ? ' (Signature)' : ''}</option>`).join('')}
            </select>
            <input type="text" id="detail-custom-cut" class="input" style="margin-top:8px;height:36px;" placeholder="Or type a custom shape combination (e.g. Emerald Center with Pear Sides)..." />
          </div>

          <div class="detail-option-grid">
            <div class="form-field">
              <label class="field-label" for="detail-setting-select">Setting Technique</label>
              <select id="detail-setting-select" class="select">
                ${settingList.map((s) => `<option value="${escapeHtml(s)}" ${p.setting && s === p.setting ? 'selected' : ''}>${escapeHtml(s)}</option>`).join('')}
              </select>
            </div>
            <div class="form-field">
              <label class="field-label" for="detail-finish-select">Surface Finish</label>
              <select id="detail-finish-select" class="select">
                ${finishList.map((f) => `<option value="${escapeHtml(f)}" ${p.finish && f === p.finish ? 'selected' : ''}>${escapeHtml(f)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="detail-option-grid">
            <div class="form-field">
              <label class="field-label" for="detail-clarity-select">Diamond Clarity</label>
              <select id="detail-clarity-select" class="select">
                ${CLARITY_OPTIONS.map((cl) => `<option value="${escapeHtml(cl)}">${escapeHtml(cl)}</option>`).join('')}
              </select>
            </div>
            <div class="form-field">
              <label class="field-label" for="detail-color-select">Diamond Color</label>
              <select id="detail-color-select" class="select">
                ${COLOR_OPTIONS.map((co) => `<option value="${escapeHtml(co)}">${escapeHtml(co)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="detail-option-grid">
            <div class="form-field">
              <label class="field-label" for="detail-origin-select">Diamond Origin</label>
              <select id="detail-origin-select" class="select">
                ${DIAMOND_ORIGIN_OPTIONS.map((o) => `<option value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join('')}
              </select>
            </div>
            <div class="form-field">
              <label class="field-label" for="detail-sizing-select">${escapeHtml(sizingCfg.label)}</label>
              <select id="detail-sizing-select" class="select">
                ${sizingCfg.options.map((sz) => `<option value="${escapeHtml(sz)}">${escapeHtml(sz)}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="form-field" style="margin-bottom:14px;">
            <label class="field-label" for="detail-metal-select">Choose Your Precious Metal</label>
            <select id="detail-metal-select" class="select">
              ${metals.map((m) => `<option value="${escapeHtml(m)}" ${m === initialMetal ? 'selected' : ''}>${escapeHtml(m)}</option>`).join('')}
            </select>
          </div>

          <div class="form-field" style="margin-bottom:16px;">
            <div style="display:flex;justify-content:space-between;align-items:baseline;">
              <label class="field-label" for="detail-custom-karat">Choose Your Karat / Purity</label>
              <span id="detail-karat-readout" class="tabular" style="font-size:12px;font-weight:600;color:var(--accent-gold);">Custom</span>
            </div>
            <div class="carat-pills" id="detail-karat-pills" style="margin-top:4px;"></div>
            <input type="text" id="detail-custom-karat" class="input" style="margin-top:8px;height:36px;" placeholder="Or type your desired karat/purity (e.g. 14K, 22K, 24K, 950)..." />
          </div>

          <div class="carat-range-box">
            <div class="carat-range-header">
              <span class="field-label" style="color:var(--ink-primary);">Diamond Carat Weight</span>
              <span class="carat-range-readout tabular" id="detail-carat-readout">${fmtCarat(initialCarat)}</span>
            </div>
            <div class="carat-pills" style="margin-bottom:12px;">
              ${(p.caratOptions || [p.defaultCarat])
                .map(
                  (ct) => `
                <button type="button" class="carat-pill tabular ${Number(ct) === Number(initialCarat) ? 'selected' : ''}" data-modal-carat-preset="${ct}">
                  ${Number(ct).toFixed(2)} ct
                </button>`
                )
                .join('')}
            </div>
            <input type="range" id="detail-carat-slider" class="carat-slider"
              min="${p.minCarat || 0.5}" max="${p.maxCarat || 25}" step="0.10" value="${initialCarat}" />
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:6px;gap:10px;">
              <span style="font-size:11.5px;color:var(--ink-secondary);">Fine-tune exact diamond carat (${(p.minCarat || 0.5).toFixed(2)} – ${(p.maxCarat || 25).toFixed(2)} ct)</span>
              <input type="number" id="detail-carat-number" class="input tabular" style="width:96px;height:32px;padding:4px 8px;"
                min="${p.minCarat || 0.5}" max="${p.maxCarat || 35}" step="0.05" value="${Number(initialCarat).toFixed(2)}" />
            </div>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:18px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <span class="field-label">Qty</span>
              <div class="qty-stepper">
                <button type="button" id="detail-qty-dec">−</button>
                <span id="detail-qty-val" class="tabular">1</span>
                <button type="button" id="detail-qty-inc">+</button>
              </div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:10px;letter-spacing:0.15em;text-transform:uppercase;color:var(--ink-muted);">Total Carat Allocation</div>
              <div id="detail-total-carat" class="tabular" style="font-family:var(--font-serif);font-size:22px;font-weight:600;">${fmtCarat(initialCarat)}</div>
            </div>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:10px;">
            <button type="button" class="btn btn-primary" id="detail-add-bag">Add to Bag</button>
            <button type="button" class="btn btn-gold" id="detail-buy-now">Buy / Acquire Now</button>
          </div>
          <button type="button" class="btn btn-outline btn-block btn-sm" id="detail-like-btn">
            ${isLiked ? '♥ Saved in Your Likes' : '♡ Save to Liked Vault'}
          </button>
        </div>
      </div>
    `;

    let chosenCarat = Number(initialCarat);
    let chosenKarat = '';
    let qty = 1;

    const styleSelect = document.getElementById('detail-style-select');
    const customStyleInput = document.getElementById('detail-custom-style');
    const cutSelect = document.getElementById('detail-cut-select');
    const customCutInput = document.getElementById('detail-custom-cut');
    const settingSelect = document.getElementById('detail-setting-select');
    const finishSelect = document.getElementById('detail-finish-select');
    const claritySelect = document.getElementById('detail-clarity-select');
    const colorSelect = document.getElementById('detail-color-select');
    const originSelect = document.getElementById('detail-origin-select');
    const sizingSelect = document.getElementById('detail-sizing-select');
    const metalSelect = document.getElementById('detail-metal-select');
    const karatPillsWrap = document.getElementById('detail-karat-pills');
    const customKaratInput = document.getElementById('detail-custom-karat');
    const karatReadout = document.getElementById('detail-karat-readout');

    function getSelectedSpecs() {
      const styleVal = customStyleInput.value.trim() || styleSelect.value || p.style || '';
      const cutVal = customCutInput.value.trim() || cutSelect.value || p.cut || '';
      const settingVal = settingSelect.value === 'As Listed' ? p.setting || '' : settingSelect.value;
      const finishVal = finishSelect.value === 'As Listed' ? p.finish || '' : finishSelect.value;
      const clVal = claritySelect.value;
      const coVal = colorSelect.value;
      let gradeVal = p.clarity || '';
      if (clVal !== 'As Listed' && coVal !== 'As Listed') {
        gradeVal = `${clVal} · ${coVal}`;
      } else if (clVal !== 'As Listed') {
        gradeVal = clVal;
      } else if (coVal !== 'As Listed') {
        gradeVal = coVal;
      }
      const originVal = originSelect.value;
      const sizingVal = sizingSelect.value;
      return {
        cutVal,
        gradeVal,
        extraOpts: {
          style: styleVal,
          setting: settingVal,
          finish: finishVal,
          origin: originVal,
          sizing: sizingVal,
        },
      };
    }

    function renderKaratPills(selectedMetal) {
      const opts = getKaratOptionsForMetal(selectedMetal);
      if (!opts.includes(chosenKarat)) {
        chosenKarat = opts[1] || opts[0];
      }
      karatReadout.textContent = chosenKarat;
      customKaratInput.value = '';
      karatPillsWrap.innerHTML = opts
        .map(
          (k) => `
          <button type="button" class="carat-pill ${k === chosenKarat ? 'selected' : ''}" data-karat-opt="${escapeHtml(k)}">
            ${escapeHtml(k)}
          </button>`
        )
        .join('');
      karatPillsWrap.querySelectorAll('[data-karat-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          chosenKarat = btn.dataset.karatOpt;
          customKaratInput.value = '';
          karatReadout.textContent = chosenKarat;
          karatPillsWrap.querySelectorAll('[data-karat-opt]').forEach((b) =>
            b.classList.toggle('selected', b.dataset.karatOpt === chosenKarat)
          );
        });
      });
    }

    renderKaratPills(initialMetal);
    metalSelect.addEventListener('change', () => renderKaratPills(metalSelect.value));
    customKaratInput.addEventListener('input', (e) => {
      const val = e.target.value.trim();
      if (val) {
        chosenKarat = val;
        karatReadout.textContent = val;
        karatPillsWrap.querySelectorAll('[data-karat-opt]').forEach((b) => b.classList.remove('selected'));
      }
    });

    // Interactive 10x Gemologist Loupe Inspector
    const galleryMain = document.getElementById('detail-gallery-main');
    const detailImg = document.getElementById('detail-main-img');
    const loupeLens = document.getElementById('detail-loupe-lens');
    const loupeToggle = document.getElementById('detail-loupe-toggle');
    if (galleryMain && detailImg && loupeLens && loupeToggle) {
      let loupeActive = false;
      const ZOOM = 2.6;

      const updateLoupeAt = (clientX, clientY) => {
        const rect = galleryMain.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
        const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
        const bgW = rect.width * ZOOM;
        const bgH = rect.height * ZOOM;
        const lensHalf = 78;
        loupeLens.style.left = `${x}px`;
        loupeLens.style.top = `${y}px`;
        loupeLens.style.backgroundImage = `url("${detailImg.src}")`;
        loupeLens.style.backgroundSize = `${bgW}px ${bgH}px`;
        loupeLens.style.backgroundPosition = `${-(x * ZOOM - lensHalf)}px ${-(y * ZOOM - lensHalf)}px`;
        loupeLens.classList.add('visible');
      };

      loupeToggle.addEventListener('click', (ev) => {
        ev.stopPropagation();
        loupeActive = !loupeActive;
        loupeToggle.classList.toggle('active', loupeActive);
        loupeToggle.setAttribute('aria-pressed', String(loupeActive));
        loupeToggle.textContent = loupeActive ? '✕ Exit Loupe' : '◎ 10× Loupe';
        galleryMain.classList.toggle('loupe-armed', loupeActive);
        if (!loupeActive) {
          loupeLens.classList.remove('visible');
        } else {
          const r = galleryMain.getBoundingClientRect();
          updateLoupeAt(r.left + r.width / 2, r.top + r.height / 2);
        }
      });

      galleryMain.addEventListener('pointermove', (ev) => {
        if (!loupeActive) return;
        updateLoupeAt(ev.clientX, ev.clientY);
      });
      galleryMain.addEventListener('touchstart', (ev) => {
        if (!loupeActive || !ev.touches.length) return;
        updateLoupeAt(ev.touches[0].clientX, ev.touches[0].clientY);
      }, { passive: true });
      galleryMain.addEventListener('touchmove', (ev) => {
        if (!loupeActive || !ev.touches.length) return;
        ev.preventDefault();
        updateLoupeAt(ev.touches[0].clientX, ev.touches[0].clientY);
      }, { passive: false });
      galleryMain.addEventListener('pointerleave', () => {
        if (loupeActive) loupeLens.classList.remove('visible');
      });
      galleryMain.addEventListener('touchmove', (ev) => {
        if (!loupeActive || !ev.touches || !ev.touches[0]) return;
        ev.preventDefault();
        updateLoupeAt(ev.touches[0].clientX, ev.touches[0].clientY);
      }, { passive: false });
    }

    const slider = document.getElementById('detail-carat-slider');
    const numInput = document.getElementById('detail-carat-number');
    const readout = document.getElementById('detail-carat-readout');
    const totalEl = document.getElementById('detail-total-carat');
    const qtyEl = document.getElementById('detail-qty-val');

    function syncCaratUI(val) {
      chosenCarat = Math.max(0.25, Number(val) || p.defaultCarat);
      slider.value = Math.min(Number(slider.max), Math.max(Number(slider.min), chosenCarat));
      numInput.value = chosenCarat.toFixed(2);
      readout.textContent = fmtCarat(chosenCarat);
      totalEl.textContent = fmtCarat(chosenCarat * qty);
      body.querySelectorAll('[data-modal-carat-preset]').forEach((b) => {
        b.classList.toggle('selected', Math.abs(Number(b.dataset.modalCaratPreset) - chosenCarat) < 0.001);
      });
    }

    slider.addEventListener('input', (e) => syncCaratUI(e.target.value));
    numInput.addEventListener('change', (e) => syncCaratUI(e.target.value));

    body.querySelectorAll('[data-modal-carat-preset]').forEach((btn) => {
      btn.addEventListener('click', () => syncCaratUI(btn.dataset.modalCaratPreset));
    });

    body.querySelectorAll('[data-thumb-src]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.getElementById('detail-main-img').src = btn.dataset.thumbSrc;
        body.querySelectorAll('[data-thumb-src]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    document.getElementById('detail-qty-dec').addEventListener('click', () => {
      qty = Math.max(1, qty - 1);
      qtyEl.textContent = qty;
      totalEl.textContent = fmtCarat(chosenCarat * qty);
    });
    document.getElementById('detail-qty-inc').addEventListener('click', () => {
      qty += 1;
      qtyEl.textContent = qty;
      totalEl.textContent = fmtCarat(chosenCarat * qty);
    });

    document.getElementById('detail-add-bag').addEventListener('click', () => {
      const metal = metalSelect.value;
      const karatVal = customKaratInput.value.trim() || chosenKarat;
      const { cutVal, gradeVal, extraOpts } = getSelectedSpecs();
      ui.cardCaratSelection[p.id] = chosenCarat;
      if (addToCart(p.id, chosenCarat, metal, qty, karatVal, cutVal, gradeVal, extraOpts)) {
        closeAllOverlays();
        renderCatalog();
      }
    });

    document.getElementById('detail-buy-now').addEventListener('click', () => {
      const metal = metalSelect.value;
      const karatVal = customKaratInput.value.trim() || chosenKarat;
      const { cutVal, gradeVal, extraOpts } = getSelectedSpecs();
      ui.cardCaratSelection[p.id] = chosenCarat;
      if (addToCart(p.id, chosenCarat, metal, qty, karatVal, cutVal, gradeVal, extraOpts)) {
        openCheckoutModal();
      }
    });

    document.getElementById('detail-like-btn').addEventListener('click', () => {
      toggleLike(p.id);
      const nowLiked = (state.likedIds || []).includes(p.id);
      document.getElementById('detail-like-btn').textContent = nowLiked
        ? '♥ Saved in Your Likes'
        : '♡ Save to Liked Vault';
    });

    openOverlay('product-modal');
  }

  /* ---------- Cart Drawer ---------- */
  function renderCartDrawer() {
    const body = document.getElementById('cart-drawer-body');
    const footer = document.getElementById('cart-drawer-footer');

    if (!state.cart.length) {
      body.innerHTML = `
        <div class="empty-state">
          <h4>Your Acquisition Bag is Empty</h4>
          <p>Select your desired carat weight on any creation to reserve diamonds with our atelier.</p>
        </div>`;
      footer.innerHTML = `
        <button type="button" class="btn btn-outline btn-block" data-close-overlay>Continue Exploring</button>`;
      return;
    }

    const totalCarats = state.cart.reduce((sum, item) => sum + item.carat * item.qty, 0);
    const totalPieces = state.cart.reduce((sum, item) => sum + item.qty, 0);

    body.innerHTML = state.cart
      .map(
        (item, idx) => {
          const specs = formatItemSpecs(item);
          return `
        <div class="cart-item">
          <img class="cart-thumb" src="${resolveMedia(item.image)}" alt="${escapeHtml(item.name)}" />
          <div>
            <h4 class="cart-item-title">${escapeHtml(item.name)}</h4>
            <div class="cart-item-meta">${escapeHtml(item.metal)} · ${fmtCarat(item.carat)} per piece${specs ? `<br/>${escapeHtml(specs)}` : ''}</div>
            <div class="cart-item-controls">
              <div class="qty-stepper">
                <button type="button" data-cart-dec="${idx}" aria-label="Decrease quantity">−</button>
                <span class="tabular">${item.qty}</span>
                <button type="button" data-cart-inc="${idx}" aria-label="Increase quantity">+</button>
              </div>
              <strong class="tabular" style="font-size:13.5px;color:var(--accent-gold);">${fmtCarat(item.carat * item.qty)}</strong>
              <button type="button" class="btn-ghost btn-sm" data-cart-remove="${idx}" style="font-size:11px;padding:0 6px;">Remove</button>
            </div>
          </div>
        </div>`;
        }
      )
      .join('');

    footer.innerHTML = `
      <div class="carat-total-box">
        <div>
          <div style="font-size:10.5px;letter-spacing:0.16em;text-transform:uppercase;color:var(--ink-muted);">Total Carat Weight</div>
          <div style="font-size:12px;color:var(--ink-secondary);">${totalPieces} ${totalPieces === 1 ? 'creation' : 'creations'} selected</div>
        </div>
        <div class="carat-total-val tabular">${fmtCarat(totalCarats)}</div>
      </div>
      <p class="carat-policy-note">No upfront monetary checkout — orders are confirmed directly by The Diamond World based on your chosen metal, karat, and certified carat weight.</p>
      <button type="button" class="btn btn-primary btn-block" id="proceed-checkout-btn">Complete Carat Acquisition</button>
    `;

    body.querySelectorAll('[data-cart-dec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.cartDec);
        if (state.cart[i].qty > 1) {
          state.cart[i].qty -= 1;
        } else {
          state.cart.splice(i, 1);
        }
        saveState();
        updateHeaderCounters();
        renderCartDrawer();
      });
    });

    body.querySelectorAll('[data-cart-inc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.cartInc);
        state.cart[i].qty += 1;
        saveState();
        updateHeaderCounters();
        renderCartDrawer();
      });
    });

    body.querySelectorAll('[data-cart-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.cart.splice(Number(btn.dataset.cartRemove), 1);
        saveState();
        updateHeaderCounters();
        renderCartDrawer();
      });
    });

    const checkoutBtn = document.getElementById('proceed-checkout-btn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', openCheckoutModal);
    }
  }

  /* ---------- Liked Vault Drawer ---------- */
  function renderLikesDrawer() {
    const body = document.getElementById('likes-drawer-body');
    const footer = document.getElementById('likes-drawer-footer');
    const titleEl = document.getElementById('likes-drawer-title');
    const likedProducts = (state.likedIds || [])
      .map((id) => state.products.find((p) => p.id === id))
      .filter(Boolean);

    if (titleEl) {
      titleEl.textContent = likedProducts.length ? `Saved Likes (${likedProducts.length})` : 'Saved Likes';
    }

    if (!likedProducts.length) {
      body.innerHTML = `
        <div class="empty-state">
          <h4>No Liked Creations Yet</h4>
          <p>Tap the heart icon (♡) on any diamond piece to save it here for quick comparison and carat selection.</p>
        </div>`;
      if (footer) {
        footer.innerHTML = `<button type="button" class="btn btn-outline btn-block" data-close-overlay>Explore Collection</button>`;
      }
      return;
    }

    body.innerHTML = likedProducts
      .map(
        (p) => `
        <div class="cart-item">
          <img class="cart-thumb" src="${resolveMedia(p.image)}" alt="${escapeHtml(p.name)}" />
          <div>
            <h4 class="cart-item-title">${escapeHtml(p.name)}</h4>
            <div class="cart-item-meta">${escapeHtml(p.metal)} · Signature ${fmtCarat(p.defaultCarat)}</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary btn-sm" data-like-to-bag="${p.id}">Add to Bag</button>
              <button type="button" class="btn btn-outline btn-sm" data-like-detail="${p.id}">Configure</button>
              <button type="button" class="btn btn-ghost btn-sm" data-like-remove="${p.id}">Remove</button>
            </div>
          </div>
        </div>`
      )
      .join('');

    if (footer) {
      footer.innerHTML = `
        <button type="button" class="btn btn-primary btn-block" id="likes-view-in-grid-btn">View All Liked in Gallery (${likedProducts.length})</button>
      `;
      document.getElementById('likes-view-in-grid-btn').addEventListener('click', () => {
        ui.category = 'Liked';
        syncCategoryTabUI();
        renderCatalog();
        closeAllOverlays();
        document.getElementById('collections').scrollIntoView({ behavior: 'smooth' });
      });
    }

    body.querySelectorAll('[data-like-to-bag]').forEach((b) =>
      b.addEventListener('click', () => addToCart(b.dataset.likeToBag))
    );
    body.querySelectorAll('[data-like-detail]').forEach((b) =>
      b.addEventListener('click', () => openProductDetail(b.dataset.likeDetail))
    );
    body.querySelectorAll('[data-like-remove]').forEach((b) =>
      b.addEventListener('click', () => toggleLike(b.dataset.likeRemove))
    );
  }

  /* ---------- My Orders Drawer (Guest + Signed-In + Lookup) ---------- */
  function renderOrdersDrawer(lookupQuery = '', cloudLookupList = null) {
    const body = document.getElementById('orders-drawer-body');
    const footer = document.getElementById('orders-drawer-footer');
    if (!body) return;

    const q = (lookupQuery || '').trim().toLowerCase();
    let list = getMyOrders();
    let isLookup = false;

    if (q) {
      isLookup = true;
      if (Array.isArray(cloudLookupList)) {
        list = cloudLookupList;
      } else {
        const cleanPhoneQ = q.replace(/\s+/g, '');
        list = (state.orders || []).filter(
          (o) =>
            o.id.toLowerCase().includes(q) ||
            (o.customerEmail || '').toLowerCase().includes(q) ||
            (o.customerPhone || '').replace(/\s+/g, '').includes(cleanPhoneQ) ||
            (o.customerName || '').toLowerCase().includes(q)
        );
      }
    }

    const totalCarats = list
      .filter((o) => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + (Number(o.totalCarats) || 0), 0);

    body.innerHTML = `
      <form id="order-lookup-form" style="display:flex;gap:8px;margin-bottom:18px;">
        <input type="search" id="order-lookup-input" class="input" value="${escapeHtml(lookupQuery)}" placeholder="Track by Order ID, email, or phone..." style="height:38px;" />
        <button type="submit" class="btn btn-outline btn-sm" style="height:38px;">Find</button>
      </form>

      ${
        list.length
          ? `<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid var(--border-hairline);">
              <span class="field-label">${isLookup ? `Matching Orders (${list.length})` : `Your Carat Orders (${list.length})`}</span>
              <strong class="tabular" style="font-size:14px;color:var(--accent-gold);">${fmtCarat(totalCarats)} Total</strong>
            </div>
            ${list
              .map(
                (o) => `
              <div style="border:1px solid var(--border-hairline);background:var(--bg-canvas);padding:14px 16px;margin-bottom:14px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                  <div>
                    <strong class="tabular" style="font-size:13.5px;">${escapeHtml(o.id)}</strong>
                    <div style="font-size:11px;color:var(--ink-muted);">${fmtDateTime(o.date)}</div>
                  </div>
                  <span class="status-badge ${statusBadgeClass(o.status)}">${escapeHtml(o.status)}</span>
                </div>

                <div style="display:flex;flex-direction:column;gap:8px;margin:10px 0;">
                  ${o.items
                    .map(
                      (it) => `
                    <div style="display:flex;align-items:center;gap:10px;background:var(--bg-surface);border:1px solid var(--border-hairline);padding:8px;">
                      <img src="${resolveMedia(it.image)}" alt="${escapeHtml(it.name)}" style="width:42px;height:48px;object-fit:cover;flex-shrink:0;" />
                      <div style="min-width:0;flex:1;">
                        <div style="font-size:12.5px;font-weight:500;">${escapeHtml(it.name)}</div>
                        <div style="font-size:11px;color:var(--ink-secondary);">${escapeHtml(it.metal)} · ${fmtCarat(it.carat)} × ${it.qty}${formatItemSpecs(it) ? `<br/>${escapeHtml(formatItemSpecs(it))}` : ''}</div>
                      </div>
                      <strong class="tabular" style="font-size:12px;color:var(--accent-gold);white-space:nowrap;">${fmtCarat(it.carat * it.qty)}</strong>
                    </div>`
                    )
                    .join('')}
                </div>

                <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--border-hairline);font-size:12px;">
                  <span style="color:var(--ink-secondary);">${escapeHtml(o.customerName)} · ${escapeHtml(o.city || 'Mumbai')}</span>
                  <strong class="tabular" style="font-size:14px;color:var(--ink-primary);">Total: ${fmtCarat(o.totalCarats)}</strong>
                </div>
                ${
                  o.notes
                    ? `<div style="margin-top:8px;font-size:11.5px;color:var(--ink-muted);">Note: ${escapeHtml(o.notes)}</div>`
                    : ''
                }
              </div>`
              )
              .join('')}`
          : `<div class="empty-state">
              <h4>${isLookup ? 'No Matching Order Found' : 'No Orders Yet'}</h4>
              <p>${
                isLookup
                  ? 'Check the exact Order Reference ID, email, or 10-digit phone number and try again.'
                  : 'Once you add a diamond piece to your bag and submit your carat acquisition, it will appear right here with live status updates.'
              }</p>
            </div>`
      }
    `;

    if (footer) {
      footer.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <span style="font-size:11.5px;color:var(--ink-secondary);">Direct Owner: <strong class="tabular">+91 98207 60499</strong></span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <a href="https://wa.me/919820760499" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">WhatsApp Call</a>
            <a href="tel:+919820760499" class="btn btn-outline btn-sm">Phone Call</a>
          </div>
        </div>
      `;
    }

    document.getElementById('order-lookup-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const rawQ = document.getElementById('order-lookup-input').value.trim();
      if (!rawQ) {
        renderOrdersDrawer('');
        return;
      }
      if (CLOUD_API_URL) {
        try {
          const resp = await fetch(CLOUD_API_URL, {
            method: 'POST',
            cache: 'no-store',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ action: 'lookup_order', payload: { query: rawQ } }),
          });
          if (resp.ok) {
            const data = await resp.json();
            if (data && data.ok && Array.isArray(data.orders)) {
              renderOrdersDrawer(rawQ, data.orders);
              return;
            }
          }
        } catch {
          // Fall back to local search if offline
        }
      }
      renderOrdersDrawer(rawQ);
    });
  }

  /* ---------- Checkout Modal (Carat-Based Order Placement) ---------- */
  function openCheckoutModal() {
    if (!state.cart.length) {
      showToast('Add a creation to your bag first.');
      return;
    }

    const totalCarats = state.cart.reduce((s, item) => s + item.carat * item.qty, 0);
    const body = document.getElementById('checkout-modal-body');

    body.innerHTML = `
      <div style="background:var(--bg-canvas);border:1px solid var(--border-hairline);padding:16px 18px;margin-bottom:20px;">
        <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px;">
          <span class="field-label">Order Summary (Carat Allocation)</span>
          <strong class="tabular" style="font-family:var(--font-serif);font-size:24px;color:var(--accent-gold);">${fmtCarat(totalCarats)}</strong>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;font-size:13px;">
          ${state.cart
            .map(
              (item) => {
                const specs = formatItemSpecs(item);
                return `
            <div style="display:flex;justify-content:space-between;gap:12px;border-top:1px solid var(--border-hairline);padding-top:8px;">
              <span>${escapeHtml(item.name)} <span style="color:var(--ink-muted);">(${escapeHtml(item.metal)} × ${item.qty}${specs ? ` · ${escapeHtml(specs)}` : ''})</span></span>
              <span class="tabular" style="font-weight:600;white-space:nowrap;">${fmtCarat(item.carat * item.qty)}</span>
            </div>`;
              }
            )
            .join('')}
        </div>
      </div>

      <form id="place-order-form">
        <div class="form-grid">
          <div class="form-field">
            <label class="field-label" for="co-name">Client Full Name *</label>
            <input type="text" id="co-name" class="input" required placeholder="e.g. Rhea Verma" value="${escapeHtml(state.currentUser ? state.currentUser.name || '' : '')}" />
          </div>
          <div class="form-field">
            <label class="field-label" for="co-phone">Mobile / WhatsApp *</label>
            <input type="tel" id="co-phone" class="input" required placeholder="e.g. 98207 60499" value="${escapeHtml(state.currentUser ? state.currentUser.phone || '' : '')}" />
          </div>
          <div class="form-field">
            <label class="field-label" for="co-email">Email Address *</label>
            <input type="email" id="co-email" class="input" required placeholder="client@example.com" value="${escapeHtml(state.currentUser ? state.currentUser.email || '' : '')}" />
          </div>
          <div class="form-field">
            <label class="field-label" for="co-city">City / Handover Location *</label>
            <input type="text" id="co-city" class="input" required placeholder="e.g. Mumbai" value="${escapeHtml(state.currentUser ? state.currentUser.city || '' : '')}" />
          </div>
          <div class="form-field full">
            <label class="field-label" for="co-notes">Bespoke Notes (Ring Size, Engraving, Certification)</label>
            <textarea id="co-notes" class="textarea" rows="3" placeholder="Any preferences for clarity dossier, ring size, or private handover timing..."></textarea>
          </div>
          <div class="form-field full" style="display:flex;justify-content:flex-end;gap:10px;flex-direction:row;margin-top:6px;">
            <button type="button" class="btn btn-outline" data-close-overlay>Cancel</button>
            <button type="submit" class="btn btn-primary" id="confirm-order-submit">Submit Carat Order</button>
          </div>
        </div>
      </form>
    `;

    document.getElementById('place-order-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('confirm-order-submit');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting Order...';
      }
      const customerName = document.getElementById('co-name').value.trim();
      const customerPhone = document.getElementById('co-phone').value.trim();
      const customerEmail = document.getElementById('co-email').value.trim();
      const city = document.getElementById('co-city').value.trim();
      const notes = document.getElementById('co-notes').value.trim();

      const orderId = `TDW-2026-${1042 + state.orders.length}-${Date.now().toString().slice(-3)}`;
      const newOrder = {
        id: orderId,
        date: new Date().toISOString(),
        customerName,
        customerEmail,
        customerPhone,
        city,
        notes,
        status: 'Pending Review',
        items: state.cart.map((c) => ({ ...c })),
        totalCarats: Number(totalCarats.toFixed(2)),
      };

      const customerPayload = {
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
        city,
        note: `Placed carat order ${orderId} (${fmtCarat(newOrder.totalCarats)})`,
      };

      state.orders.unshift(newOrder);
      state.myOrderIds = state.myOrderIds || [];
      state.myOrderIds.unshift(orderId);
      const client = upsertCustomerRecord(customerPayload);
      if (getCustomerStats(client).totalCarats >= 12) {
        client.tier = 'High Jewellery VIP';
      } else if (getCustomerStats(client).totalCarats >= 4 && client.tier === 'Standard') {
        client.tier = 'Private Client';
      }

      state.cart = [];
      saveState();
      updateHeaderCounters();
      renderCartDrawer();

      await mutateCloud('place_order', { order: newOrder, customer: customerPayload });

      body.innerHTML = `
        <div style="text-align:center;padding:18px 10px 10px;">
          <div style="width:54px;height:54px;border-radius:50%;background:var(--status-success-bg);color:var(--status-success-fg);display:inline-flex;align-items:center;justify-content:center;font-size:24px;margin-bottom:14px;">✓</div>
          <div class="eyebrow" style="margin-bottom:8px;">Acquisition Confirmed</div>
          <h4 style="font-family:var(--font-serif);font-size:30px;font-weight:500;margin:0 0 8px;">Reference ${orderId}</h4>
          <p style="color:var(--ink-secondary);max-width:440px;margin:0 auto 20px;">
            Thank you, <strong>${escapeHtml(customerName)}</strong>. Your carat allocation of
            <strong class="tabular">${fmtCarat(newOrder.totalCarats)}</strong> has been recorded with The Diamond World.
            The Diamond World will contact you directly from <strong>${OWNER_PHONE}</strong>.
          </p>
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="view-my-orders-after-order">View My Orders</button>
            <button type="button" class="btn btn-outline" data-close-overlay>Continue Browsing</button>
          </div>
        </div>
      `;

      document.getElementById('view-my-orders-after-order').addEventListener('click', () => {
        renderOrdersDrawer();
        openOverlay('orders-drawer');
      });
      showToast(`Carat Order ${orderId} (${fmtCarat(newOrder.totalCarats)}) submitted.`);
    });

    if (state.currentUser) {
      const nEl = document.getElementById('co-name');
      const pEl = document.getElementById('co-phone');
      const eEl = document.getElementById('co-email');
      const cEl = document.getElementById('co-city');
      if (nEl) nEl.value = state.currentUser.name || '';
      if (pEl) pEl.value = state.currentUser.phone || '';
      if (eEl) eEl.value = state.currentUser.email || '';
      if (cEl) cEl.value = state.currentUser.city || '';
    }

    openOverlay('checkout-modal');
  }

  /* ==========================================================================
     SIGN IN, REGISTRATION & CLIENT ACCOUNT PORTAL (SEPARATED FROM ADMIN)
     ========================================================================== */
  const AUTH_HEADINGS = {
    'client-signin': 'Welcome Back',
    'client-register': 'Create Private Account',
  };

  function setAuthError(msg) {
    const el = document.getElementById('auth-error-banner');
    if (!el) return;
    if (!msg) {
      el.classList.add('hidden');
      el.textContent = '';
    } else {
      el.textContent = msg;
      el.classList.remove('hidden');
    }
  }

  function setAuthNotice(msg) {
    const el = document.getElementById('auth-notice-banner');
    if (!el) return;
    if (!msg) {
      el.classList.add('hidden');
      el.textContent = '';
    } else {
      el.textContent = msg;
      el.classList.remove('hidden');
    }
  }

  function setOwnerAuthError(msg) {
    const el = document.getElementById('owner-auth-error-banner');
    if (!el) return;
    if (!msg) {
      el.classList.add('hidden');
      el.textContent = '';
    } else {
      el.textContent = msg;
      el.classList.remove('hidden');
    }
  }

  function setAdminSecError(msg) {
    const el = document.getElementById('admin-sec-error');
    if (!el) return;
    if (!msg) {
      el.classList.add('hidden');
      el.textContent = '';
    } else {
      el.textContent = msg;
      el.classList.remove('hidden');
    }
  }

  // Offline file:// preview fallback ONLY (live site always authenticates server-side via /api/store)
  let offlineAdminPassHash = 'dc5f9505736eae3a5b099670eab3160315e2971359b3da2665de0ce4b5ac41ad';
  async function hashOfflinePasscode(raw) {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const buf = new TextEncoder().encode(`tdw-offline:${String(raw || '')}`);
      const digest = await crypto.subtle.digest('SHA-256', buf);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    return '';
  }

  function openAdminEntry() {
    if (state.currentUser) {
      if (window.location.hash === '#admin') {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      return;
    }
    if (CLOUD_API_URL && getAdminToken()) {
      enterAdminPortal('overview');
      return;
    }
    openAdminAuthPortal();
  }

  function switchAuthTab(tabName) {
    const allowed = ['client-signin', 'client-register', 'client-forgot'];
    const safeTab = allowed.includes(tabName) ? tabName : 'client-signin';
    ui.authTab = safeTab;
    setAuthError('');
    const headings = {
      'client-signin': 'Welcome Back',
      'client-register': 'Create Private Account',
      'client-forgot': 'Reset Your Password',
    };
    document.getElementById('auth-heading').textContent = headings[safeTab] || 'Welcome';
    document.querySelectorAll('.auth-tab[data-auth-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.authTab === (safeTab === 'client-forgot' ? 'client-signin' : safeTab));
    });
    document.getElementById('client-signin-form').classList.toggle('hidden', safeTab !== 'client-signin');
    document.getElementById('client-register-form').classList.toggle('hidden', safeTab !== 'client-register');
    const forgotForm = document.getElementById('client-forgot-form');
    if (forgotForm) forgotForm.classList.toggle('hidden', safeTab !== 'client-forgot');
  }

  function openAuthPortal(initialTab = 'client-signin', noticeText = '') {
    closeAllOverlays();
    ui.portal = 'auth';
    document.getElementById('customer-portal').classList.add('hidden');
    document.getElementById('admin-portal').classList.add('hidden');
    document.getElementById('admin-auth-portal').classList.add('hidden');
    document.getElementById('auth-portal').classList.remove('hidden');
    setAuthNotice(noticeText);
    switchAuthTab(initialTab);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openAdminAuthPortal() {
    if (state.currentUser) {
      if (window.location.hash === '#admin') {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      return;
    }
    closeAllOverlays();
    ui.portal = 'admin-auth';
    setOwnerAuthError('');
    const form = document.getElementById('owner-signin-form');
    if (form) form.reset();
    document.getElementById('customer-portal').classList.add('hidden');
    document.getElementById('auth-portal').classList.add('hidden');
    document.getElementById('admin-portal').classList.add('hidden');
    document.getElementById('admin-auth-portal').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function closeAuthPortalToBoutique() {
    ui.portal = 'customer';
    document.getElementById('auth-portal').classList.add('hidden');
    document.getElementById('admin-auth-portal').classList.add('hidden');
    document.getElementById('admin-portal').classList.add('hidden');
    document.getElementById('customer-portal').classList.remove('hidden');
    setAuthNotice('');
    if (window.location.hash === '#admin') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    updateAuthUI();
    renderCatalog();
    updateHeaderCounters();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function completeClientLogin(welcomeMsg) {
    clearAdminToken();
    saveState();
    closeAllOverlays();
    closeAuthPortalToBoutique();
    syncFromCloud({ silent: true });
    if (welcomeMsg) showToast(welcomeMsg);
    if (typeof ui.pendingAction === 'function') {
      const fn = ui.pendingAction;
      ui.pendingAction = null;
      fn();
    }
  }

  function updateAuthUI() {
    const isSignedIn = Boolean(state.currentUser);
    const label = document.getElementById('signin-btn-label');
    const btn = document.getElementById('open-signin-btn');
    const likesBtn = document.getElementById('open-likes-btn');
    const ordersBtn = document.getElementById('open-orders-btn');
    const cartBtn = document.getElementById('open-cart-btn');
    const likedTab = document.getElementById('liked-filter-tab');
    const headerAdminBtn = document.getElementById('enter-admin-btn');
    const footerAdminBtn = document.getElementById('footer-admin-btn');
    const footerSignInBtn = document.getElementById('footer-signin-btn');

    // Saved Likes is always available (guests & signed-in); Cart & Orders unlock after client sign-in
    if (likesBtn) likesBtn.classList.remove('hidden');
    if (ordersBtn) ordersBtn.classList.toggle('hidden', !isSignedIn);
    if (cartBtn) cartBtn.classList.toggle('hidden', !isSignedIn);
    if (likedTab) likedTab.classList.remove('hidden');

    // Completely hide Admin Portal entry points whenever a customer is signed in
    if (headerAdminBtn) headerAdminBtn.classList.toggle('hidden', isSignedIn);
    if (footerAdminBtn) {
      footerAdminBtn.classList.toggle('hidden', isSignedIn);
      if (footerAdminBtn.parentElement && footerAdminBtn.parentElement.tagName === 'LI') {
        footerAdminBtn.parentElement.classList.toggle('hidden', isSignedIn);
      }
    }
    if (footerSignInBtn) {
      footerSignInBtn.textContent = isSignedIn ? 'My Client Account →' : 'Client Sign In / Register →';
    }

    if (!label || !btn) return;
    if (isSignedIn) {
      const firstName = (state.currentUser.name || 'Account').split(' ')[0];
      label.textContent = firstName.length > 10 ? 'Account' : firstName;
      btn.setAttribute('aria-label', `Signed in as ${state.currentUser.name}`);
      const cName = document.getElementById('contact-name');
      const cPhone = document.getElementById('contact-phone');
      const cEmail = document.getElementById('contact-email');
      if (cName && !cName.value) cName.value = state.currentUser.name || '';
      if (cPhone && !cPhone.value) cPhone.value = state.currentUser.phone || '';
      if (cEmail && !cEmail.value) cEmail.value = state.currentUser.email || '';
    } else {
      label.textContent = 'Sign In';
      btn.setAttribute('aria-label', 'Sign in to The Diamond World');
    }
  }

  function renderAccountDrawer() {
    if (!state.currentUser) return;
    const u = state.currentUser;
    const cust =
      state.customers.find(
        (c) =>
          (u.email && c.email.toLowerCase() === u.email.toLowerCase()) ||
          (u.phone && c.phone.replace(/\s+/g, '') === u.phone.replace(/\s+/g, ''))
      ) || { name: u.name, email: u.email, phone: u.phone, city: u.city, tier: 'Private Client' };

    const stats = getCustomerStats(cust);
    const myOrders = getMyOrders();
    const totalMyCarats = myOrders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + (Number(o.totalCarats) || 0), 0);
    const likedProducts = (state.likedIds || [])
      .map((id) => state.products.find((p) => p.id === id))
      .filter(Boolean);

    document.getElementById('account-drawer-name').textContent = u.name;

    const body = document.getElementById('account-drawer-body');
    body.innerHTML = `
      <div style="background:var(--bg-canvas);border:1px solid var(--border-hairline);padding:16px 18px;margin-bottom:20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
          <span class="status-badge status-pending">${escapeHtml(cust.tier || 'Private Client')}</span>
          <span class="tabular" style="font-size:12px;color:var(--ink-muted);">${escapeHtml(u.city || 'Mumbai')}</span>
        </div>
        <div style="font-size:13px;color:var(--ink-primary);font-weight:500;">${escapeHtml(u.email)}</div>
        ${u.phone ? `<div class="tabular" style="font-size:12.5px;color:var(--ink-secondary);margin-top:2px;">${escapeHtml(u.phone)}</div>` : ''}
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px;padding-top:14px;border-top:1px solid var(--border-hairline);">
          <div>
            <div class="spec-box-label">Carats</div>
            <div class="tabular" style="font-family:var(--font-serif);font-size:21px;font-weight:600;color:var(--accent-gold);">${fmtCarat(totalMyCarats)}</div>
          </div>
          <div>
            <div class="spec-box-label">Orders</div>
            <div class="tabular" style="font-family:var(--font-serif);font-size:21px;font-weight:600;">${myOrders.length}</div>
          </div>
          <div>
            <div class="spec-box-label">Likes</div>
            <div class="tabular" style="font-family:var(--font-serif);font-size:21px;font-weight:600;color:#9e2f3d;">${likedProducts.length}</div>
          </div>
        </div>
      </div>

      <h4 style="font-family:var(--font-serif);font-size:20px;margin:0 0 10px;">My Carat Orders (${myOrders.length})</h4>
      ${
        myOrders.length
          ? myOrders
              .map(
                (o) => `
              <div style="border:1px solid var(--border-hairline);padding:12px 14px;margin-bottom:10px;background:var(--bg-surface);">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
                  <strong class="tabular" style="font-size:12.5px;">${escapeHtml(o.id)}</strong>
                  <span class="status-badge ${statusBadgeClass(o.status)}" style="font-size:10px;">${escapeHtml(o.status)}</span>
                </div>
                <div style="font-size:12.5px;color:var(--ink-secondary);margin-bottom:6px;">${o.items.map((i) => `${escapeHtml(i.name)} (${fmtCarat(i.carat)})`).join(', ')}</div>
                <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--ink-muted);">
                  <span>${fmtDate(o.date)}</span>
                  <strong class="tabular" style="color:var(--accent-gold);">Total: ${fmtCarat(o.totalCarats)}</strong>
                </div>
              </div>`
              )
              .join('')
          : `<p style="font-size:13px;color:var(--ink-muted);margin:0 0 18px;">No carat orders placed yet. Explore the collection to reserve your first piece.</p>`
      }

      <h4 style="font-family:var(--font-serif);font-size:20px;margin:18px 0 10px;">My Liked Jewellery (${likedProducts.length})</h4>
      ${
        likedProducts.length
          ? likedProducts
              .map(
                (p) => `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;border:1px solid var(--border-hairline);padding:10px 12px;margin-bottom:8px;background:var(--bg-surface);">
                <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                  <img src="${resolveMedia(p.image)}" alt="${escapeHtml(p.name)}" style="width:40px;height:46px;object-fit:cover;flex-shrink:0;" />
                  <div style="min-width:0;">
                    <div style="font-size:12.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(p.name)}</div>
                    <div style="font-size:11px;color:var(--ink-muted);">${fmtCarat(p.defaultCarat)} · ${escapeHtml(p.metal)}</div>
                  </div>
                </div>
                <div style="display:flex;gap:6px;flex-shrink:0;">
                  <button type="button" class="btn btn-primary btn-sm" style="height:28px;padding:0 10px;" data-acc-like-bag="${p.id}">Add</button>
                  <button type="button" class="btn btn-ghost btn-sm" style="height:28px;padding:0 6px;" data-acc-like-rm="${p.id}" aria-label="Remove like">✕</button>
                </div>
              </div>`
              )
              .join('')
          : `<p style="font-size:13px;color:var(--ink-muted);margin:0 0 18px;">Tap the heart icon (♡) on any creation to save it here.</p>`
      }

      <h4 style="font-family:var(--font-serif);font-size:20px;margin:18px 0 10px;">Atelier Messages (${stats.clientEmails.length})</h4>
      ${
        stats.clientEmails.length
          ? stats.clientEmails
              .map(
                (m) => `
              <div style="border:1px solid var(--border-hairline);padding:12px 14px;margin-bottom:10px;background:var(--bg-canvas);">
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
                  <strong>${escapeHtml(m.subject)}</strong>
                  <span style="color:var(--ink-muted);">${fmtDate(m.date)}</span>
                </div>
                <div style="font-size:12.5px;color:var(--ink-secondary);">${escapeHtml(m.message)}</div>
                ${
                  m.replies && m.replies.length
                    ? `<div style="margin-top:8px;padding:8px 10px;border-left:2px solid var(--accent-gold);background:var(--accent-gold-tint);font-size:12px;">
                        <strong>Owner Reply:</strong> ${escapeHtml(m.replies[m.replies.length - 1].text)}
                      </div>`
                    : ''
                }
              </div>`
              )
              .join('')
          : `<p style="font-size:13px;color:var(--ink-muted);margin:0;">No inquiries sent yet.</p>`
      }
    `;

    body.querySelectorAll('[data-acc-like-bag]').forEach((b) =>
      b.addEventListener('click', () => addToCart(b.dataset.accLikeBag))
    );
    body.querySelectorAll('[data-acc-like-rm]').forEach((b) =>
      b.addEventListener('click', () => toggleLike(b.dataset.accLikeRm))
    );

    const footer = document.getElementById('account-drawer-footer');
    footer.innerHTML = `
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
        <button type="button" class="btn btn-outline btn-sm" id="account-open-orders-btn">All My Orders (${myOrders.length})</button>
        <button type="button" class="btn btn-danger-outline btn-sm" id="client-signout-btn">Sign Out</button>
      </div>
    `;

    document.getElementById('account-open-orders-btn').addEventListener('click', () => {
      renderOrdersDrawer();
      openOverlay('orders-drawer');
    });

    document.getElementById('client-signout-btn').addEventListener('click', () => {
      state.currentUser = null;
      state.cart = [];
      state.myOrderIds = [];
      saveState();
      closeAllOverlays();
      updateAuthUI();
      updateHeaderCounters();
      renderCatalog();
      showToast('Signed out of your client account.');
    });
  }

  /* ==========================================================================
     ADMIN PORTAL ENGINE
     ========================================================================== */
  const ADMIN_META = {
    overview: {
      title: 'Overview & Records',
      sub: 'Live carat allocation, client tracking, inbox alerts & boutique demand',
    },
    orders: {
      title: 'Orders Ledger',
      sub: 'Track every carat-based order, update crafting status & export records',
    },
    emails: {
      title: 'Emails & Inquiries',
      sub: 'Customer messages addressed directly to thediamondworld2022@gmail.com',
    },
    customers: {
      title: 'Customer Records (CRM)',
      sub: 'Cumulative carats purchased, client tiers, history & owner notes',
    },
    catalogue: {
      title: 'Jewellery Catalogue Manager',
      sub: 'Add new diamond pieces, manage carat options, availability & photographs',
    },
  };

  function enterAdminPortal(initialTab) {
    if (CLOUD_API_URL && !getAdminToken()) {
      openAdminAuthPortal();
      return;
    }
    touchAdminActivity();
    ui.portal = 'admin';
    if (initialTab) ui.adminTab = initialTab;
    document.getElementById('customer-portal').classList.add('hidden');
    document.getElementById('auth-portal').classList.add('hidden');
    document.getElementById('admin-auth-portal').classList.add('hidden');
    document.getElementById('admin-portal').classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'instant' });
    renderAdminPortal();
    syncFromCloud({ silent: true });
  }

  function exitAdminPortal() {
    clearAdminToken();
    ui.portal = 'customer';
    if (CLOUD_API_URL) {
      state.emails = [];
      state.customers = [];
      state.securityLog = [];
      state.orders = getMyOrders();
    }
    saveState();
    closeAllOverlays();
    document.getElementById('admin-portal').classList.add('hidden');
    document.getElementById('auth-portal').classList.add('hidden');
    document.getElementById('admin-auth-portal').classList.add('hidden');
    document.getElementById('customer-portal').classList.remove('hidden');
    if (window.location.hash === '#admin') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    updateAuthUI();
    renderCatalog();
    updateHeaderCounters();
    syncFromCloud({ silent: true });
    showToast('Owner Admin Console locked & signed out.');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderAdminSecurityLog() {
    const wrap = document.getElementById('admin-security-log');
    if (!wrap) return;
    const logs = Array.isArray(state.securityLog) ? state.securityLog : [];
    if (!logs.length) {
      wrap.innerHTML = `<div style="padding:16px;font-size:12.5px;color:var(--ink-muted);text-align:center;">No security activity recorded yet.</div>`;
      return;
    }
    wrap.innerHTML = logs
      .map(
        (entry) => `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;padding:10px 14px;border-bottom:1px solid var(--border-hairline);font-size:12.5px;">
        <div>
          <strong style="color:${/Failed|Lockout/i.test(entry.event) ? '#e06c75' : 'var(--accent-gold)'};">${escapeHtml(entry.event || 'Event')}</strong>
          ${entry.detail ? `<div style="font-size:11.5px;color:var(--ink-secondary);margin-top:2px;">${escapeHtml(entry.detail)}</div>` : ''}
        </div>
        <span class="tabular" style="font-size:11px;color:var(--ink-muted);white-space:nowrap;">${fmtDateTime(entry.date)}</span>
      </div>`
      )
      .join('');
  }

  function openAdminSecurityModal() {
    setAdminSecError('');
    const form = document.getElementById('admin-change-passcode-form');
    if (form) form.reset();
    renderAdminSecurityLog();
    openOverlay('admin-security-modal');
  }

  function renderAdminPortal() {
    // Update sidebar counts
    const unreadEmails = state.emails.filter((m) => !m.read).length;
    document.getElementById('nav-orders-count').textContent = state.orders.length;
    const unreadPill = document.getElementById('nav-emails-unread');
    unreadPill.textContent = unreadEmails;
    unreadPill.classList.toggle('alert', unreadEmails > 0);
    document.getElementById('nav-customers-count').textContent = state.customers.length;
    document.getElementById('nav-catalogue-count').textContent = state.products.length;

    // Active tab toggle
    document.querySelectorAll('.admin-nav-btn[data-admin-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.adminTab === ui.adminTab);
    });
    ['overview', 'orders', 'emails', 'customers', 'catalogue'].forEach((tab) => {
      document.getElementById(`admin-tab-${tab}`).classList.toggle('hidden', tab !== ui.adminTab);
    });

    const meta = ADMIN_META[ui.adminTab] || ADMIN_META.overview;
    document.getElementById('admin-section-title').textContent = meta.title;
    document.getElementById('admin-section-sub').textContent = meta.sub;

    if (ui.adminTab === 'overview') renderAdminOverview();
    if (ui.adminTab === 'orders') renderAdminOrders();
    if (ui.adminTab === 'emails') renderAdminEmails();
    if (ui.adminTab === 'customers') renderAdminCustomers();
    if (ui.adminTab === 'catalogue') renderAdminCatalogue();
  }

  /* ---------- Admin Tab 1: Overview ---------- */
  function renderAdminOverview() {
    const activeOrders = state.orders.filter((o) => o.status !== 'Cancelled');
    const totalCaratsOrdered = activeOrders.reduce((s, o) => s + (Number(o.totalCarats) || 0), 0);
    const pendingOrders = state.orders.filter((o) => o.status === 'Pending Review').length;
    const unreadEmails = state.emails.filter((m) => !m.read).length;
    const totalLikes = state.products.reduce((s, p) => s + (p.likes || 0), 0);

    document.getElementById('admin-kpis').innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Total Carats Ordered</div>
        <div class="kpi-value tabular">${fmtCarat(totalCaratsOrdered)}</div>
        <div class="kpi-foot">Across ${activeOrders.length} active &amp; completed orders</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Orders Pipeline</div>
        <div class="kpi-value tabular">${state.orders.length}</div>
        <div class="kpi-foot">${pendingOrders} pending atelier review</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Tracked Customers</div>
        <div class="kpi-value tabular">${state.customers.length}</div>
        <div class="kpi-foot">${state.customers.filter((c) => c.tier === 'High Jewellery VIP').length} High Jewellery VIP clients</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Emails &amp; Client Interest</div>
        <div class="kpi-value tabular">${state.emails.length}</div>
        <div class="kpi-foot">${unreadEmails} unread · ${totalLikes} total boutique likes</div>
      </div>
    `;

    // Carat demand by category (core categories including Bracelets + any other category with products or orders)
    const coreCats = ['Rings', 'Necklaces', 'Bracelets', 'Earrings', 'High Jewellery'];
    const dynamicCats = new Set(coreCats);
    state.products.forEach((p) => {
      if (p.category) dynamicCats.add(p.category);
    });
    activeOrders.forEach((o) => {
      (o.items || []).forEach((it) => {
        if (it.category) dynamicCats.add(it.category);
      });
    });
    const categories = ALL_CATEGORIES.filter((c) => dynamicCats.has(c));
    dynamicCats.forEach((c) => {
      if (!categories.includes(c)) categories.push(c);
    });
    const catTotals = categories.map((cat) => {
      let ct = 0;
      activeOrders.forEach((o) => {
        o.items.forEach((it) => {
          if (it.category === cat) ct += it.carat * it.qty;
        });
      });
      return { cat, ct };
    });
    const maxCt = Math.max(1, ...catTotals.map((x) => x.ct));

    document.getElementById('admin-carat-bars').innerHTML = catTotals
      .map(
        (row) => `
        <div class="bar-row">
          <div class="bar-meta">
            <span>${row.cat}</span>
            <strong class="tabular">${fmtCarat(row.ct)}</strong>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${row.ct > 0 ? Math.max(4, (row.ct / maxCt) * 100) : 0}%;"></div>
          </div>
        </div>`
      )
      .join('');

    // Most liked creations + Recent Client Likes
    const topLiked = [...state.products].sort((a, b) => (b.likes || 0) - (a.likes || 0)).slice(0, 5);
    const recentLikes = (state.likeEvents || []).slice(0, 4);
    const topLikedHtml = topLiked.length
      ? topLiked
          .map(
            (p) => `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid var(--border-hairline);">
            <div style="display:flex;align-items:center;gap:10px;min-width:0;">
              <img src="${resolveMedia(p.image)}" alt="" style="width:36px;height:40px;object-fit:cover;border:1px solid var(--border-hairline);flex-shrink:0;" />
              <div style="min-width:0;">
                <div style="font-size:13px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(p.name)}</div>
                <div style="font-size:11px;color:var(--ink-muted);">${escapeHtml(p.category)} · ${fmtCarat(p.defaultCarat)}</div>
              </div>
            </div>
            <span class="tabular" style="font-size:12.5px;font-weight:600;color:#9e2f3d;white-space:nowrap;">♥ ${p.likes || 0}</span>
          </div>`
          )
          .join('')
      : `<div style="font-size:13px;color:var(--ink-muted);padding:10px 0;">No jewellery pieces currently in the catalogue. Add new pieces from the Jewellery Catalogue tab.</div>`;
    document.getElementById('admin-top-liked').innerHTML =
      topLikedHtml +
      (recentLikes.length
        ? `<div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border-hairline);">
            <div class="field-label" style="margin-bottom:8px;">Recent Client Likes</div>
            ${recentLikes
              .map(
                (ev) => `
              <div style="font-size:12px;color:var(--ink-secondary);padding:4px 0;display:flex;justify-content:space-between;gap:8px;">
                <span><strong>${escapeHtml(ev.customerName)}</strong> liked ${escapeHtml(ev.name)}</span>
                <span style="color:var(--ink-muted);white-space:nowrap;">${fmtDate(ev.date)}</span>
              </div>`
              )
              .join('')}
          </div>`
        : '');

    // Recent orders
    const recent = state.orders.slice(0, 5);
    document.getElementById('admin-recent-orders').innerHTML = buildOrdersTableHtml(recent, true);
    bindOrderTableActions(document.getElementById('admin-recent-orders'));
  }

  /* ---------- Admin Tab 2: Orders Ledger ---------- */
  function buildOrdersTableHtml(ordersList, compact = false) {
    if (!ordersList.length) {
      return `<div class="empty-state"><h4>No Orders Found</h4><p>Orders submitted by customers will appear here immediately.</p></div>`;
    }
    return `
      <table class="data-table">
        <thead>
          <tr>
            <th>Order Ref</th>
            <th>Date</th>
            <th>Customer</th>
            <th>Creations &amp; Specs</th>
            <th>Total Carats</th>
            <th>Status</th>
            ${compact ? '' : '<th>Actions</th>'}
          </tr>
        </thead>
        <tbody>
          ${ordersList
            .map(
              (o) => `
            <tr>
              <td class="tabular" style="font-weight:600;">${escapeHtml(o.id)}</td>
              <td class="tabular" style="color:var(--ink-secondary);white-space:nowrap;">${fmtDate(o.date)}</td>
              <td>
                <div style="font-weight:500;">${escapeHtml(o.customerName)}</div>
                <div style="font-size:11.5px;color:var(--ink-muted);">${escapeHtml(o.customerPhone)} · ${escapeHtml(o.customerEmail)}</div>
              </td>
              <td>
                ${o.items
                  .map(
                    (it) =>
                      `<div style="font-size:12.5px;">${escapeHtml(it.name)} <span class="tabular" style="color:var(--accent-gold);font-weight:600;">(${fmtCarat(it.carat)} × ${it.qty})</span><div style="font-size:11px;color:var(--ink-muted);">${[it.metal, formatItemSpecs(it)].filter(Boolean).map(escapeHtml).join(' · ')}</div></div>`
                  )
                  .join('')}
              </td>
              <td class="tabular" style="font-weight:600;font-size:14px;white-space:nowrap;">${fmtCarat(o.totalCarats)}</td>
              <td>
                ${
                  compact
                    ? `<span class="status-badge ${statusBadgeClass(o.status)}">${escapeHtml(o.status)}</span>`
                    : `<select class="status-select" data-order-status="${escapeHtml(o.id)}">
                        ${['Pending Review', 'Carat Allocated', 'In Crafting', 'Ready for Handover', 'Completed', 'Cancelled']
                          .map((st) => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`)
                          .join('')}
                      </select>`
                }
              </td>
              ${
                compact
                  ? ''
                  : `<td style="white-space:nowrap;">
                      <button type="button" class="btn btn-outline btn-sm" data-view-order="${escapeHtml(o.id)}">Details</button>
                      <button type="button" class="btn btn-danger-outline btn-sm" data-delete-order="${escapeHtml(o.id)}">Delete</button>
                    </td>`
              }
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
    `;
  }

  function bindOrderTableActions(container) {
    container.querySelectorAll('[data-order-status]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const order = state.orders.find((o) => o.id === sel.dataset.orderStatus);
        if (order) {
          order.status = sel.value;
          saveState();
          renderAdminPortal();
          mutateCloud('update_order_status', { id: order.id, status: order.status });
          showToast(`Order ${order.id} updated to "${order.status}".`);
        }
      });
    });

    container.querySelectorAll('[data-view-order]').forEach((btn) => {
      btn.addEventListener('click', () => openOrderDetailModal(btn.dataset.viewOrder));
    });

    container.querySelectorAll('[data-delete-order]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.deleteOrder;
        state.orders = state.orders.filter((o) => o.id !== id);
        saveState();
        renderAdminPortal();
        mutateCloud('delete_order', { id });
        showToast(`Deleted order record ${id}.`);
      });
    });
  }

  function renderAdminOrders() {
    let filtered = [...state.orders];
    if (ui.ordersStatus !== 'All') {
      filtered = filtered.filter((o) => o.status === ui.ordersStatus);
    }
    if (ui.ordersSearch.trim()) {
      const q = ui.ordersSearch.trim().toLowerCase();
      filtered = filtered.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.customerEmail.toLowerCase().includes(q) ||
          o.customerPhone.toLowerCase().includes(q) ||
          o.items.some((it) => it.name.toLowerCase().includes(q))
      );
    }
    const sumCt = filtered
      .filter((o) => o.status !== 'Cancelled')
      .reduce((s, o) => s + (Number(o.totalCarats) || 0), 0);
    document.getElementById('orders-carat-summary').textContent = `Showing ${filtered.length} orders · ${fmtCarat(sumCt)} Total`;

    const wrap = document.getElementById('admin-orders-table');
    wrap.innerHTML = buildOrdersTableHtml(filtered, false);
    bindOrderTableActions(wrap);
  }

  function openOrderDetailModal(orderId) {
    const o = state.orders.find((x) => x.id === orderId);
    if (!o) return;
    document.getElementById('order-detail-title').textContent = `Order ${o.id}`;
    document.getElementById('order-detail-body').innerHTML = `
      <div class="spec-grid" style="margin-top:0;">
        <div class="spec-box">
          <div class="spec-box-label">Client</div>
          <div class="spec-box-val">${escapeHtml(o.customerName)}</div>
          <div style="font-size:12px;color:var(--ink-secondary);">${escapeHtml(o.city || '—')}</div>
        </div>
        <div class="spec-box">
          <div class="spec-box-label">Direct Contact</div>
          <div class="spec-box-val tabular">${escapeHtml(o.customerPhone)}</div>
          <div style="font-size:12px;color:var(--ink-secondary);">${escapeHtml(o.customerEmail)}</div>
        </div>
        <div class="spec-box">
          <div class="spec-box-label">Submitted On</div>
          <div class="spec-box-val tabular">${fmtDateTime(o.date)}</div>
        </div>
        <div class="spec-box">
          <div class="spec-box-label">Total Carat Weight</div>
          <div class="spec-box-val tabular" style="font-family:var(--font-serif);font-size:22px;color:var(--accent-gold);">${fmtCarat(o.totalCarats)}</div>
        </div>
      </div>

      <h4 style="font-family:var(--font-serif);font-size:20px;margin:18px 0 10px;">Ordered Creations</h4>
      <div style="border:1px solid var(--border-hairline);">
        ${o.items
          .map(
            (it) => `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;padding:12px 14px;border-bottom:1px solid var(--border-hairline);">
            <div style="display:flex;align-items:center;gap:12px;">
              <img src="${resolveMedia(it.image)}" alt="" style="width:46px;height:52px;object-fit:cover;border:1px solid var(--border-hairline);" />
              <div>
                <div style="font-weight:500;">${escapeHtml(it.name)}</div>
                <div style="font-size:12px;color:var(--ink-secondary);">${escapeHtml(it.metal)} · ${fmtCarat(it.carat)} × ${it.qty}</div>
                ${formatItemSpecs(it) ? `<div style="font-size:11.5px;color:var(--ink-muted);">${escapeHtml(formatItemSpecs(it))}</div>` : ''}
              </div>
            </div>
            <strong class="tabular" style="color:var(--accent-gold);">${fmtCarat(it.carat * it.qty)}</strong>
          </div>`
          )
          .join('')}
      </div>

      <div style="margin-top:16px;padding:14px;background:var(--bg-canvas);border:1px solid var(--border-hairline);">
        <div class="spec-box-label" style="margin-bottom:4px;">Client &amp; Engraving Notes</div>
        <div style="font-size:13.5px;color:var(--ink-primary);">${escapeHtml(o.notes || 'No additional notes provided.')}</div>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;gap:10px;flex-wrap:wrap;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a href="tel:${escapeHtml(o.customerPhone)}" class="btn btn-outline btn-sm">Call Client</a>
          <a href="https://wa.me/91${encodeURIComponent(normPhoneDigits(o.customerPhone))}?text=${encodeURIComponent(`Hello ${o.customerName}, regarding your The Diamond World order ${o.id} (${fmtCarat(o.totalCarats)}).`)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">WhatsApp Client</a>
          <a href="mailto:${escapeHtml(o.customerEmail)}?subject=The%20Diamond%20World%20Order%20${encodeURIComponent(o.id)}" class="btn btn-outline btn-sm">Email Client</a>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-close-overlay>Close</button>
      </div>
    `;
    openOverlay('order-detail-modal');
  }

  /* ---------- Admin Tab 3: Emails & Inquiries ---------- */
  function renderAdminEmails() {
    document.querySelectorAll('#email-filter-tabs .filter-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.emailFilter === ui.emailFilter);
    });

    let list = [...state.emails];
    if (ui.emailFilter === 'Unread') list = list.filter((m) => !m.read);
    if (ui.emailFilter === 'Replied') list = list.filter((m) => m.replied);
    if (ui.emailFilter === 'Starred') list = list.filter((m) => m.starred);

    const listEl = document.getElementById('admin-email-list');
    const detailEl = document.getElementById('admin-email-detail');

    if (!list.length) {
      listEl.innerHTML = `<div class="empty-state"><p>No messages in this view.</p></div>`;
      detailEl.innerHTML = `<div class="empty-state"><h4>Inbox Clear</h4><p>Customer inquiries submitted from the boutique appear here automatically.</p></div>`;
      return;
    }

    if (!ui.selectedEmailId || !list.some((m) => m.id === ui.selectedEmailId)) {
      ui.selectedEmailId = list[0].id;
    }

    listEl.innerHTML = list
      .map(
        (m) => `
        <button type="button" class="inbox-item ${m.id === ui.selectedEmailId ? 'selected' : ''} ${m.read ? '' : 'unread'}" data-select-email="${m.id}">
          <div class="inbox-top-line">
            <span class="inbox-sender">${m.starred ? '★ ' : ''}${escapeHtml(m.name)}</span>
            <span class="inbox-date tabular">${fmtDate(m.date)}</span>
          </div>
          <div class="inbox-subject">${escapeHtml(m.subject)}</div>
          <div class="inbox-preview">${escapeHtml(m.message)}</div>
          <div style="display:flex;gap:6px;margin-top:4px;">
            ${!m.read ? '<span class="status-badge status-pending" style="font-size:10px;padding:2px 7px;">Unread</span>' : ''}
            ${m.replied ? '<span class="status-badge status-success" style="font-size:10px;padding:2px 7px;">Replied</span>' : ''}
            ${m.preferredCarat ? `<span class="status-badge status-progress tabular" style="font-size:10px;padding:2px 7px;">${escapeHtml(m.preferredCarat)}</span>` : ''}
          </div>
        </button>`
      )
      .join('');

    listEl.querySelectorAll('[data-select-email]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.selectedEmailId = btn.dataset.selectEmail;
        const msg = state.emails.find((x) => x.id === ui.selectedEmailId);
        if (msg && !msg.read) {
          msg.read = true;
          saveState();
          mutateCloud('update_email', { id: msg.id, patch: { read: true } });
        }
        renderAdminPortal();
      });
    });

    const active = state.emails.find((m) => m.id === ui.selectedEmailId) || list[0];
    detailEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;padding-bottom:16px;border-bottom:1px solid var(--border-hairline);">
        <div>
          <span class="eyebrow" style="margin-bottom:4px;">${escapeHtml(active.id)} · ${fmtDateTime(active.date)}</span>
          <h3 style="font-family:var(--font-serif);font-size:26px;font-weight:500;margin:0 0 6px;">${escapeHtml(active.subject)}</h3>
          <div style="font-size:13px;color:var(--ink-secondary);">
            From <strong>${escapeHtml(active.name)}</strong> · ${escapeHtml(active.email)} · <span class="tabular">${escapeHtml(active.phone)}</span>
          </div>
          ${
            active.preferredCarat
              ? `<div style="margin-top:8px;"><span class="status-badge status-progress tabular">Requested Carat: ${escapeHtml(active.preferredCarat)}</span></div>`
              : ''
          }
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" id="email-star-btn">${active.starred ? '★ Starred' : '☆ Star'}</button>
          <button type="button" class="btn btn-outline btn-sm" id="email-toggle-read-btn">${active.read ? 'Mark Unread' : 'Mark Read'}</button>
          <button type="button" class="btn btn-danger-outline btn-sm" id="email-delete-btn">Delete</button>
        </div>
      </div>

      <div style="background:var(--bg-canvas);border:1px solid var(--border-hairline);padding:20px;font-size:14px;line-height:1.8;white-space:pre-line;">${escapeHtml(active.message)}</div>

      ${
        active.replies && active.replies.length
          ? `<div>
              <div class="field-label" style="margin-bottom:8px;">Owner Replies &amp; Follow-up Log</div>
              ${active.replies
                .map(
                  (r) => `
                <div style="padding:12px 14px;border-left:2px solid var(--accent-gold);background:var(--accent-gold-tint);margin-bottom:8px;">
                  <div style="font-size:11px;color:var(--ink-muted);margin-bottom:4px;">Atelier Owner · ${fmtDateTime(r.date)}</div>
                  <div style="font-size:13.5px;">${escapeHtml(r.text)}</div>
                </div>`
                )
                .join('')}
            </div>`
          : ''
      }

      <form id="owner-reply-form" style="border-top:1px solid var(--border-hairline);padding-top:16px;">
        <label class="field-label" for="owner-reply-input" style="display:block;margin-bottom:8px;">Log Owner Reply</label>
        <textarea id="owner-reply-input" class="textarea" rows="3" required placeholder="Write your response to ${escapeHtml(active.name)}..."></textarea>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:10px;flex-wrap:wrap;">
          <div style="display:flex;gap:8px;">
            <a href="mailto:${escapeHtml(active.email)}?subject=Re:%20${encodeURIComponent(active.subject)}" class="btn btn-outline btn-sm">Open in Mail App</a>
            <a href="tel:${escapeHtml(active.phone)}" class="btn btn-outline btn-sm">Call Client</a>
          </div>
          <button type="submit" class="btn btn-primary btn-sm">Save Reply &amp; Mark Replied</button>
        </div>
      </form>
    `;

    document.getElementById('email-star-btn').addEventListener('click', () => {
      active.starred = !active.starred;
      saveState();
      renderAdminPortal();
      mutateCloud('update_email', { id: active.id, patch: { starred: active.starred } });
    });
    document.getElementById('email-toggle-read-btn').addEventListener('click', () => {
      active.read = !active.read;
      saveState();
      renderAdminPortal();
      mutateCloud('update_email', { id: active.id, patch: { read: active.read } });
    });
    document.getElementById('email-delete-btn').addEventListener('click', () => {
      const deletedId = active.id;
      state.emails = state.emails.filter((m) => m.id !== deletedId);
      ui.selectedEmailId = null;
      saveState();
      renderAdminPortal();
      mutateCloud('delete_email', { id: deletedId });
      showToast('Inquiry deleted.');
    });
    document.getElementById('owner-reply-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const text = document.getElementById('owner-reply-input').value.trim();
      if (!text) return;
      active.replies = active.replies || [];
      active.replies.push({ date: new Date().toISOString(), text });
      active.replied = true;
      active.read = true;
      saveState();
      renderAdminPortal();
      mutateCloud('update_email', {
        id: active.id,
        patch: { replied: true, read: true, replies: active.replies },
      });
      showToast(`Response logged for ${active.name}.`);
    });
  }

  /* ---------- Admin Tab 4: Customer Records (CRM) ---------- */
  function renderAdminCustomers() {
    let list = [...state.customers];
    if (ui.customersTier !== 'All') {
      list = list.filter((c) => c.tier === ui.customersTier);
    }
    if (ui.customersSearch.trim()) {
      const q = ui.customersSearch.trim().toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q) ||
          c.phone.toLowerCase().includes(q) ||
          (c.city || '').toLowerCase().includes(q)
      );
    }

    const wrap = document.getElementById('admin-customers-table');
    if (!list.length) {
      wrap.innerHTML = `<div class="empty-state"><h4>No Matching Client Records</h4><p>Add a new client record or adjust your search filter.</p></div>`;
      return;
    }

    wrap.innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>Client ID</th>
            <th>Client</th>
            <th>Contact</th>
            <th>Tier</th>
            <th>Orders</th>
            <th>Carats</th>
            <th>Inq.</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${list
            .map((c) => {
              const stats = getCustomerStats(c);
              return `
                <tr>
                  <td class="tabular" style="font-weight:600;">${escapeHtml(c.id)}</td>
                  <td>
                    <div style="font-weight:500;">${escapeHtml(c.name)}</div>
                    <div style="font-size:11.5px;color:var(--ink-muted);">${escapeHtml(c.city || '—')} · ${fmtDate(c.joinedAt)}</div>
                  </td>
                  <td>
                    <div class="tabular" style="font-size:12.5px;">${escapeHtml(c.phone)}</div>
                    <div style="font-size:11.5px;color:var(--ink-muted);">${escapeHtml(c.email)}</div>
                  </td>
                  <td>
                    <span class="status-badge ${c.tier === 'High Jewellery VIP' ? 'status-pending' : c.tier === 'Private Client' ? 'status-progress' : 'status-success'}">${escapeHtml(c.tier)}</span>
                  </td>
                  <td class="tabular">${stats.clientOrders.length}</td>
                  <td class="tabular" style="font-weight:600;color:var(--accent-gold);white-space:nowrap;">${fmtCarat(stats.totalCarats)}</td>
                  <td class="tabular">${stats.clientEmails.length}</td>
                  <td style="white-space:nowrap;">
                    <button type="button" class="btn btn-outline btn-sm" data-open-dossier="${escapeHtml(c.id)}">Dossier</button>
                    <button type="button" class="btn btn-danger-outline btn-sm" data-delete-customer="${escapeHtml(c.id)}">Delete</button>
                  </td>
                </tr>`;
            })
            .join('')}
        </tbody>
      </table>
    `;

    wrap.querySelectorAll('[data-open-dossier]').forEach((btn) => {
      btn.addEventListener('click', () => openCustomerDossier(btn.dataset.openDossier));
    });
    wrap.querySelectorAll('[data-delete-customer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.deleteCustomer;
        state.customers = state.customers.filter((c) => c.id !== id);
        saveState();
        renderAdminPortal();
        mutateCloud('delete_customer', { id });
        showToast(`Removed customer record ${id}.`);
      });
    });
  }

  function openCustomerDossier(custId) {
    const c = state.customers.find((x) => x.id === custId);
    if (!c) return;
    const stats = getCustomerStats(c);

    document.getElementById('customer-modal-title').textContent = c.name;
    document.getElementById('customer-modal-body').innerHTML = `
      <div class="spec-grid" style="margin-top:0;">
        <div class="spec-box">
          <div class="spec-box-label">Phone &amp; Email</div>
          <div class="spec-box-val tabular">${escapeHtml(c.phone)}</div>
          <div style="font-size:12px;color:var(--ink-secondary);">${escapeHtml(c.email)}</div>
        </div>
        <div class="spec-box">
          <div class="spec-box-label">Cumulative Carats Acquired</div>
          <div class="spec-box-val tabular" style="font-family:var(--font-serif);font-size:24px;color:var(--accent-gold);">${fmtCarat(stats.totalCarats)}</div>
        </div>
      </div>

      <form id="edit-customer-dossier-form" style="margin-bottom:20px;">
        <div class="form-grid">
          <div class="form-field">
            <label class="field-label" for="dossier-tier">Client Tier</label>
            <select id="dossier-tier" class="select">
              ${['Standard', 'Private Client', 'High Jewellery VIP']
                .map((t) => `<option value="${t}" ${c.tier === t ? 'selected' : ''}>${t}</option>`)
                .join('')}
            </select>
          </div>
          <div class="form-field">
            <label class="field-label" for="dossier-city">City</label>
            <input type="text" id="dossier-city" class="input" value="${escapeHtml(c.city || '')}" />
          </div>
          <div class="form-field full">
            <label class="field-label" for="dossier-notes">Owner Notes (Preferences, Ring Size, Anniversaries)</label>
            <textarea id="dossier-notes" class="textarea" rows="3">${escapeHtml(c.notes || '')}</textarea>
          </div>
          <div class="form-field full" style="display:flex;justify-content:flex-end;flex-direction:row;">
            <button type="submit" class="btn btn-primary btn-sm">Save Client Updates</button>
          </div>
        </div>
      </form>

      <h4 style="font-family:var(--font-serif);font-size:20px;margin:0 0 10px;">Carat Order History (${stats.clientOrders.length})</h4>
      ${
        stats.clientOrders.length
          ? stats.clientOrders
              .map(
                (o) => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border:1px solid var(--border-hairline);margin-bottom:8px;">
                <div>
                  <strong class="tabular">${escapeHtml(o.id)}</strong> · <span style="font-size:12px;color:var(--ink-muted);">${fmtDate(o.date)}</span>
                  <div style="font-size:12.5px;color:var(--ink-secondary);">${o.items.map((i) => i.name).join(', ')}</div>
                </div>
                <div style="text-align:right;">
                  <div class="tabular" style="font-weight:600;color:var(--accent-gold);">${fmtCarat(o.totalCarats)}</div>
                  <span class="status-badge ${statusBadgeClass(o.status)}" style="font-size:10px;">${escapeHtml(o.status)}</span>
                </div>
              </div>`
              )
              .join('')
          : '<p style="font-size:13px;color:var(--ink-muted);">No orders placed yet.</p>'
      }
    `;

    document.getElementById('edit-customer-dossier-form').addEventListener('submit', (e) => {
      e.preventDefault();
      c.tier = document.getElementById('dossier-tier').value;
      c.city = document.getElementById('dossier-city').value.trim();
      c.notes = document.getElementById('dossier-notes').value.trim();
      saveState();
      renderAdminPortal();
      mutateCloud('upsert_customer', { customer: { ...c } });
      showToast(`Updated dossier for ${c.name}.`);
      closeAllOverlays();
    });

    openOverlay('customer-modal');
  }

  function openAddCustomerModal() {
    document.getElementById('customer-modal-title').textContent = 'Add Client Record';
    document.getElementById('customer-modal-body').innerHTML = `
      <form id="add-customer-form">
        <div class="form-grid">
          <div class="form-field">
            <label class="field-label" for="nc-name">Full Name *</label>
            <input type="text" id="nc-name" class="input" required placeholder="e.g. Vikramaditya Rao" />
          </div>
          <div class="form-field">
            <label class="field-label" for="nc-phone">Phone Number *</label>
            <input type="tel" id="nc-phone" class="input" required placeholder="e.g. 9820011223" />
          </div>
          <div class="form-field">
            <label class="field-label" for="nc-email">Email Address *</label>
            <input type="email" id="nc-email" class="input" required placeholder="client@example.com" />
          </div>
          <div class="form-field">
            <label class="field-label" for="nc-city">City</label>
            <input type="text" id="nc-city" class="input" placeholder="e.g. Mumbai" />
          </div>
          <div class="form-field full">
            <label class="field-label" for="nc-tier">Client Tier</label>
            <select id="nc-tier" class="select">
              <option value="Standard">Standard</option>
              <option value="Private Client">Private Client</option>
              <option value="High Jewellery VIP">High Jewellery VIP</option>
            </select>
          </div>
          <div class="form-field full">
            <label class="field-label" for="nc-notes">Client Notes</label>
            <textarea id="nc-notes" class="textarea" rows="3" placeholder="Preferred carat weight, diamond shape, upcoming occasion..."></textarea>
          </div>
          <div class="form-field full" style="display:flex;justify-content:flex-end;gap:10px;flex-direction:row;">
            <button type="button" class="btn btn-outline" data-close-overlay>Cancel</button>
            <button type="submit" class="btn btn-primary">Save Client Record</button>
          </div>
        </div>
      </form>
    `;

    document.getElementById('add-customer-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const created = {
        id: `CUST-${String(state.customers.length + 1).padStart(2, '0')}-${Date.now().toString().slice(-3)}`,
        name: document.getElementById('nc-name').value.trim(),
        phone: document.getElementById('nc-phone').value.trim(),
        email: document.getElementById('nc-email').value.trim(),
        city: document.getElementById('nc-city').value.trim() || 'Mumbai',
        tier: document.getElementById('nc-tier').value,
        notes: document.getElementById('nc-notes').value.trim(),
        joinedAt: new Date().toISOString().slice(0, 10),
      };
      state.customers.unshift(created);
      saveState();
      renderAdminPortal();
      mutateCloud('upsert_customer', { customer: created });
      closeAllOverlays();
      showToast(`Added ${created.name} to Customer Records.`);
    });

    openOverlay('customer-modal');
  }

  /* ---------- Admin Tab 5: Jewellery Catalogue Manager ---------- */
  function renderAdminCatalogue() {
    let list = [...state.products];
    if (ui.catalogueCat !== 'All') {
      list = list.filter((p) => p.category === ui.catalogueCat);
    }
    if (ui.catalogueSearch.trim()) {
      const q = ui.catalogueSearch.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.cut.toLowerCase().includes(q)
      );
    }

    const wrap = document.getElementById('admin-catalogue-table');
    if (!list.length) {
      wrap.innerHTML = `<div class="empty-state"><h4>No Jewellery Pieces Found</h4><p>Add a new diamond creation to showcase it live in the Customer Boutique.</p></div>`;
      return;
    }

    wrap.innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>Piece</th>
            <th>SKU &amp; Category</th>
            <th>Carat Tiers</th>
            <th>Specs</th>
            <th>Likes</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          ${list
            .map(
              (p) => `
            <tr>
              <td>
                <div style="display:flex;align-items:center;gap:12px;">
                  <img class="admin-inv-thumb" src="${resolveMedia(p.image)}" alt="${escapeHtml(p.name)}" />
                  <div>
                    <div style="font-weight:500;">${escapeHtml(p.name)}</div>
                    <div style="font-size:11.5px;color:var(--ink-muted);">${escapeHtml(p.metal)}</div>
                  </div>
                </div>
              </td>
              <td>
                <div class="tabular" style="font-weight:600;font-size:12px;">${escapeHtml(p.sku)}</div>
                <div style="font-size:11.5px;color:var(--accent-gold);">${escapeHtml(p.category)}</div>
              </td>
              <td class="tabular" style="font-size:12.5px;">
                <strong>${fmtCarat(p.defaultCarat)}</strong>
                <div style="font-size:11px;color:var(--ink-muted);">${(p.caratOptions || []).map((c) => Number(c).toFixed(2)).join(' / ')} ct</div>
              </td>
              <td style="font-size:12px;color:var(--ink-secondary);">
                <div>${escapeHtml(p.cut)}</div>
                <div>${escapeHtml(p.clarity)}</div>
              </td>
              <td class="tabular" style="color:#9e2f3d;font-weight:600;">♥ ${p.likes || 0}</td>
              <td>
                <select class="status-select" data-prod-status="${escapeHtml(p.id)}">
                  ${['Available', 'Made to Order', 'Private Vault', 'Hidden']
                    .map((st) => `<option value="${st}" ${p.status === st ? 'selected' : ''}>${st}</option>`)
                    .join('')}
                </select>
              </td>
              <td style="white-space:nowrap;">
                <button type="button" class="btn btn-outline btn-sm" data-edit-prod="${escapeHtml(p.id)}">Edit</button>
                <button type="button" class="btn btn-danger-outline btn-sm" data-delete-prod="${escapeHtml(p.id)}">Remove</button>
              </td>
            </tr>`
            )
            .join('')}
        </tbody>
      </table>
    `;

    wrap.querySelectorAll('[data-prod-status]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const prod = state.products.find((p) => p.id === sel.dataset.prodStatus);
        if (prod) {
          prod.status = sel.value;
          saveState();
          renderAdminPortal();
          renderCatalog();
          mutateCloud('update_product_status', { id: prod.id, status: prod.status });
          showToast(`"${prod.name}" status set to ${prod.status}.`);
        }
      });
    });

    wrap.querySelectorAll('[data-edit-prod]').forEach((btn) => {
      btn.addEventListener('click', () => openJewelleryFormModal(btn.dataset.editProd));
    });

    wrap.querySelectorAll('[data-delete-prod]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.deleteProd;
        const prod = state.products.find((p) => p.id === id);
        state.products = state.products.filter((p) => p.id !== id);
        state.catalogInitialized = true;
        saveState();
        renderAdminPortal();
        renderCatalog();
        mutateCloud('delete_product', { id });
        showToast(`Removed "${prod ? prod.name : id}" from catalogue (synced live).`);
      });
    });
  }

  function syncAdminStyleDatalist(category) {
    const dl = document.getElementById('jewellery-style-list');
    if (!dl) return;
    const styles = getStylesForCategory(category);
    dl.innerHTML = styles.map((st) => `<option value="${escapeHtml(st)}"></option>`).join('');
  }

  function openJewelleryFormModal(editId = null) {
    const form = document.getElementById('jewellery-form');
    form.reset();
    ui.uploadedImageDataUrl = '';
    const preview = document.getElementById('jf-preview');
    preview.classList.add('hidden');
    preview.src = '';

    if (editId) {
      const p = state.products.find((item) => item.id === editId);
      if (!p) return;
      document.getElementById('jewellery-form-title').textContent = 'Edit Jewellery Piece';
      document.getElementById('jf-submit-btn').textContent = 'Update Creation';
      document.getElementById('jf-id').value = p.id;
      document.getElementById('jf-name').value = p.name;
      document.getElementById('jf-sku').value = p.sku;
      document.getElementById('jf-category').value = p.category;
      document.getElementById('jf-status').value = p.status;
      document.getElementById('jf-default-carat').value = p.defaultCarat;
      document.getElementById('jf-carat-options').value = (p.caratOptions || [p.defaultCarat]).join(', ');
      document.getElementById('jf-cut').value = p.cut || '';
      document.getElementById('jf-metal').value = p.metal || '';
      document.getElementById('jf-clarity').value = p.clarity || '';
      const styleEl = document.getElementById('jf-style');
      const settingEl = document.getElementById('jf-setting');
      const finishEl = document.getElementById('jf-finish');
      if (styleEl) styleEl.value = p.style || '';
      if (settingEl) settingEl.value = p.setting || '';
      if (finishEl) finishEl.value = p.finish || '';
      document.getElementById('jf-cert').value = p.certification || 'GIA Certified';
      document.getElementById('jf-desc').value = p.description;
      syncAdminStyleDatalist(p.category);
      if (STUDIO_FILE_EXT[p.image]) {
        document.getElementById('jf-image-preset').value = p.image;
      } else {
        document.getElementById('jf-image-url').value = p.image;
      }
      preview.src = resolveMedia(p.image);
      preview.classList.remove('hidden');
    } else {
      document.getElementById('jewellery-form-title').textContent = 'Add New Jewellery';
      document.getElementById('jf-submit-btn').textContent = 'Publish to Boutique';
      document.getElementById('jf-id').value = '';
      document.getElementById('jf-sku').value = `TDW-NEW-${String(state.products.length + 1).padStart(3, '0')}`;
      document.getElementById('jf-default-carat').value = '2.50';
      document.getElementById('jf-carat-options').value = '1.50, 2.50, 3.50, 5.00';
      document.getElementById('jf-cert').value = 'GIA Certified';
      syncAdminStyleDatalist(document.getElementById('jf-category').value);
    }

    openOverlay('jewellery-form-modal');
  }

  /* ---------- Export Utilities ---------- */
  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportOrdersCsv() {
    const rows = [
      ['Order ID', 'Date', 'Customer Name', 'Phone', 'Email', 'City', 'Total Carats (ct)', 'Status', 'Pieces', 'Notes'],
      ...state.orders.map((o) => [
        o.id,
        o.date,
        o.customerName,
        o.customerPhone,
        o.customerEmail,
        o.city || '',
        Number(o.totalCarats).toFixed(2),
        o.status,
        o.items.map((i) => `${i.name} (${i.carat}ct x${i.qty} ${i.metal})`).join('; '),
        (o.notes || '').replace(/\n/g, ' '),
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    downloadFile('the-diamond-world-orders.csv', csv, 'text/csv;charset=utf-8;');
    showToast('Exported Orders Ledger CSV.');
  }

  function exportCustomersCsv() {
    const rows = [
      ['Client ID', 'Name', 'Phone', 'Email', 'City', 'Tier', 'Total Orders', 'Total Carats (ct)', 'Notes'],
      ...state.customers.map((c) => {
        const s = getCustomerStats(c);
        return [
          c.id,
          c.name,
          c.phone,
          c.email,
          c.city || '',
          c.tier,
          s.clientOrders.length,
          s.totalCarats.toFixed(2),
          (c.notes || '').replace(/\n/g, ' '),
        ];
      }),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    downloadFile('the-diamond-world-customers.csv', csv, 'text/csv;charset=utf-8;');
    showToast('Exported Customer Records CSV.');
  }

  function exportFullBackupJson() {
    downloadFile(
      'the-diamond-world-records-backup.json',
      JSON.stringify(
        {
          exportedAt: new Date().toISOString(),
          company: 'The Diamond World',
          phone: OWNER_PHONE,
          email: OWNER_EMAIL,
          orders: state.orders,
          customers: state.customers,
          emails: state.emails,
          products: state.products,
        },
        null,
        2
      ),
      'application/json'
    );
    showToast('Downloaded complete Atelier Records JSON backup.');
  }

  async function downloadWebsiteZip() {
    const btns = [
      document.getElementById('admin-download-zip-btn'),
      document.getElementById('sidebar-download-zip-btn'),
    ].filter(Boolean);

    btns.forEach((btn) => {
      btn.disabled = true;
      btn.dataset.origLabel = btn.textContent;
      btn.textContent = '⏳ Preparing ZIP…';
    });

    try {
      const resp = await fetch('/api/download-zip', {
        method: 'GET',
        headers: getAdminAuthHeaders({ Accept: 'application/zip' }),
        cache: 'no-store',
      });

      if (resp.status === 401) {
        lockAdminSession('Admin session expired — please sign in again to download website files.');
        return;
      }

      if (!resp.ok) {
        let errMsg = 'Could not download website ZIP.';
        try {
          const errJson = await resp.json();
          if (errJson?.error) errMsg = errJson.error;
        } catch {
          // Ignore JSON parse errors
        }
        showToast(errMsg);
        return;
      }

      const blob = await resp.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'the-diamond-world-complete.zip';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 15000);
      showToast('Downloaded the-diamond-world-complete.zip to your device.');
    } catch (err) {
      console.error('Website ZIP download failed:', err);
      showToast('Network error while downloading website ZIP. Please try again.');
    } finally {
      btns.forEach((btn) => {
        btn.disabled = false;
        if (btn.dataset.origLabel) {
          btn.textContent = btn.dataset.origLabel;
        }
      });
    }
  }

  /* ==========================================================================
     EVENT WIRING
     ========================================================================== */
  function bindGlobalEvents() {
    // Dark / Light Theme toggle (persisted per device)
    function applyTheme(mode) {
      const isDark = mode === 'dark';
      if (isDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      try {
        localStorage.setItem('tdw_theme_v2', isDark ? 'dark' : 'light');
      } catch {
        // Ignore storage errors
      }
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute('content', isDark ? '#0d0d0c' : '#fcfaf7');
      }
      document.querySelectorAll('.theme-toggle-label').forEach((el) => {
        el.textContent = isDark ? 'Light' : 'Dark';
      });
    }

    const currentSavedTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(currentSavedTheme);

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        showToast(next === 'dark' ? 'Obsidian Dark Mode enabled.' : 'Alabaster Light Mode enabled.');
      });
    });

    // Backdrop & close buttons
    document.getElementById('backdrop').addEventListener('click', closeAllOverlays);
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-close-overlay]')) {
        closeAllOverlays();
      }
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllOverlays();
    });

    // Customer Nav category links
    document.querySelectorAll('[data-nav-cat]').forEach((link) => {
      link.addEventListener('click', () => {
        ui.category = link.dataset.navCat;
        syncCategoryTabUI();
        renderCatalog();
      });
    });

    document.getElementById('hero-spotlight-btn').addEventListener('click', () => {
      document.getElementById('collections').scrollIntoView({ behavior: 'smooth' });
    });

    // Category filter tabs
    document.getElementById('category-tabs').addEventListener('click', (e) => {
      const tab = e.target.closest('.filter-tab[data-category]');
      if (!tab) return;
      ui.category = tab.dataset.category;
      syncCategoryTabUI();
      renderCatalog();
    });

    // Diamond Cut / Shape filter strip
    const cutFilterBar = document.getElementById('cut-filter-bar');
    if (cutFilterBar) {
      cutFilterBar.addEventListener('click', (e) => {
        const chip = e.target.closest('.cut-chip[data-cut-filter]');
        if (!chip) return;
        ui.cutFilter = chip.dataset.cutFilter;
        syncCutFilterUI();
        renderCatalog();
      });
    }

    // Jewellery Style filter strip
    const styleFilterBar = document.getElementById('style-filter-bar');
    if (styleFilterBar) {
      styleFilterBar.addEventListener('click', (e) => {
        const chip = e.target.closest('.style-chip[data-style-filter]');
        if (!chip) return;
        ui.styleFilter = chip.dataset.styleFilter;
        renderStyleFilterBar();
        renderCatalog();
      });
    }

    // Catalog search & sort
    document.getElementById('catalog-search').addEventListener('input', (e) => {
      ui.search = e.target.value;
      renderCatalog();
    });
    document.getElementById('catalog-sort').addEventListener('change', (e) => {
      ui.sort = e.target.value;
      renderCatalog();
    });

    // Delegated Product Grid clicks
    document.getElementById('product-grid').addEventListener('click', (e) => {
      const likeBtn = e.target.closest('[data-toggle-like]');
      if (likeBtn) {
        e.stopPropagation();
        toggleLike(likeBtn.dataset.toggleLike);
        return;
      }

      const caratPill = e.target.closest('[data-card-carat]');
      if (caratPill) {
        ui.cardCaratSelection[caratPill.dataset.cardCarat] = Number(caratPill.dataset.carat);
        renderCatalog();
        return;
      }

      const quickAdd = e.target.closest('[data-quick-add]');
      if (quickAdd) {
        const id = quickAdd.dataset.quickAdd;
        const p = state.products.find((x) => x.id === id);
        const chosenCarat = ui.cardCaratSelection[id] ?? (p ? p.defaultCarat : 1.0);
        addToCart(id, chosenCarat);
        return;
      }

      const detailTrigger = e.target.closest('[data-open-detail]');
      if (detailTrigger) {
        openProductDetail(detailTrigger.dataset.openDetail);
      }
    });

    // Drawers
    document.getElementById('open-cart-btn').addEventListener('click', () => {
      renderCartDrawer();
      openOverlay('cart-drawer');
    });
    document.getElementById('open-likes-btn').addEventListener('click', () => {
      renderLikesDrawer();
      openOverlay('likes-drawer');
    });
    const openOrdersBtn = document.getElementById('open-orders-btn');
    if (openOrdersBtn) {
      openOrdersBtn.addEventListener('click', () => {
        renderOrdersDrawer();
        openOverlay('orders-drawer');
        syncFromCloud({ silent: true });
      });
    }

    // Copy buttons for Phone / Email
    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.copy;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).catch(() => {});
        }
        showToast(`Copied ${val} to clipboard.`);
      });
    });

    // Contact Owner Form -> Admin Inbox + Customer Record
    document.getElementById('contact-owner-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const phone = document.getElementById('contact-phone').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const preferredCarat = document.getElementById('contact-carat').value.trim();
      const subject = document.getElementById('contact-subject').value;
      const message = document.getElementById('contact-message').value.trim();

      const msgId = `MSG-${502 + state.emails.length}-${Date.now().toString().slice(-3)}`;
      const emailMsg = {
        id: msgId,
        date: new Date().toISOString(),
        name,
        email,
        phone,
        subject,
        preferredCarat,
        message,
        read: false,
        replied: false,
        starred: false,
        replies: [],
      };
      state.emails.unshift(emailMsg);

      const customerPayload = {
        name,
        email,
        phone,
        note: `Sent inquiry (${subject})${preferredCarat ? ` · Carat interest: ${preferredCarat}` : ''}`,
      };
      upsertCustomerRecord(customerPayload);

      saveState();
      mutateCloud('send_email', { emailMsg, customer: customerPayload });
      e.target.reset();
      showToast(`Your message has been delivered to The Diamond World (${OWNER_EMAIL}).`);
    });

    // Sign In / Account & Admin Portal Switching
    document.getElementById('open-signin-btn').addEventListener('click', () => {
      if (state.currentUser) {
        renderAccountDrawer();
        openOverlay('account-drawer');
      } else {
        openAuthPortal('client-signin');
      }
    });

    const footerSignIn = document.getElementById('footer-signin-btn');
    if (footerSignIn) {
      footerSignIn.addEventListener('click', () => {
        if (state.currentUser) {
          renderAccountDrawer();
          openOverlay('account-drawer');
        } else {
          openAuthPortal('client-signin');
        }
      });
    }

    const headerAdminBtn = document.getElementById('enter-admin-btn');
    if (headerAdminBtn) {
      headerAdminBtn.addEventListener('click', openAdminEntry);
    }

    const footerAdminBtn = document.getElementById('footer-admin-btn');
    if (footerAdminBtn) {
      footerAdminBtn.addEventListener('click', openAdminEntry);
    }

    const adminAuthBackBtn = document.getElementById('admin-auth-back-btn');
    if (adminAuthBackBtn) {
      adminAuthBackBtn.addEventListener('click', closeAuthPortalToBoutique);
    }

    document.getElementById('auth-back-boutique-btn').addEventListener('click', () => {
      ui.pendingAction = null;
      closeAuthPortalToBoutique();
    });
    document.getElementById('auth-guest-continue-btn').addEventListener('click', () => {
      ui.pendingAction = null;
      closeAuthPortalToBoutique();
    });

    document.querySelectorAll('.auth-tab[data-auth-tab]').forEach((btn) => {
      btn.addEventListener('click', () => switchAuthTab(btn.dataset.authTab));
    });

    // Sign in with Gmail Modal helpers (device-local quick-pick ONLY — never expose other clients' emails)
    const LOCAL_GMAILS_KEY = 'tdw_local_gmails_v1';
    function getLocalSavedGmails() {
      try {
        const raw = localStorage.getItem(LOCAL_GMAILS_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr : [];
      } catch {
        return [];
      }
    }
    function rememberLocalGmail(acc) {
      if (!acc || !acc.email) return;
      try {
        const list = getLocalSavedGmails().filter(
          (a) => (a.email || '').toLowerCase() !== acc.email.toLowerCase()
        );
        list.unshift({
          id: acc.id,
          name: acc.name,
          email: acc.email,
          phone: acc.phone || '',
          city: acc.city || 'Mumbai',
        });
        localStorage.setItem(LOCAL_GMAILS_KEY, JSON.stringify(list.slice(0, 4)));
      } catch {
        // Ignore storage quota errors
      }
    }

    function openGmailModal() {
      const err = document.getElementById('gmail-error-banner');
      err.classList.add('hidden');
      err.textContent = '';
      document.getElementById('gmail-auth-form').reset();

      const gmailAccounts = getLocalSavedGmails();

      const savedWrap = document.getElementById('gmail-saved-accounts-wrap');
      if (gmailAccounts.length) {
        savedWrap.innerHTML = `
          <div class="field-label" style="margin-bottom:8px;">Your Saved Gmail on This Device</div>
          <div class="gmail-saved-list">
            ${gmailAccounts
              .map(
                (acc) => `
              <button type="button" class="gmail-saved-btn" data-quick-gmail="${escapeHtml(acc.email)}">
                <span style="display:flex;align-items:center;gap:10px;min-width:0;">
                  <span class="gmail-avatar">${escapeHtml((acc.name || acc.email)[0].toUpperCase())}</span>
                  <span style="min-width:0;">
                    <span style="display:block;font-weight:500;font-size:13px;color:var(--ink-primary);">${escapeHtml(acc.name)}</span>
                    <span style="display:block;font-size:11.5px;color:var(--ink-muted);overflow:hidden;text-overflow:ellipsis;">${escapeHtml(acc.email)}</span>
                  </span>
                </span>
                <span style="font-size:11px;color:var(--accent-gold);font-weight:600;">Continue →</span>
              </button>`
              )
              .join('')}
          </div>
          <div class="auth-divider">or use another Gmail</div>
        `;

        savedWrap.querySelectorAll('[data-quick-gmail]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const emailKey = btn.dataset.quickGmail.toLowerCase();
            const acc =
              (state.accounts || []).find((a) => (a.email || '').toLowerCase() === emailKey) ||
              gmailAccounts.find((a) => (a.email || '').toLowerCase() === emailKey);
            if (!acc) return;
            state.currentUser = {
              id: acc.id,
              name: acc.name,
              email: acc.email,
              phone: acc.phone || '',
              city: acc.city || 'Mumbai',
              provider: 'gmail',
            };
            completeClientLogin(`Signed in with Gmail as ${acc.name}.`);
          });
        });
      } else {
        savedWrap.innerHTML = `<p style="font-size:13px;color:var(--ink-secondary);margin:0 0 14px;">Enter your Gmail address to sign in instantly without creating a separate password.</p>`;
      }

      openOverlay('gmail-auth-modal');
    }

    document.getElementById('gmail-signin-trigger').addEventListener('click', openGmailModal);
    document.getElementById('gmail-register-trigger').addEventListener('click', openGmailModal);

    document.getElementById('gmail-auth-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const err = document.getElementById('gmail-error-banner');
      const email = document.getElementById('gmail-email-input').value.trim().toLowerCase();
      const name = document.getElementById('gmail-name-input').value.trim();
      const phone = document.getElementById('gmail-phone-input').value.trim();

      if (!/^[^\s@]+@(gmail|googlemail)\.com$/i.test(email)) {
        err.textContent = 'Please enter a valid @gmail.com email address.';
        err.classList.remove('hidden');
        return;
      }

      state.accounts = state.accounts || [];
      let acc = state.accounts.find((a) => (a.email || '').toLowerCase() === email);
      if (!acc) {
        acc = {
          id: `ACC-${String(state.accounts.length + 1).padStart(2, '0')}-${Date.now().toString().slice(-3)}`,
          name,
          email,
          phone,
          city: 'Mumbai',
          provider: 'gmail',
          password: '',
        };
        state.accounts.unshift(acc);
      } else {
        if (name) acc.name = name;
        if (phone && !acc.phone) acc.phone = phone;
        acc.provider = 'gmail';
      }

      state.currentUser = {
        id: acc.id,
        name: acc.name,
        email: acc.email,
        phone: acc.phone || '',
        city: acc.city || 'Mumbai',
        provider: 'gmail',
      };
      rememberLocalGmail(acc);

      const gmailCustomer = {
        name: acc.name,
        email: acc.email,
        phone: acc.phone || '',
        city: acc.city || 'Mumbai',
        note: 'Signed in via Gmail.',
      };
      upsertCustomerRecord(gmailCustomer);
      mutateCloud('register_account', { account: { ...acc }, customer: gmailCustomer });

      completeClientLogin(`Signed in with Gmail as ${acc.name}.`);
    });

    // Client Sign In submit (server-verified on live cloud, local fallback offline)
    document.getElementById('client-signin-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      setAuthError('');
      const rawId = document.getElementById('signin-identifier').value.trim();
      const password = document.getElementById('signin-password').value;

      if (CLOUD_API_URL) {
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const prevText = submitBtn ? submitBtn.textContent : '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Signing In...';
        }
        try {
          const resp = await fetch(CLOUD_API_URL, {
            method: 'POST',
            cache: 'no-store',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'client_login',
              payload: { identifier: rawId, password },
            }),
          });
          const data = await resp.json().catch(() => ({}));
          if (!resp.ok || !data.ok || !data.user) {
            setAuthError(
              data.error ||
                'Invalid email/phone or password. Please check your credentials or continue with Gmail.'
            );
            return;
          }
          state.currentUser = data.user;
          if (data.state) applyCloudState(data.state, 'public');
          e.target.reset();
          completeClientLogin(
            `Welcome back, ${data.user.name}. Your Cart, Orders & Likes are now unlocked.`
          );
          return;
        } catch {
          setAuthError('Unable to reach server right now. Please try again in a moment.');
          return;
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = prevText || 'Sign In';
          }
        }
      }

      const cleanEmail = rawId.toLowerCase();
      const cleanPhone = normPhoneDigits(rawId);
      const match = (state.accounts || []).find(
        (acc) =>
          ((acc.email && acc.email.toLowerCase() === cleanEmail) ||
            (cleanPhone && acc.phone && normPhoneDigits(acc.phone) === cleanPhone)) &&
          acc.password &&
          acc.password === password
      );

      if (!match) {
        setAuthError('Invalid email/phone or password. Please check your credentials or continue with Gmail.');
        return;
      }

      state.currentUser = {
        id: match.id,
        name: match.name,
        email: match.email,
        phone: match.phone,
        city: match.city || 'Mumbai',
      };
      e.target.reset();
      completeClientLogin(`Welcome back, ${match.name}. Your Cart, Orders & Likes are now unlocked.`);
    });

    // Client Registration submit -> syncs directly into Admin Customer Records!
    document.getElementById('client-register-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('reg-name').value.trim();
      const phone = document.getElementById('reg-phone').value.trim();
      const city = document.getElementById('reg-city').value.trim();
      const email = document.getElementById('reg-email').value.trim();
      const password = document.getElementById('reg-password').value;

      const exists = (state.accounts || []).some(
        (acc) => acc.email.toLowerCase() === email.toLowerCase()
      );
      if (exists) {
        setAuthError('An account with this email already exists. Please sign in instead.');
        return;
      }

      const newAcc = {
        id: `ACC-${String((state.accounts || []).length + 1).padStart(2, '0')}-${Date.now().toString().slice(-3)}`,
        name,
        email,
        phone,
        city,
        password,
      };
      state.accounts = state.accounts || [];
      if (!CLOUD_API_URL) {
        state.accounts.unshift(newAcc);
      }
      state.currentUser = {
        id: newAcc.id,
        name: newAcc.name,
        email: newAcc.email,
        phone: newAcc.phone,
        city: newAcc.city,
      };

      const regCustomer = {
        name,
        email,
        phone,
        city,
        note: 'Registered via Client Sign-In Portal.',
      };
      upsertCustomerRecord(regCustomer);
      mutateCloud('register_account', { account: newAcc, customer: regCustomer });

      e.target.reset();
      completeClientLogin(`Welcome to The Diamond World, ${name}! Your private account is active.`);
    });

    // Client Forgot Password handlers
    const openForgotBtn = document.getElementById('open-forgot-password-btn');
    if (openForgotBtn) {
      openForgotBtn.addEventListener('click', () => {
        setAuthNotice('');
        const f = document.getElementById('client-forgot-form');
        if (f) f.reset();
        switchAuthTab('client-forgot');
      });
    }
    const backToSignInBtn = document.getElementById('back-to-signin-btn');
    if (backToSignInBtn) {
      backToSignInBtn.addEventListener('click', () => switchAuthTab('client-signin'));
    }
    const forgotGmailBtn = document.getElementById('forgot-gmail-btn');
    if (forgotGmailBtn) {
      forgotGmailBtn.addEventListener('click', openGmailModal);
    }

    const clientForgotForm = document.getElementById('client-forgot-form');
    if (clientForgotForm) {
      clientForgotForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        setAuthError('');
        const email = document.getElementById('forgot-email').value.trim().toLowerCase();
        const rawPhone = document.getElementById('forgot-phone').value.trim();
        const phoneDigits = rawPhone.replace(/\D/g, '').slice(-10);
        const newPass = document.getElementById('forgot-new-password').value;
        const confirmPass = document.getElementById('forgot-confirm-password').value;

        if (newPass.length < 4) {
          setAuthError('New password must be at least 4 characters.');
          return;
        }
        if (newPass !== confirmPass) {
          setAuthError('Passwords do not match. Please re-enter carefully.');
          return;
        }

        if (CLOUD_API_URL) {
          const submitBtn = e.target.querySelector('button[type="submit"]');
          const prevText = submitBtn ? submitBtn.textContent : '';
          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Updating...';
          }
          try {
            const resp = await fetch(CLOUD_API_URL, {
              method: 'POST',
              cache: 'no-store',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                action: 'reset_client_password',
                payload: { email, phone: rawPhone || phoneDigits, newPassword: newPass },
              }),
            });
            const data = await resp.json().catch(() => ({}));
            if (!resp.ok || !data.ok) {
              setAuthError(data.error || 'Could not verify your email and phone number.');
              return;
            }
            e.target.reset();
            switchAuthTab('client-signin');
            setAuthNotice('Password updated! Please sign in with your new password.');
            document.getElementById('signin-identifier').value = email;
            showToast('Your password has been reset successfully.');
            return;
          } catch {
            setAuthError('Unable to reach server right now. Please try again.');
            return;
          } finally {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = prevText || 'Update Password';
            }
          }
        }

        const acc = (state.accounts || []).find((a) => (a.email || '').toLowerCase() === email);
        if (!acc) {
          setAuthError('No account found with that email address. Please create an account or sign in with Gmail.');
          return;
        }

        const savedDigits = (acc.phone || '').replace(/\D/g, '').slice(-10);
        if (savedDigits && phoneDigits !== savedDigits) {
          setAuthError('The phone number does not match our records for this email.');
          return;
        }

        acc.password = newPass;
        if (!acc.phone && phoneDigits) {
          acc.phone = rawPhone;
        }
        saveState();
        e.target.reset();
        switchAuthTab('client-signin');
        setAuthNotice('Password updated! Please sign in with your new password.');
        document.getElementById('signin-identifier').value = acc.email;
        showToast('Your password has been reset successfully.');
      });
    }

    // Separate Owner Admin Sign In & Forgot Passcode handlers (server-verified + brute-force locked)
    document.getElementById('owner-signin-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      setOwnerAuthError('');
      const ownerEmail = document.getElementById('owner-email-input').value.trim().toLowerCase();
      const pin = document.getElementById('owner-passcode-input').value.trim();

      if (CLOUD_API_URL) {
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const prevText = submitBtn ? submitBtn.textContent : '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Verifying Vault Access...';
        }
        try {
          const resp = await fetch(CLOUD_API_URL, {
            method: 'POST',
            cache: 'no-store',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              action: 'admin_login',
              payload: { email: ownerEmail, passcode: pin },
            }),
          });
          const data = await resp.json().catch(() => ({}));
          if (!resp.ok || !data.ok || !data.token) {
            setOwnerAuthError(data.error || 'Invalid owner email or passcode. Please try again.');
            return;
          }
          setAdminToken(data.token);
          if (data.state) {
            applyCloudState(data.state, 'admin');
          }
          setOwnerAuthError('');
          e.target.reset();
          enterAdminPortal('overview');
          showToast('Verified owner session opened.');
          return;
        } catch {
          setOwnerAuthError('Unable to verify credentials right now. Check connection and try again.');
          return;
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = prevText || 'Enter Owner Console';
          }
        }
      }

      // Offline file:// preview fallback only
      const enteredHash = await hashOfflinePasscode(pin);
      if (ownerEmail !== OWNER_EMAIL.toLowerCase() || !enteredHash || enteredHash !== offlineAdminPassHash) {
        setOwnerAuthError('Invalid owner email or passcode. Please try again.');
        return;
      }
      setOwnerAuthError('');
      e.target.reset();
      enterAdminPortal('overview');
      showToast('Signed in to The Diamond World Owner Console.');
    });

    // Owner Security & Passcode Modal (inside authenticated Admin Console)
    const openAdminSecurityBtn = document.getElementById('open-admin-security-btn');
    if (openAdminSecurityBtn) {
      openAdminSecurityBtn.addEventListener('click', openAdminSecurityModal);
    }

    const changePassForm = document.getElementById('admin-change-passcode-form');
    if (changePassForm) {
      changePassForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        setAdminSecError('');
        const currentPasscode = document.getElementById('sec-current-pass').value.trim();
        const newPasscode = document.getElementById('sec-new-pass').value.trim();
        const confirmPasscode = document.getElementById('sec-confirm-pass').value.trim();

        if (newPasscode.length < 6) {
          setAdminSecError('New owner passcode must be at least 6 characters for strong security.');
          return;
        }
        if (newPasscode !== confirmPasscode) {
          setAdminSecError('New passcodes do not match.');
          return;
        }

        if (CLOUD_API_URL) {
          const btn = document.getElementById('sec-save-pass-btn');
          const prevLabel = btn ? btn.textContent : '';
          if (btn) {
            btn.disabled = true;
            btn.textContent = 'Updating...';
          }
          try {
            const resp = await fetch(CLOUD_API_URL, {
              method: 'POST',
              cache: 'no-store',
              headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
              body: JSON.stringify({
                action: 'admin_change_passcode',
                payload: { currentPasscode, newPasscode },
              }),
            });
            const data = await resp.json().catch(() => ({}));
            if (resp.status === 401 && data.error && /Unauthorized|expired/i.test(data.error)) {
              lockAdminSession('Admin session expired — please sign in again.');
              return;
            }
            if (!resp.ok || !data.ok) {
              setAdminSecError(data.error || 'Could not update passcode.');
              return;
            }
            if (data.token) setAdminToken(data.token);
            if (data.state) applyCloudState(data.state, 'admin');
            e.target.reset();
            renderAdminSecurityLog();
            showToast('Owner passcode updated! All other devices have been signed out.');
            return;
          } catch {
            setAdminSecError('Unable to reach server right now. Please try again.');
            return;
          } finally {
            if (btn) {
              btn.disabled = false;
              btn.textContent = prevLabel || 'Update Passcode';
            }
          }
        }

        const currentHash = await hashOfflinePasscode(currentPasscode);
        if (currentHash !== offlineAdminPassHash) {
          setAdminSecError('Current passcode is incorrect.');
          return;
        }
        offlineAdminPassHash = await hashOfflinePasscode(newPasscode);
        e.target.reset();
        showToast('Owner passcode updated for this offline preview.');
      });
    }

    document.getElementById('exit-admin-btn').addEventListener('click', exitAdminPortal);

    // Admin Sidebar Tabs
    document.querySelectorAll('.admin-nav-btn[data-admin-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.adminTab = btn.dataset.adminTab;
        renderAdminPortal();
        syncFromCloud({ silent: true });
      });
    });

    document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.adminTab = btn.dataset.jumpTab;
        renderAdminPortal();
      });
    });

    // Admin Filters & Actions
    document.getElementById('admin-orders-search').addEventListener('input', (e) => {
      ui.ordersSearch = e.target.value;
      renderAdminOrders();
    });
    document.getElementById('admin-orders-status-filter').addEventListener('change', (e) => {
      ui.ordersStatus = e.target.value;
      renderAdminOrders();
    });

    document.getElementById('email-filter-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-email-filter]');
      if (!btn) return;
      ui.emailFilter = btn.dataset.emailFilter;
      ui.selectedEmailId = null;
      renderAdminEmails();
    });

    document.getElementById('admin-customers-search').addEventListener('input', (e) => {
      ui.customersSearch = e.target.value;
      renderAdminCustomers();
    });
    document.getElementById('admin-customers-tier-filter').addEventListener('change', (e) => {
      ui.customersTier = e.target.value;
      renderAdminCustomers();
    });
    document.getElementById('open-add-customer-btn').addEventListener('click', openAddCustomerModal);

    document.getElementById('admin-catalogue-search').addEventListener('input', (e) => {
      ui.catalogueSearch = e.target.value;
      renderAdminCatalogue();
    });
    document.getElementById('admin-catalogue-cat-filter').addEventListener('change', (e) => {
      ui.catalogueCat = e.target.value;
      renderAdminCatalogue();
    });

    // Add Jewellery triggers
    ['sidebar-add-jewellery-btn', 'topbar-add-jewellery-btn', 'catalogue-add-jewellery-btn'].forEach((id) => {
      document.getElementById(id).addEventListener('click', () => openJewelleryFormModal(null));
    });

    // Photo Upload & Preview inside Add Jewellery Modal (Cloud CDN via /api/upload + offline fallback)
    const dropzone = document.getElementById('jf-dropzone');
    const fileInput = document.getElementById('jf-file-input');
    const previewImg = document.getElementById('jf-preview');
    const UPLOAD_API_URL =
      typeof window !== 'undefined' && /^https?:$/i.test(window.location.protocol)
        ? '/api/upload'
        : null;
    let photoUploadInFlight = false;

    function handleJewelleryImageFile(file) {
      if (!file || !file.type.startsWith('image/')) {
        showToast('Please select a valid image file (JPG, PNG, or WebP).');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = async () => {
          const maxDim = 1000;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            const ratio = Math.min(maxDim / w, maxDim / h);
            w = Math.round(w * ratio);
            h = Math.round(h * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85);

          // Show instant preview immediately
          ui.uploadedImageDataUrl = compressedDataUrl;
          previewImg.src = compressedDataUrl;
          previewImg.classList.remove('hidden');
          document.getElementById('jf-image-url').value = '';
          document.getElementById('jf-image-preset').value = '';

          // Upload to Vercel Blob CDN so catalogue stays lightning-fast for unlimited HD photos
          if (UPLOAD_API_URL) {
            photoUploadInFlight = true;
            const saveBtn = document.querySelector('#jewellery-form button[type="submit"]');
            const prevLabel = saveBtn ? saveBtn.textContent : '';
            if (saveBtn) {
              saveBtn.disabled = true;
              saveBtn.textContent = 'Uploading Photo...';
            }
            try {
              const resp = await fetch(UPLOAD_API_URL, {
                method: 'POST',
                headers: getAdminAuthHeaders({ 'Content-Type': 'application/json' }),
                body: JSON.stringify({
                  dataUrl: compressedDataUrl,
                  filename: file.name || 'jewellery',
                }),
              });
              if (resp.status === 401) {
                lockAdminSession('Admin session expired — please sign in again to upload photos.');
                return;
              }
              if (resp.ok) {
                const resJson = await resp.json();
                if (resJson && resJson.ok && resJson.url) {
                  ui.uploadedImageDataUrl = resJson.url;
                  previewImg.src = resJson.url;
                  showToast('HD photo uploaded to cloud.');
                }
              }
            } catch {
              // Keep local compressed dataUrl gracefully
            } finally {
              photoUploadInFlight = false;
              if (saveBtn) {
                saveBtn.disabled = false;
                saveBtn.textContent = prevLabel || 'Publish to Customer Boutique';
              }
            }
          }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    }

    dropzone.addEventListener('click', () => fileInput.click());
    dropzone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropzone.style.borderColor = 'var(--accent-gold)';
    });
    dropzone.addEventListener('dragleave', () => {
      dropzone.style.borderColor = '';
    });
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.style.borderColor = '';
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handleJewelleryImageFile(file);
    });
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) handleJewelleryImageFile(file);
    });

    document.getElementById('jf-image-preset').addEventListener('change', (e) => {
      if (!e.target.value) return;
      ui.uploadedImageDataUrl = '';
      document.getElementById('jf-image-url').value = '';
      previewImg.src = resolveMedia(e.target.value);
      previewImg.classList.remove('hidden');
    });

    document.getElementById('jf-image-url').addEventListener('change', (e) => {
      const url = e.target.value.trim();
      if (!url) return;
      ui.uploadedImageDataUrl = '';
      document.getElementById('jf-image-preset').value = '';
      previewImg.src = url;
      previewImg.classList.remove('hidden');
    });

    // Submit Add / Edit Jewellery Form
    document.getElementById('jewellery-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (photoUploadInFlight) {
        showToast('Please wait a moment while your photo finishes uploading...');
        return;
      }
      const editId = document.getElementById('jf-id').value.trim();
      const name = document.getElementById('jf-name').value.trim();
      const sku = document.getElementById('jf-sku').value.trim();
      const category = document.getElementById('jf-category').value;
      const status = document.getElementById('jf-status').value;
      const defaultCarat = Math.max(0.25, Number(document.getElementById('jf-default-carat').value) || 2.0);
      const caratOptionsRaw = document.getElementById('jf-carat-options').value;
      const caratOptions = caratOptionsRaw
        .split(',')
        .map((x) => Number(x.trim()))
        .filter((n) => !Number.isNaN(n) && n > 0);
      if (!caratOptions.length) caratOptions.push(defaultCarat);
      if (!caratOptions.includes(defaultCarat)) caratOptions.unshift(defaultCarat);
      caratOptions.sort((a, b) => a - b);

      const cut = document.getElementById('jf-cut').value.trim();
      const metal = document.getElementById('jf-metal').value.trim();
      const clarity = document.getElementById('jf-clarity').value.trim();
      const styleEl = document.getElementById('jf-style');
      const settingEl = document.getElementById('jf-setting');
      const finishEl = document.getElementById('jf-finish');
      const style = styleEl ? styleEl.value.trim() : '';
      const setting = settingEl ? settingEl.value.trim() : '';
      const finish = finishEl ? finishEl.value.trim() : '';
      const certification = document.getElementById('jf-cert').value.trim() || 'GIA Certified';
      const description = document.getElementById('jf-desc').value.trim();
      const productMetals = metal && !ALL_METALS.includes(metal) ? [metal, ...ALL_METALS] : [...ALL_METALS];

      const chosenImg =
        ui.uploadedImageDataUrl ||
        document.getElementById('jf-image-url').value.trim() ||
        document.getElementById('jf-image-preset').value ||
        'ring_heart_halo';

      let savedProd = null;
      if (editId) {
        const prod = state.products.find((p) => p.id === editId);
        if (prod) {
          Object.assign(prod, {
            name,
            sku,
            category,
            status,
            defaultCarat,
            caratOptions,
            minCarat: Math.max(0.25, Math.min(...caratOptions) * 0.6),
            maxCarat: Math.max(12, Math.max(...caratOptions) * 1.6),
            cut,
            metal,
            metals: productMetals,
            clarity,
            style,
            setting,
            finish,
            certification,
            description,
            image: chosenImg,
            gallery: [chosenImg],
          });
          savedProd = { ...prod };
          showToast(`Updated "${name}" in the boutique catalogue (synced live).`);
        }
      } else {
        const newProd = {
          id: `tdw-${Date.now().toString().slice(-5)}`,
          sku,
          name,
          category,
          image: chosenImg,
          gallery: [chosenImg],
          defaultCarat,
          caratOptions,
          minCarat: Math.max(0.25, Math.min(...caratOptions) * 0.6),
          maxCarat: Math.max(12, Math.max(...caratOptions) * 1.6),
          cut,
          clarity,
          style,
          setting,
          finish,
          metal,
          metals: productMetals,
          certification,
          status,
          likes: 0,
          description,
        };
        state.products.unshift(newProd);
        savedProd = newProd;
        showToast(`Published "${name}" (${fmtCarat(defaultCarat)}) live to the Customer Boutique!`);
      }

      state.catalogInitialized = true;
      saveState();
      closeAllOverlays();
      renderAdminPortal();
      renderCatalog();
      if (savedProd) {
        mutateCloud('upsert_product', { product: savedProd });
      }
    });

    // Dynamically update style suggestions in Admin Add/Edit modal when Category changes
    const jfCategoryEl = document.getElementById('jf-category');
    if (jfCategoryEl) {
      jfCategoryEl.addEventListener('change', (e) => syncAdminStyleDatalist(e.target.value));
    }

    // Live Cloud Sync button in Admin Topbar
    const adminSyncBtn = document.getElementById('admin-sync-btn');
    if (adminSyncBtn) {
      adminSyncBtn.addEventListener('click', () => syncFromCloud({ silent: false }));
    }

    // Remove All Jewellery button (atomic cloud wipe)
    const clearAllBtn = document.getElementById('clear-all-jewellery-btn');
    if (clearAllBtn) {
      clearAllBtn.addEventListener('click', () => {
        if (!state.products.length) {
          showToast('Your jewellery catalogue is already empty.');
          return;
        }
        if (!window.confirm(`Remove all ${state.products.length} jewellery pieces from the live boutique?`)) {
          return;
        }
        state.products = [];
        state.likedIds = [];
        state.catalogInitialized = true;
        saveState();
        renderAdminPortal();
        renderCatalog();
        updateHeaderCounters();
        mutateCloud('clear_all_products', {});
        showToast('All jewellery removed from catalogue (synced live to all devices).');
      });
    }

    // Exports & Reset
    document.getElementById('admin-download-zip-btn')?.addEventListener('click', downloadWebsiteZip);
    document.getElementById('sidebar-download-zip-btn')?.addEventListener('click', downloadWebsiteZip);
    document.getElementById('export-records-btn').addEventListener('click', exportFullBackupJson);
    document.getElementById('export-orders-csv-btn').addEventListener('click', exportOrdersCsv);
    document.getElementById('export-customers-csv-btn').addEventListener('click', exportCustomersCsv);
    document.getElementById('reset-demo-data-btn').addEventListener('click', () => {
      if (!window.confirm('Restore default demo jewellery and records? Your owner passcode and security log will be preserved.')) {
        return;
      }
      const keepUser = state.currentUser;
      state = createSeedState();
      state.currentUser = keepUser;
      saveState();
      renderAdminPortal();
      renderCatalog();
      mutateCloud('reset_demo_data', { seed: getSharedSnapshot(state) });
      showToast('Restored default demo records (synced live).');
    });

    window.addEventListener('hashchange', () => {
      if (window.location.hash === '#admin' && ui.portal !== 'admin') {
        openAdminEntry();
      }
    });
  }

  function initLuxuryMotion() {
    const curtain = document.getElementById('lux-curtain');
    if (curtain) {
      let seen = false;
      try {
        seen = sessionStorage.getItem('tdw_curtain_seen_v1') === '1';
      } catch {}
      if (seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        curtain.classList.add('dismissed');
      } else {
        try {
          sessionStorage.setItem('tdw_curtain_seen_v1', '1');
        } catch {}
        setTimeout(() => {
          curtain.classList.add('fade-out');
          setTimeout(() => curtain.classList.add('dismissed'), 520);
        }, 760);
      }
    }

    const revealEls = document.querySelectorAll('.lux-reveal');
    if (revealEls.length) {
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                io.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
        );
        revealEls.forEach((el) => io.observe(el));
        // Safety fallback so nothing ever stays obscured
        setTimeout(() => revealEls.forEach((el) => el.classList.add('in-view')), 1400);
      } else {
        revealEls.forEach((el) => el.classList.add('in-view'));
      }
    }
  }

  /* Minimalist Glassmorphism Specular Reflection & Gentle Micro-Tilt */
  function initUniqueSignatureMotion() {
    const fill = document.getElementById('lux-scroll-fill');
    if (fill) {
      const updateScroll = () => {
        const doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - window.innerHeight);
        const pct = Math.max(0, Math.min(100, (window.scrollY / max) * 100));
        fill.style.width = `${pct.toFixed(2)}%`;
      };
      window.addEventListener('scroll', updateScroll, { passive: true });
      updateScroll();
    }

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

    let activeTiltCard = null;
    if (isFinePointer && !reducedMotion) {
      document.addEventListener('pointermove', (e) => {
        const card = e.target && e.target.closest ? e.target.closest('.product-card, .lux-triptych-card, .ig-tile') : null;
        if (activeTiltCard && activeTiltCard !== card) {
          activeTiltCard.style.setProperty('--rx', '0deg');
          activeTiltCard.style.setProperty('--ry', '0deg');
          activeTiltCard = null;
        }
        if (card) {
          const r = card.getBoundingClientRect();
          if (r.width && r.height) {
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
            card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
            card.style.setProperty('--rx', `${((0.5 - py) * 2.6).toFixed(2)}deg`);
            card.style.setProperty('--ry', `${((px - 0.5) * 2.6).toFixed(2)}deg`);
            activeTiltCard = card;
          }
        }
      }, { passive: true });
    }
  }

  /* ---------- Init ---------- */
  function init() {
    hydrateStaticMedia();
    initLuxuryMotion();
    initUniqueSignatureMotion();
    updateAuthUI();
    updateHeaderCounters();
    renderStyleFilterBar();
    renderCatalog();
    try {
      bindGlobalEvents();
    } catch (err) {
      console.error('Event binding error:', err);
    }
    startAdminIdleGuard();
    if (window.location.hash === '#admin') {
      openAdminEntry();
    }
    // Pull live cloud truth immediately on load & keep synced across phone and desktop
    syncFromCloud({ silent: true });
    startCloudPolling();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
