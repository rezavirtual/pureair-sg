/**
 * AURA Long-Tail Singapore Buyer Guide Generator (18 -> 36 Guides)
 * Generates 3 high-intent, Singapore-localized comparison HTML guides per store
 * using real verified products from each store's data/products-seed.json,
 * complete with Article + FAQPage JSON-LD, Open Graph, Comparison Table,
 * direct tag=pettechsg-22 Amazon.sg CTAs, sitemap.xml registration, and
 * homepage internal-link strip.
 */

const fs = require('fs');
const path = require('path');

const TAG = 'pettechsg-22';

const STORES_CONFIG = [
  {
    id: 'air',
    name: 'PureAir SG',
    label: 'PureAir SG (Dehumidifiers)',
    dir: 'C:\\AI\\PureAir-SG',
    domain: 'https://air.auraequip.com',
    accent: '#0284c7',
    guides: [
      {
        slug: 'best-dehumidifier-hdb-bomb-shelter-storeroom-singapore',
        title: 'Best Dehumidifier for HDB Bomb Shelter & Storeroom in Singapore (2026)',
        metaDesc: 'Stop musty smells and mold inside windowless HDB bomb shelters and BTO wardrobes. Compare non-electric absorbers vs compact compressor dehumidifiers on Amazon.sg.',
        eyebrow: 'HDB & BTO Mold Defense • Singapore Guide',
        h1: 'Best Dehumidifier for HDB Bomb Shelter & Storeroom (Singapore 2026)',
        intro: 'Windowless HDB household shelters and built-in BTO wardrobes regularly exceed 85% relative humidity during Singapore monsoon seasons. Here is the exact hardware breakdown that prevents leather, luggage, and cardboard mold without spiking your SP Group electricity bill.',
        verdict: 'For closed wardrobes and bomb shelters without a power socket, start with the Rubson AERO 360° non-electric absorber (S$25.96). For storerooms with a power point or severe dampness, run a compact dehumidifier overnight to keep RH safely under 55%.',
        bullets: [
          'Target 50%–55% relative humidity inside storerooms to stop mold spores from germinating.',
          'Avoid disposable charcoal tubs in large shelters — refillable aerodynamic absorbers or electric dehumidifiers cost less per year.',
          'Always verify auto shut-off and washable filters for low-maintenance tropical operation.'
        ],
        faqs: [
          { q: 'Can I put an electric dehumidifier inside an HDB bomb shelter?', a: 'Yes, if you have a safe power extension or keep the shelter door slightly ajar for airflow. For completely sealed shelters with no power point, use a non-electric aerodynamic moisture absorber like the Rubson AERO 360°.' },
          { q: 'What humidity level prevents wardrobe mold in Singapore?', a: 'Keeping indoor relative humidity between 45% and 55% stops mold and dust mites effectively in Singapore tropical flats.' },
          { q: 'How often do I need to empty a storeroom dehumidifier?', a: 'Compact dehumidifiers typically need emptying every 2–4 days in Singapore, while 12L compressor units run 8–12 hours per tank in bedrooms.' }
        ]
      },
      {
        slug: 'compressor-vs-peltier-dehumidifier-singapore-hdb-guide',
        title: 'Compressor vs Peltier Dehumidifier for Singapore HDB Flats (2026 Guide)',
        metaDesc: 'Should you buy a cheap S$60 Peltier dehumidifier or a 12L compressor unit in Singapore? Real extraction math, SP electricity cost, and best Amazon.sg picks.',
        eyebrow: 'Climate Tech Comparison • Singapore 2026',
        h1: 'Compressor vs Peltier Dehumidifier: Which Actually Works in Singapore HDBs?',
        intro: 'Many Singapore homeowners buy a S$50 mini Peltier dehumidifier hoping to dry indoor laundry or cool down a humid master bedroom — only to collect half a cup of water after 24 hours. Here is the honest engineering difference so you buy the right unit once.',
        verdict: 'Use mini Peltier or non-electric units strictly for tiny enclosed spaces (wardrobes, shoe cabinets, under-sink). For bedrooms, living rooms, or drying HDB laundry indoors, only a compressor dehumidifier (10L–12L/day) delivers real results.',
        bullets: [
          'Peltier (thermoelectric) units extract 250ml–500ml/day — quiet and low-wattage, ideal only for <5 sqm closets.',
          'Compressor units extract 10L–12L/day in Singapore 28°C–32°C ambient heat — fast enough to dry a full rack of laundry overnight.',
          'Pair a compressor dehumidifier with a laser PM2.5 air monitor or HEPA purifier for complete indoor air control.'
        ],
        faqs: [
          { q: 'Why is my mini dehumidifier barely collecting water in Singapore?', a: 'Mini Peltier units have very small cooling plates and max out around 300ml/day. In a 12 sqm HDB bedroom, moisture enters faster than a Peltier unit can extract it.' },
          { q: 'Do compressor dehumidifiers raise room temperature?', a: 'Slightly (by 1–2°C), which actually helps dry indoor laundry faster. Run it in an empty room or with a fan before bedtime.' },
          { q: 'Are Amazon.sg dehumidifiers compatible with Singapore 230V sockets?', a: 'Always check the product specs for 220–240V / UK 3-pin compatibility — our curated PureAir SG picks highlight SG-ready models.' }
        ]
      },
      {
        slug: 'best-h13-hepa-air-purifier-haze-allergies-singapore',
        title: 'Best H13 True HEPA Air Purifier for Singapore Haze & Allergies (2026)',
        metaDesc: 'Compare top H13 True HEPA air purifiers on Amazon.sg for Singapore PSI haze, dust mites, pet dander, and HDB bedroom sleep-mode noise levels.',
        eyebrow: 'Clean Air & Haze Readiness • Singapore',
        h1: 'Best H13 True HEPA Air Purifier for Haze & Sinus Allergies in Singapore',
        intro: 'Between seasonal transboundary haze, BTO renovation dust, and year-round dust mite allergies, a medical-grade H13 True HEPA purifier with activated carbon is essential for Singapore bedrooms. We compared CADR ratings, sleep-mode decibels, and replacement filter availability on Amazon.sg.',
        verdict: 'The Smart Auto PM2.5 Medical-Grade HEPA Air Purifier (S$135.94) and AromaRoom Smart Air Purifier (S$116.17) lead for HDB master bedrooms thanks to real-time PM2.5 laser sensors, quiet 22dB sleep modes, and True H13 HEPA filtration on Amazon.sg.',
        bullets: [
          'Insist on True H13 HEPA (captures 99.97% of 0.3-micron PM2.5 haze particles) plus an activated carbon layer for smoke odors.',
          'Check sleep-mode noise: anything under 25dB lets light sleepers run it all night in air-conditioned HDB bedrooms.',
          'Verify replacement filter pricing on Amazon.sg before buying so ongoing maintenance stays affordable.'
        ],
        faqs: [
          { q: 'What CADR rating do I need for an HDB bedroom?', a: 'For a standard 12–18 sqm HDB bedroom, a CADR of 180–240 m³/h refreshes the entire room air 4 to 5 times per hour.' },
          { q: 'Does an H13 HEPA purifier remove haze smell?', a: 'HEPA captures the fine PM2.5 ash particles, while the activated carbon stage absorbs the burnt-smoke odor. Always choose a purifier with both.' },
          { q: 'How often should I replace HEPA filters in Singapore?', a: 'Every 6 to 8 months under normal daily use, or sooner after heavy haze episodes or nearby BTO construction.' }
        ]
      }
    ]
  },
  {
    id: 'ergo',
    name: 'ErgoDesk SG',
    label: 'ErgoDesk SG (WFH)',
    dir: 'C:\\AI\\ErgoDesk-SG',
    domain: 'https://ergo.auraequip.com',
    accent: '#0f766e',
    guides: [
      {
        slug: 'huanuo-vs-prism-monitor-arm-singapore-comparison',
        title: 'HUANUO vs Prism+ Monitor Arm Singapore Comparison (2026 WFH Review)',
        metaDesc: 'Comparing HUANUO gas-spring monitor arms on Amazon.sg vs local showroom brands in Singapore. Load capacity, VESA fit, SGD price, and BTO desk clamp test.',
        eyebrow: 'WFH Hardware Head-to-Head • Singapore',
        h1: 'HUANUO vs Prism+ Monitor Arm: Best Value for Singapore WFH Desks (2026)',
        intro: 'Upgrading to a gas-spring monitor arm instantly reclaims 40% of your BTO desk space and eliminates neck pain. Before paying S$120+ at local showrooms, see how verified in-stock HUANUO mounts on Amazon.sg compare on build quality, VESA fit, and SGD value.',
        verdict: 'For single 24"–32" monitors (Dell, Prism+, LG, ASUS), the MSI MAG MT101G Gas-Spring Arm (S$88.29) delivers smooth one-hand articulation for far less. If you want dual-screen flexibility, the HUANUO Dual Gas-Spring Monitor Arm (S$94.29) or Suptek Heavy-Duty Mount Stand (S$40.37) offers unbeatable value.',
        bullets: [
          'Check monitor weight without stand: HUANUO FlowLift supports 2kg–9kg (fits nearly all 24"–32" flat & curved monitors).',
          'Both C-clamp and grommet bases are included — fits IKEA Linnmon/Lagkapten, Omnidesk, and standard HDB study desks.',
          'Universal 75x75mm and 100x100mm VESA plates work seamlessly with Prism+, Dell UltraSharp, LG, and ASUS displays.'
        ],
        faqs: [
          { q: 'Will a HUANUO monitor arm fit my Prism+ monitor?', a: 'Yes — Prism+ monitors with standard 75x75mm or 100x100mm VESA mounting holes attach directly to HUANUO gas-spring arms.' },
          { q: 'Can I clamp a monitor arm onto an IKEA or BTO study desk?', a: 'Yes, HUANUO clamps fit tabletops from 1cm to 9.5cm thick. On hollow honeycomb desks, place a small wooden reinforcement plate under the clamp.' },
          { q: 'Can the dual gas-spring arm hold two 27-inch monitors?', a: 'Yes, the HUANUO Dual Gas-Spring Monitor Arm (B07ZNGT8K4) supports dual 13"–32" displays up to 9kg per arm on BTO study desks.' }
        ]
      },
      {
        slug: 'best-wfh-ergonomic-desk-setup-under-150-singapore',
        title: 'Best WFH Ergonomic Desk Upgrade Under S$150 in Singapore (2026)',
        metaDesc: 'Transform your HDB home office for under S$150 SGD on Amazon.sg. Compare monitor arms, vented laptop trays, and vertical ergonomic mice with Prime delivery.',
        eyebrow: 'Budget Ergonomics • Under S$150 SGD',
        h1: 'Best WFH Ergonomic Desk Setup Upgrades Under S$150 in Singapore',
        intro: 'You do not need to spend S$1,500 on a flagship showroom desk and chair to fix neck, shoulder, and wrist pain. These high-impact under-S$150 upgrades on Amazon.sg solve 80% of WFH posture issues on day one.',
        verdict: 'Combine the Suptek Heavy-Duty Desk Monitor Mount Stand (S$40.37) with the Logitech Lift Vertical Ergonomic Mouse (S$89.09) for a complete eye-level + neutral-wrist setup at S$129.46 total.',
        bullets: [
          'Elevate screens so the top third of your monitor sits at natural eye level — eliminates tech-neck immediately.',
          'Switch to a 57° vertical mouse (Logitech Lift or MX Vertical) to relieve forearm pronation during 8-hour workdays.',
          'All featured picks are verified in-stock on Amazon.sg with fast local Singapore doorstep delivery.'
        ],
        faqs: [
          { q: 'What is the single best ergonomic upgrade under S$45?', a: 'A heavy-duty monitor desk mount (like the Suptek B0CPHRH6QL at S$40.37) — it fixes screen height and frees up half your desk instantly.' },
          { q: 'Should I choose Logitech Lift or MX Vertical for Asian hand sizes?', a: 'Logitech Lift is sculpted for small-to-medium hands (under 19cm), while MX Vertical suits medium-to-large hands.' },
          { q: 'Are these available with Amazon.sg Prime shipping?', a: 'Yes, all featured ErgoDesk SG picks link directly to live Amazon.sg listings with Prime eligibility.' }
        ]
      },
      {
        slug: 'standing-desk-vs-monitor-arm-small-hdb-bedroom-singapore',
        title: 'Standing Desk vs Monitor Arm for Small HDB Bedrooms (Singapore 2026)',
        metaDesc: 'Tight 3-room or 4-room BTO bedroom? Compare compact 100cm-120cm electric standing desks vs space-saving monitor arms on Amazon.sg.',
        eyebrow: 'Compact BTO Space Planning • Singapore',
        h1: 'Standing Desk vs Monitor Arm for Small HDB & BTO Bedrooms',
        intro: 'Most Singapore BTO common bedrooms leave only 100cm to 120cm of wall clearance between the bed and wardrobe. Here is how to decide whether to upgrade your desk frame first or mount your screens.',
        verdict: 'If you already have a sturdy desk, start with a monitor mount (S$40–S$94) to reclaim surface depth. If your current desk is fixed too high or you sit 9+ hours daily, a compact 100×60cm or 120×60cm electric standing desk (S$112–S$189) transforms daily energy.',
        bullets: [
          'Measure doorway and bed-clearance carefully: 100×60cm fits tight 3-room HDBs; 120×60cm is the sweet spot for 4-room BTOs.',
          'Choose quiet single/dual motors (<50dB) so height changes do not disturb family members at night.',
          'Always pair a standing desk with a breathable mesh chair — PU leather peels rapidly in Singapore humidity.'
        ],
        faqs: [
          { q: 'What standing desk size fits a typical BTO common bedroom?', a: '120cm x 60cm is the most popular BTO fit; 100cm x 60cm works best in tighter bedrooms with queen beds.' },
          { q: 'Do Amazon.sg electric standing desks support Singapore 230V power?', a: 'Yes, the featured ErGear and Kingant desks use 100–240V universal or 230V SG-ready power adapters.' },
          { q: 'Can I clamp a monitor arm onto a motorized standing desk?', a: 'Yes — just ensure total monitor + arm + laptop weight stays well below the desk motor capacity (typically 70–80kg).' }
        ]
      }
    ]
  },
  {
    id: 'pet',
    name: 'PetTech SG',
    label: 'PetTech SG (Smart Pets)',
    dir: 'C:\\AI\\Amazon',
    domain: 'https://pet.auraequip.com',
    accent: '#2563eb',
    guides: [
      {
        slug: 'best-automatic-cat-feeder-singapore-humidity-ant-proof',
        title: 'Best Automatic Cat Feeder for Singapore Humidity & Ant Protection (2026)',
        metaDesc: 'Keep dry kibble crisp and ant-free in Singapore 85% humidity. Compare PETLIBRO WiFi & 1080p camera automatic pet feeders on Amazon.sg.',
        eyebrow: 'Singapore Pet Care • Humidity-Proof Feeders',
        h1: 'Best Automatic Cat Feeder for Singapore Humidity & Ant Defense (2026)',
        intro: 'In Singapore tropical flats, standard pet feeders turn dry kibble soggy within days and attract trails of household ants. Here is what to look for — triple-seal desiccant lids, stainless steel bowls, and dual battery backup — with verified Amazon.sg picks.',
        verdict: 'The PETLIBRO 5G WiFi Automatic Feeder and 1080p Camera Feeder lead for Singapore cat & small-dog parents thanks to sealed desiccant rotor chambers, stainless steel feeding trays, and mobile feeding alerts.',
        bullets: [
          'Sealed rotor + replaceable desiccant pack locks out 85% SG humidity and keeps kibble crunchy.',
          'Food-grade SUS304 stainless steel bowls resist bacteria and prevent feline chin acne.',
          'Dual power (USB + backup batteries) keeps meals running even during an HDB circuit-breaker trip.'
        ],
        faqs: [
          { q: 'How do I stop ants from climbing into an automatic cat feeder in Singapore?', a: 'Place the feeder inside a shallow water-moat tray or on a food-grade silicone ant-moat mat, and choose a sealed-rotor feeder like PETLIBRO.' },
          { q: 'Is 1080p camera monitoring worth the extra cost?', a: 'Yes if you travel for weekend JB/regional trips or work long office hours — you can verify both portion dispensing and your pet eating live.' },
          { q: 'How often should I replace the desiccant bag in Singapore?', a: 'Every 2 to 4 weeks during rainy monsoon months to keep dry kibble completely fresh.' }
        ]
      },
      {
        slug: 'stainless-steel-vs-plastic-pet-water-fountain-singapore',
        title: 'Stainless Steel vs Plastic Pet Water Fountain in Singapore (2026 Vet Guide)',
        metaDesc: 'Why plastic pet fountains grow slimy biofilm in Singapore heat and how SUS304 stainless steel fountains like Tomxcute 3.2L solve cat chin acne.',
        eyebrow: 'Hydration & Hygiene • Singapore Climate',
        h1: 'Stainless Steel vs Plastic Pet Water Fountain: Why Material Matters in Singapore',
        intro: 'Cats and dogs in Singapore need constant fresh water to prevent urinary and kidney issues — yet warm 30°C indoor air turns plastic water fountains slimy in 48 hours. Switching to SUS304 stainless steel solves both hygiene and chin acne.',
        verdict: 'The Tomxcute 3.2L SUS304 Stainless Steel Smart Pet Fountain (S$51.52 on Amazon.sg) is our #1 pick under S$55: dishwasher-safe, ultra-quiet, and built for Singapore tropical hygiene.',
        bullets: [
          'Micro-scratches in plastic bowls harbor biofilm bacteria that trigger feline chin acne; SUS304 stainless steel stays non-porous.',
          'Stainless steel naturally keeps drinking water slightly cooler in non-aircon HDB living rooms.',
          'Multi-stage activated carbon + sponge filters trap fur and chlorine odor for sweeter-tasting water.'
        ],
        faqs: [
          { q: 'How often should I wash a stainless steel pet fountain in Singapore?', a: 'Rinse and wipe the stainless tray every 3–4 days and deep-clean the pump every 2 weeks.' },
          { q: 'Is the Tomxcute 3.2L fountain loud at night?', a: 'No — its low-voltage submerged pump runs whisper-quiet under 30dB, safe for studio condos and bedrooms.' },
          { q: 'Will my cat actually drink more from a fountain?', a: 'Most cats instinctively prefer moving oxygenated water over stagnant bowls, improving daily hydration noticeably.' }
        ]
      },
      {
        slug: 'best-gps-pet-tracker-singapore-dogs-cats-no-monthly-fee',
        title: 'Best GPS Pet Tracker Singapore for Dogs & Cats (Subscription vs No-Fee 2026)',
        metaDesc: 'Compare live 4G GPS dog/cat trackers (Tractive, Pawfit) vs no-monthly-fee Bluetooth collar tags (Tile Mate S$36) on Amazon.sg for Singapore parks.',
        eyebrow: 'Pet Safety & Tracking • Singapore 2026',
        h1: 'Best GPS Pet Tracker in Singapore: Live 4G vs No-Monthly-Fee Tags',
        intro: 'Whether your dog runs off-leash at East Coast Park or your indoor cat slips out an HDB corridor door, choosing the right collar tracker depends on whether you need live island-wide 4G GPS or a lightweight no-fee Bluetooth finder.',
        verdict: 'For zero monthly fees in dense HDB/condo estates, clip on a Tile by Life360 Mate (S$36.23). For true real-time live GPS tracking anywhere in Singapore with virtual fence alerts, choose Tractive Smart GPS or Pawfit Lite 4G.',
        bullets: [
          'Bluetooth finders (Tile Mate) have zero monthly subscription and weigh under 15g — ideal for indoor cats and tight budgets.',
          'Live 4G GPS trackers (Tractive / Pawfit) offer real-time pinpoint maps, escape alerts, and activity/sleep health monitoring.',
          'Look for IPX7/IP68 waterproof ratings to survive sudden Singapore afternoon downpours.'
        ],
        faqs: [
          { q: 'Do Tractive and Pawfit 4G GPS trackers work in Singapore?', a: 'Yes — both use multi-network global cellular roaming that connects to Singapore 4G/LTE networks island-wide.' },
          { q: 'Which tracker is best with zero monthly subscription fee?', a: 'Tile by Life360 Mate (S$36.23 on Amazon.sg) requires no monthly fee and uses the Life360/Tile crowd network.' },
          { q: 'Are GPS trackers too heavy for cats?', a: 'Choose dedicated cat models like Tractive Smart Cat GPS or ultra-light Bluetooth tags under 35g.' }
        ]
      }
    ]
  },
  {
    id: 'brew',
    name: 'BrewTech SG',
    label: 'BrewTech SG (Coffee)',
    dir: 'C:\\AI\\BrewTech-SG',
    domain: 'https://brew.auraequip.com',
    accent: '#92400e',
    guides: [
      {
        slug: 'compact-espresso-machine-small-hdb-kitchen-singapore',
        title: 'Best Compact Espresso Machine for Small HDB & BTO Kitchens (Singapore 2026)',
        metaDesc: 'Limited BTO countertop space? Compare slim 20-bar espresso machines & capsule milk systems on Amazon.sg that fit Singapore HDB kitchens.',
        eyebrow: 'Home Barista • BTO Countertop Fit',
        h1: 'Best Compact Espresso Machine for Small HDB & BTO Kitchens (2026)',
        intro: 'Modern Singapore BTO kitchens rarely have room for a 45cm commercial dual-boiler machine. The good news: today’s slim 20-bar espresso machines and one-touch milk systems deliver rich crema and velvety microfoam in under 20cm of counter width.',
        verdict: 'For hands-on cafe quality with PID temperature stability, choose a slim 20-bar stainless espresso machine with steam wand. For 60-second zero-cleanup weekday lattes, the De’Longhi Nespresso Lattissima One is hard to beat.',
        bullets: [
          'Measure both counter depth and overhead cabinet clearance before ordering (keep at least 35cm vertical space for water tank refills).',
          '20-bar pumps with PID temperature control prevent sour under-extracted shots.',
          'Pair with a compact conical burr grinder or 4-in-1 milk frother for instant cafe upgrades.'
        ],
        faqs: [
          { q: 'How much counter space do I need for a home espresso setup in an HDB?', a: 'A slim 15–22cm wide machine plus a small portable burr grinder fits comfortably in a 40cm coffee corner.' },
          { q: 'Should I get a manual portafilter machine or capsule machine?', a: 'Manual 20-bar machines give fresher taste and lower cost per cup (~S$0.40/shot); capsule machines win on 1-minute convenience.' },
          { q: 'Do I need filtered water in Singapore for espresso machines?', a: 'Singapore PUB tap water is soft and safe, though a simple pitcher filter further reduces scale buildup over time.' }
        ]
      },
      {
        slug: 'electric-burr-grinder-vs-hand-grinder-singapore-home-barista',
        title: 'Electric Burr Grinder vs Hand Grinder for Singapore Home Baristas (2026)',
        metaDesc: 'Compare USB-C portable electric conical burr grinders (from S$52) vs manual hand grinders on Amazon.sg for espresso, pour-over, and kopi.',
        eyebrow: 'Coffee Gear Guide • Singapore 2026',
        h1: 'Electric Conical Burr Grinder vs Hand Grinder: Which Should You Buy?',
        intro: 'Upgrading from pre-ground coffee to freshly ground beans is the single biggest taste jump you can make at home. Here is how compact USB-C electric conical burr grinders compare against manual hand grinders for Singapore mornings.',
        verdict: 'If you brew daily before work (especially espresso or two cups at once), an electric conical burr grinder like the Emojoy Precision Conical Burr Grinder (S$95.54 on Amazon.sg) saves 3 minutes every morning with uniform grind consistency, while a 40-setting CNC manual burr grinder (S$32.14) wins for ultra-quiet portability.',
        bullets: [
          'Conical steel/ceramic burrs crush beans evenly — avoid cheap blade grinders that create bitter dust and sour chunks.',
          'USB-C rechargeable portable burr grinders work on tiny BTO counters, office pantries, and camping trips.',
          'Fine step adjustments let you dial in both espresso and V60 pour-over cleanly.'
        ],
        faqs: [
          { q: 'Why is a burr grinder better than a blade grinder?', a: 'Burr grinders produce uniform particle sizes for balanced extraction; blade grinders chop unevenly, causing bitter/sour flavors.' },
          { q: 'Is a manual or electric burr grinder quieter in an early-morning HDB flat?', a: 'A CNC manual stainless steel burr grinder (S$32.14) is nearly silent for 6:30am brews, while a compact electric conical burr grinder runs quietly behind closed kitchen doors.' },
          { q: 'How often should I clean my coffee burr grinder?', a: 'Brush out loose coffee oils once a week so Singapore humidity does not clump retained grounds.' }
        ]
      },
      {
        slug: 'kopitiam-iced-latte-vs-home-espresso-cost-singapore',
        title: 'CBD Iced Latte vs Home Espresso Cost Calculator in Singapore (2026)',
        metaDesc: 'Spending S$6.50 daily on Singapore cafe lattes? See the real 12-month SGD savings math of switching to a home espresso machine or milk frother.',
        eyebrow: 'Smart Spending • Singapore Coffee Math',
        h1: 'S$6.50 CBD Iced Latte vs Home Espresso: Real 1-Year Cost Breakdown (SG)',
        intro: 'One specialty iced latte per workday in Singapore (S$6.50 × 22 days) quietly costs S$143/month — or S$1,716 every year. Even after buying specialty local roast beans and oat/fresh milk, a home barista setup pays for itself in months.',
        verdict: 'A home iced latte costs roughly S$1.10/cup (S$0.50 beans + S$0.60 milk). A S$82–S$145 starter setup (manual or electric burr grinder + 4-in-1 frother) pays back in ~4 weeks; a full S$480–S$580 espresso machine pays back in ~4.5 months.',
        bullets: [
          'Annual CBD Cafe Cost (1 cup/workday): ~S$1,716/year.',
          'Annual Home Barista Cost (specialty beans + milk): ~S$290/year — saving over S$1,400/year.',
          'Start small with a S$50 4-in-1 warm/cold milk frother + S$32–S$95 conical burr grinder, or jump straight to a 20-bar machine.'
        ],
        faqs: [
          { q: 'How much does a home-made iced latte cost in Singapore?', a: 'Using S$18/250g specialty beans (18g per double shot = S$1.30) or S$10/250g everyday roast (S$0.72) plus milk puts most home lattes at S$1.10–S$1.80.' },
          { q: 'Can an electric milk frother make cold foam for iced lattes?', a: 'Yes — 4-in-1 automatic frothers include a dedicated cold-foam setting for café-style iced lattes in 90 seconds.' },
          { q: 'What is the fastest payback home coffee upgrade?', a: 'A S$32 CNC manual burr grinder + S$50 milk frother pays for itself in less than 3 weeks of skipped cafe runs.' }
        ]
      }
    ]
  },
  {
    id: 'camp',
    name: 'CampTech SG',
    label: 'CampTech SG (Outdoor)',
    dir: 'C:\\AI\\CampTech-SG',
    domain: 'https://camp.auraequip.com',
    accent: '#15803d',
    guides: [
      {
        slug: 'best-waterproof-tent-pulau-ubin-east-coast-park-singapore',
        title: 'Best Waterproof Tent for Pulau Ubin & East Coast Park Singapore (2026)',
        metaDesc: 'Survive sudden Singapore tropical squalls at East Coast Park or Pulau Ubin. Compare waterproof hydrostatic-head tents & ventilation picks on Amazon.sg.',
        eyebrow: 'NParks Camping • Tropical Waterproofing',
        h1: 'Best Waterproof Tent for East Coast Park & Pulau Ubin Camping (2026)',
        intro: 'Camping at East Coast Park Area D/G or Pulau Ubin Jelutong means two extreme challenges: 31°C humid nights and sudden torrential Sumatra squalls. Your tent needs both high-flow mesh ventilation and a full-coverage waterproof rainfly.',
        verdict: 'Look for a minimum 2000mm–3000mm waterproof rainfly with taped seams, bathtub floor, and dual mesh doors for coastal cross-breeze. Pair with a lightweight groundsheet for wet grass.',
        bullets: [
          'Always apply for a free NParks camping permit before pitching at East Coast Park, Pasir Ris Park, or West Coast Park.',
          'Full-length rainfly + sealed floor corners prevent puddle seepage during sudden 3am SG thunderstorms.',
          'Large dual-mesh panels let sea breeze flow through so the tent interior does not turn into a sauna.'
        ],
        faqs: [
          { q: 'Do I need a permit to camp at East Coast Park?', a: 'Yes — Singapore residents can apply for a free NParks camping permit online or at AXS kiosks before camping.' },
          { q: 'What waterproof rating is needed for Singapore rain?', a: 'Aim for at least 2000mm hydrostatic head on the rainfly and a tub-style polyethylene or coated polyester floor.' },
          { q: 'How do I keep a tent cool in Singapore?', a: 'Pitch under shade facing the sea breeze, open all mesh vents, and bring a rechargeable portable camping fan.' }
        ]
      },
      {
        slug: 'budget-camping-starter-kit-under-200-singapore',
        title: 'Budget Singapore Camping Starter Kit Under S$200 (2026 Amazon.sg Checklist)',
        metaDesc: 'Build a complete Singapore weekend camping kit for East Coast Park or Malaysia glamping under S$200 SGD on Amazon.sg.',
        eyebrow: 'Beginner Checklist • Under S$200 SGD',
        h1: 'Complete Singapore Camping Starter Kit Under S$200 (Amazon.sg Guide)',
        intro: 'New to camping in Singapore? You do not need to spend S$800 on expedition gear for an East Coast Park overnighter or Desaru road trip. Here are the high-value essentials under S$200 that last for years.',
        verdict: 'Focus your first S$200 on four core items: a ventilated waterproof tent, compact camp kettle/cookware (like the Camping Moon 1.5L stainless kettle at S$64.81), hydration pack/lighting, and a reliable insulated sleeping pad.',
        bullets: [
          'Skip heavy winter sleeping bags — a breathable liner or light travel blanket is all you need in 26°C Singapore nights.',
          'Stainless steel camp kettles and multi-tools double as home emergency prep gear.',
          'All CampTech SG picks ship fast via Amazon.sg before your weekend trip.'
        ],
        faqs: [
          { q: 'Can I cook with a camping stove at East Coast Park?', a: 'Open fires are prohibited, and cooking is only allowed in designated BBQ pit areas; compact camp kettles work great for boiling water at permitted zones.' },
          { q: 'What is the most overlooked item for first-time SG campers?', a: 'A waterproof groundsheet (footprint) under the tent and strong mosquito repellent for Pulau Ubin.' },
          { q: 'Is Amazon.sg cheaper than specialty outdoor malls in Singapore?', a: 'Often 20%–35% cheaper on brands like Camping Moon, Renogy, and ultralight hydration vests, with Prime doorstep delivery.' }
        ]
      },
      {
        slug: 'portable-power-station-vs-powerbank-singapore-camping',
        title: 'Portable Power Station vs Power Bank for Singapore Camping & Vanlife (2026)',
        metaDesc: 'Comparing 1800W portable inverter power stations & 200W foldable solar panels vs high-capacity power banks for SG/Malaysia road trips.',
        eyebrow: 'Off-Grid Power • SG & Malaysia Trips',
        h1: 'Portable Power Station vs Power Bank: What Do You Need for SG & MY Camping?',
        intro: 'Running portable fans, mini coolers, laptops, or CPAP machines during an East Coast Park overnighter or Malaysia overland trip requires more than a phone power bank. Here is how to size your off-grid power setup.',
        verdict: 'For phone + headlamp charging on 1-night Pulau Ubin trips, a 20,000mAh power bank suffices. For family car-camping, portable fans, induction cookers, or backup HDB power, pair a portable inverter station (like the RYOBI 40V 1800W) with a foldable 200W Renogy solar panel.',
        bullets: [
          'AC inverter stations power standard 3-pin fans, laptops, projectors, and small appliances cleanly.',
          'Foldable monocrystalline solar panels (160W–200W) recharge stations rapidly under Singapore equatorial sunlight.',
          'Check airline lithium watt-hour limits (100Wh max) if flying — larger stations are strictly for car camping & home backup.'
        ],
        faqs: [
          { q: 'How long will a portable power station run a camping fan in Singapore?', a: 'A 300Wh–500Wh station runs a typical 15W–25W portable fan continuously for 12 to 24+ hours.' },
          { q: 'Do foldable solar panels work well in Singapore weather?', a: 'Yes — high-efficiency monocrystalline panels like Renogy 200W harvest strong charge even in partly cloudy tropical skies.' },
          { q: 'Can I use a portable power station as HDB home backup?', a: 'Yes — silent, fume-free battery inverters are completely safe for indoor apartment backup during power trips.' }
        ]
      }
    ]
  },
  {
    id: 'glow',
    name: 'GlowDevice SG',
    label: 'GlowDevice SG (Beauty)',
    dir: 'C:\\AI\\GlowDevice-SG',
    domain: 'https://glow.auraequip.com',
    accent: '#be185d',
    guides: [
      {
        slug: 'sapphire-ipl-hair-removal-vs-singapore-salon-cost-comparison',
        title: 'Sapphire IPL Hair Removal vs Singapore Salon Cost Comparison (2026)',
        metaDesc: 'Comparing S$1,200+ Orchard/Bugis IPL salon packages vs at-home sapphire ice-cooling IPL handsets on Amazon.sg. Pain level, timeline, and SGD savings.',
        eyebrow: 'Smart Beauty ROI • Singapore 2026',
        h1: 'At-Home Sapphire IPL vs Singapore Salon Packages: Real Cost & Pain Comparison',
        intro: 'Full-body or multi-area IPL/SHR packages at Singapore aesthetic clinics easily run S$1,200 to S$3,000+ — plus monthly MRT commutes and hard-selling. Modern sapphire ice-cooling IPL handsets deliver clinic-grade comfort at home for a fraction of the price.',
        verdict: 'A sapphire ice-cooling IPL handset (under S$285 on Amazon.sg) cools the skin contact window to ~10°C during each flash, eliminating the rubber-band sting while saving S$1,000+ over 12 months.',
        bullets: [
          'Sapphire crystal cooling chills the skin surface on contact — essential for sensitive underarms and bikini lines.',
          'Consistent 2x/week sessions for the first 4–6 weeks typically deliver visible hair reduction.',
          'Zero hard-sell packages, total privacy at home, and 15-day Amazon.sg return protection.'
        ],
        faqs: [
          { q: 'Does sapphire ice-cooling IPL really hurt less?', a: 'Yes — cooling the epidermis right as the light pulse fires dramatically reduces heat sensation compared to non-cooled IPL handsets.' },
          { q: 'How long until I see results with at-home IPL?', a: 'Most users notice slower regrowth after 3–4 weeks and significant thinning by weeks 8–12 with regular use.' },
          { q: 'Is IPL safe for Southeast Asian / medium skin tones?', a: 'Check the handset skin-tone sensor chart; modern IPL devices include built-in skin sensors that automatically calibrate energy safely.' }
        ]
      },
      {
        slug: 'led-red-light-therapy-mask-singapore-humid-skin-guide',
        title: 'Best LED Red Light Therapy Mask for Singapore Humid Skin (2026 Guide)',
        metaDesc: 'Compare wireless red (630nm) and near-infrared (830nm) LED face masks on Amazon.sg for acne, oil control, and collagen support in Singapore humidity.',
        eyebrow: 'Clinical Skincare Tech • Singapore',
        h1: 'LED Red & Blue Light Therapy Masks for Singapore Humid Climate Skin',
        intro: 'Singapore heat, UV exposure, and constant transitions between 32°C outdoors and dry office aircon stress skin barriers daily. Medical-grade multi-wavelength LED masks target both humidity-induced breakouts (blue light) and collagen/redness (red + near-infrared).',
        verdict: 'Choose a lightweight, wireless silicone or contoured LED mask with verified 630nm red + 415nm blue wavelengths so you actually wear it 10 minutes per evening while relaxing.',
        bullets: [
          'Red (630nm) + Near-Infrared (830nm) support collagen elasticity and calm post-sun redness.',
          'Blue (415nm) targets acne-causing bacteria common in humid tropical T-zones.',
          'Wireless rechargeable designs wipe clean in 10 seconds — crucial for hygiene in SG humidity.'
        ],
        faqs: [
          { q: 'How many times a week should I use an LED face mask?', a: '3 to 5 sessions per week for 10 minutes each on clean, dry skin before applying serums and moisturizer.' },
          { q: 'Do LED masks feel hot in Singapore weather?', a: 'No — quality LEDs emit non-thermal light wavelengths, making them comfortable even without aircon.' },
          { q: 'Can I pair LED therapy with a waterproof sonic cleansing brush?', a: 'Yes — cleansing thoroughly with a sonic brush first ensures maximum light penetration on clean skin.' }
        ]
      },
      {
        slug: 'best-ionic-hair-dryer-singapore-humidity-frizz-under-150',
        title: 'Best Ionic Hair Dryer & Anti-Frizz Brush for Singapore Humidity Under S$150',
        metaDesc: 'Tame Singapore 85% humidity frizz without paying S$699. Compare high-speed ionic hair dryers & ceramic straightening brushes (from S$54.00) on Amazon.sg.',
        eyebrow: 'Anti-Frizz Hair Tech • Under S$150 SGD',
        h1: 'Best Ionic Hair Stylers & Anti-Frizz Brushes for Singapore Humidity (2026)',
        intro: 'Stepping out of an HDB flat into 85% Singapore humidity can undo a 20-minute blowout in five minutes. High-output negative ion stylers and heated ceramic brushes seal the hair cuticle fast without frying strands.',
        verdict: 'For effortless 5-minute morning smoothing around S$54, the Philips Heated Anti-Frizz Ceramic Hair Straightening Brush (S$54.00) is a standout cookie-trigger pick. For salon blowout volume, step up to the REVLON One-Step Volumiser Glow (S$83.39).',
        bullets: [
          'Negative ions neutralize static charge and flatten raised cuticles against tropical moisture.',
          'Ceramic-coated heated bristles distribute heat evenly — faster and gentler than flat-iron clamping.',
          'Verified in-stock on Amazon.sg with fast local Singapore delivery.'
        ],
        faqs: [
          { q: 'Is a heated straightening brush better than a flat iron for SG humidity?', a: 'For daily smoothing and frizz control, heated ceramic brushes are faster, preserve natural volume, and cause less heat damage.' },
          { q: 'Do these stylers work on thick or wavy hair?', a: 'Yes — look for adjustable temperature presets (170°C–200°C) and tourmaline/ceramic ionic coating.' },
          { q: 'Are Amazon.sg hair tools 230V Singapore-compatible?', a: 'Always check voltage specs on the listing; our curated GlowDevice SG picks focus on Singapore-ready personal care devices.' }
        ]
      }
    ]
  }
];

function esc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function selectGuideProducts(products, count = 4) {
  const valid = (Array.isArray(products) ? products : []).filter(p => Number(p.priceSgd || p.price || 0) > 0);
  const inStock = valid.filter(p => p.inStock !== false);
  const pool = inStock.length >= count ? inStock : valid;
  // Pick a balanced spread: cheapest cookie-trigger, highest anchor, and top-rated mid picks
  const picked = [];
  const used = new Set();
  const add = (p) => {
    if (!p || used.has(p.asin)) return;
    used.add(p.asin);
    picked.push(p);
  };
  const byPriceAsc = [...pool].sort((a, b) => Number(a.priceSgd || a.price) - Number(b.priceSgd || b.price));
  const byPriceDesc = [...pool].sort((a, b) => Number(b.priceSgd || b.price) - Number(a.priceSgd || a.price));
  add(byPriceAsc[0]);
  add(byPriceDesc[0]);
  for (const p of pool) {
    if (picked.length >= count) break;
    add(p);
  }
  return picked.slice(0, count);
}

function renderGuideHtml(store, guide, guideProducts, allStoreGuides) {
  const baseUrl = store.domain.replace(/\/+$/, '');
  const pageUrl = `${baseUrl}/guides/${guide.slug}.html`;
  const todayIso = new Date().toISOString().slice(0, 10);

  const firstImg = guideProducts[0]?.imageFile
    ? `${baseUrl}/assets/products/${guideProducts[0].imageFile}`
    : (guideProducts[0]?.officialImageUrl || '');

  const rowsHtml = guideProducts.map((p, i) => {
    const price = Number(p.priceSgd || p.price || 0).toFixed(2);
    const title = p.title || p.name || 'Curated Pick';
    const badge = i === 0 ? '⚡ Best Budget' : i === 1 ? '🏆 Top Flagship' : '✔ SG Verified';
    const amzUrl = p.affiliateUrl && p.affiliateUrl.includes(`tag=${TAG}`)
      ? p.affiliateUrl
      : `https://www.amazon.sg/dp/${p.asin}?tag=${TAG}&linkCode=ogi`;
    const reviewUrl = p.slug ? `../products/${p.slug}.html` : '../index.html';
    return `<tr>
      <td style="padding:14px 12px;border-bottom:1px solid #e2e8f0;">
        <span style="display:inline-block;font-size:0.7rem;font-weight:800;color:${store.accent};background:#f1f5f9;padding:2px 8px;border-radius:999px;margin-bottom:4px;">${badge}</span><br>
        <a href="${esc(reviewUrl)}" style="color:#0f172a;font-weight:700;text-decoration:none;">${esc(title)}</a>
      </td>
      <td style="padding:14px 12px;border-bottom:1px solid #e2e8f0;font-weight:800;color:#0f172a;white-space:nowrap;">S$${price}</td>
      <td style="padding:14px 12px;border-bottom:1px solid #e2e8f0;white-space:nowrap;">
        <a href="${esc(amzUrl)}" target="_blank" rel="nofollow noopener sponsored" style="display:inline-block;background:${store.accent};color:#ffffff;font-weight:700;font-size:0.82rem;padding:9px 14px;border-radius:9px;text-decoration:none;">Check Amazon.sg &rarr;</a>
      </td>
    </tr>`;
  }).join('\n');

  const bulletsHtml = guide.bullets.map(b => `<li style="margin-bottom:10px;line-height:1.6;">${esc(b)}</li>`).join('\n');

  const faqsHtml = guide.faqs.map(f => `
    <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:16px 18px;margin-bottom:12px;">
      <h3 style="font-size:1rem;font-weight:700;color:#0f172a;margin:0 0 6px;">${esc(f.q)}</h3>
      <p style="margin:0;color:#475569;font-size:0.93rem;line-height:1.6;">${esc(f.a)}</p>
    </div>`).join('\n');

  const relatedHtml = allStoreGuides
    .filter(g => g.slug !== guide.slug)
    .map(g => `<a href="./${g.slug}.html" style="display:block;padding:12px 14px;background:#ffffff;border:1px solid #e2e8f0;border-radius:10px;color:#0f172a;font-weight:600;text-decoration:none;font-size:0.9rem;">📖 ${esc(g.h1)} &rarr;</a>`)
    .join('\n');

  const siblingLinks = STORES_CONFIG
    .filter(s => s.id !== store.id)
    .map(s => `<a href="${s.domain}/" style="color:#0f766e;text-decoration:none;font-weight:600;padding:4px 10px;border-radius:999px;background:rgba(15,118,110,0.08);font-size:0.82rem;">${s.label}</a>`)
    .join(' ');

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.h1,
    description: guide.metaDesc,
    datePublished: todayIso,
    dateModified: todayIso,
    inLanguage: 'en-SG',
    author: { '@type': 'Organization', name: store.name },
    publisher: { '@type': 'Organization', name: 'AuraEquip Singapore', url: 'https://auraequip.com/' },
    mainEntityOfPage: pageUrl
  };

  const primaryPick = guideProducts[0];
  const primaryAmz = primaryPick?.affiliateUrl && primaryPick.affiliateUrl.includes(`tag=${TAG}`)
    ? primaryPick.affiliateUrl
    : `https://www.amazon.sg/dp/${primaryPick?.asin || ''}?tag=${TAG}&linkCode=ogi`;
  const primaryPrice = Number(primaryPick?.priceSgd || primaryPick?.price || 0).toFixed(2);

  return `<!DOCTYPE html>
<html lang="en-SG">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(guide.title)}</title>
  <meta name="description" content="${esc(guide.metaDesc)}">
  <link rel="canonical" href="${esc(pageUrl)}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="${esc(store.name)}">
  <meta property="og:title" content="${esc(guide.title)}">
  <meta property="og:description" content="${esc(guide.metaDesc)}">
  <meta property="og:url" content="${esc(pageUrl)}">
  ${firstImg ? `<meta property="og:image" content="${esc(firstImg)}">` : ''}
  <meta property="og:locale" content="en_SG">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(guide.title)}">
  <meta name="twitter:description" content="${esc(guide.metaDesc)}">
  <script type="application/ld+json">${JSON.stringify(articleSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(faqSchema)}</script>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f8fafc; color: #0f172a; padding-bottom: 76px; }
    .wrap { max-width: 880px; margin: 0 auto; padding: 24px 18px; }
    .topbar { background: #ffffff; border-bottom: 1px solid #e2e8f0; padding: 14px 18px; position: sticky; top: 0; z-index: 40; }
    .topbar-inner { max-width: 880px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
    .table-wrap { overflow-x: auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 14px; box-shadow: 0 4px 16px rgba(15,23,42,0.05); margin: 22px 0; }
    table { width: 100%; border-collapse: collapse; text-align: left; font-size: 0.92rem; }
    th { background: #f1f5f9; padding: 12px; font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.05em; color: #475569; }
    .sticky-bar { display: none; position: fixed; bottom: 0; left: 0; right: 0; background: #ffffff; border-top: 1px solid #e2e8f0; padding: 10px 16px; justify-content: space-between; align-items: center; z-index: 50; box-shadow: 0 -4px 16px rgba(15,23,42,0.08); }
    @media (max-width: 768px) { .sticky-bar { display: flex; } }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a href="../index.html" style="font-weight:800;font-size:1.05rem;color:#0f172a;text-decoration:none;">🇸🇬 ${esc(store.name)}</a>
      <a href="../index.html#productGrid" style="font-size:0.84rem;font-weight:700;color:${store.accent};text-decoration:none;">Browse All Models &rarr;</a>
    </div>
  </header>

  <main class="wrap">
    <div style="font-size:0.78rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:${store.accent};margin-bottom:8px;">${esc(guide.eyebrow)}</div>
    <h1 style="font-size:clamp(1.65rem,3.8vw,2.25rem);line-height:1.2;margin:0 0 14px;color:#0f172a;">${esc(guide.h1)}</h1>
    <p style="font-size:1.02rem;line-height:1.65;color:#334155;margin:0 0 18px;">${esc(guide.intro)}</p>

    <div style="background:#f0fdfa;border:1px solid #99f6e4;border-radius:14px;padding:16px 18px;margin-bottom:22px;">
      <div style="font-size:0.76rem;font-weight:800;text-transform:uppercase;color:#0f766e;margin-bottom:4px;">⚡ Quick Verdict for Singapore Buyers</div>
      <p style="margin:0;color:#0f172a;font-size:0.95rem;line-height:1.55;">${esc(guide.verdict)}</p>
    </div>

    <h2 style="font-size:1.25rem;margin:24px 0 10px;">Top Verified Amazon.sg Picks (Live SGD Comparison)</h2>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>Product</th><th>Price (SGD)</th><th>Amazon.sg Prime</th></tr>
        </thead>
        <tbody>
${rowsHtml}
        </tbody>
      </table>
    </div>

    <h2 style="font-size:1.25rem;margin:28px 0 10px;">Key Buying Checklist for Singapore Homes</h2>
    <ul style="padding-left:20px;color:#334155;font-size:0.96rem;">
${bulletsHtml}
    </ul>

    <h2 style="font-size:1.25rem;margin:28px 0 12px;">Frequently Asked Questions</h2>
${faqsHtml}

    <h2 style="font-size:1.15rem;margin:28px 0 12px;">More ${esc(store.name)} Buyer Guides</h2>
    <div style="display:grid;gap:10px;margin-bottom:28px;">
${relatedHtml}
    </div>

    <section id="aura-network-crosslinks" style="padding:18px 20px;border-radius:14px;background:#ffffff;border:1px solid #e2e8f0;text-align:center;">
      <div style="font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#475569;margin-bottom:10px;">More from AuraEquip Singapore Network &bull; <a href="https://auraequip.com/" style="color:#0f766e;text-decoration:underline;">View All 6 Stores</a></div>
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;">${siblingLinks}</div>
    </section>

    <p style="font-size:0.78rem;color:#64748b;text-align:center;margin-top:20px;">
      Disclosure: As an Amazon Associate (<code>${TAG}</code>), ${esc(store.name)} earns from qualifying purchases at no extra cost to you. Prices &amp; Prime availability subject to Amazon.sg updates.
    </p>
  </main>

  <div class="sticky-bar">
    <div>
      <div style="font-size:0.72rem;color:#0f766e;font-weight:700;">🇸🇬 Best Budget Pick</div>
      <div style="font-size:1.05rem;font-weight:800;color:#0f172a;">S$${primaryPrice}</div>
    </div>
    <a href="${esc(primaryAmz)}" target="_blank" rel="nofollow noopener sponsored" style="background:${store.accent};color:#ffffff;font-weight:700;font-size:0.86rem;padding:10px 18px;border-radius:10px;text-decoration:none;">Check Amazon.sg &rarr;</a>
  </div>
</body>
</html>
`;
}

function updateSitemap(store) {
  const smPath = path.join(store.dir, 'dist', 'sitemap.xml');
  if (!fs.existsSync(smPath)) return 0;
  let sm = fs.readFileSync(smPath, 'utf8');
  const baseUrl = store.domain.replace(/\/+$/, '');
  const today = new Date().toISOString().slice(0, 10);
  let added = 0;

  for (const g of store.guides) {
    const loc = `${baseUrl}/guides/${g.slug}.html`;
    if (!sm.includes(loc)) {
      const entry = `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.85</priority>\n  </url>\n</urlset>`;
      sm = sm.replace('</urlset>', entry);
      added++;
    }
  }
  if (added > 0) fs.writeFileSync(smPath, sm, 'utf8');
  return added;
}

function injectHomepageGuideLinks(store) {
  const idxPath = path.join(store.dir, 'dist', 'index.html');
  if (!fs.existsSync(idxPath)) return false;
  let html = fs.readFileSync(idxPath, 'utf8');
  if (html.includes('aura-longtail-guides')) return false;

  const cards = store.guides.map(g =>
    `<a href="./guides/${g.slug}.html" style="background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:14px 16px;text-decoration:none;color:#0f172a;display:flex;flex-direction:column;justify-content:space-between;gap:6px;text-align:left;box-shadow:0 2px 8px rgba(15,23,42,0.04);">
      <span style="font-size:0.7rem;font-weight:800;color:${store.accent};text-transform:uppercase;">2026 SG Comparison Guide</span>
      <span style="font-size:0.9rem;font-weight:700;line-height:1.35;">${esc(g.h1)}</span>
      <span style="font-size:0.78rem;font-weight:600;color:#0f766e;">Read Guide &amp; Compare SGD Prices &rarr;</span>
    </a>`
  ).join('\n');

  const block = `  <section id="aura-longtail-guides" style="max-width:1120px;margin:24px auto 12px;padding:0 20px;">
    <div style="font-size:0.82rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:#475569;margin-bottom:12px;">📚 Latest 2026 Singapore Buying Guides (${store.name})</div>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;">
${cards}
    </div>
  </section>`;

  if (html.includes('<section id="aura-network-crosslinks"')) {
    html = html.replace('<section id="aura-network-crosslinks"', `${block}\n  <section id="aura-network-crosslinks"`);
  } else if (html.includes('</footer>')) {
    html = html.replace('</footer>', `${block}\n</footer>`);
  } else {
    html = html.replace('</body>', `${block}\n</body>`);
  }
  fs.writeFileSync(idxPath, html, 'utf8');
  return true;
}

function runForStores(filterId, storeRootOverride) {
  const targets = filterId ? STORES_CONFIG.filter(s => s.id === filterId) : STORES_CONFIG;
  let totalGenerated = 0;

  for (const rawStore of targets) {
    const store = (filterId && storeRootOverride)
      ? { ...rawStore, dir: storeRootOverride }
      : rawStore;
    const seedPath = path.join(store.dir, 'data', 'products-seed.json');
    const guidesDir = path.join(store.dir, 'dist', 'guides');
    if (!fs.existsSync(seedPath)) continue;
    if (!fs.existsSync(guidesDir)) fs.mkdirSync(guidesDir, { recursive: true });

    const products = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
    const guideProducts = selectGuideProducts(products, 4);

    for (const g of store.guides) {
      const html = renderGuideHtml(store, g, guideProducts, store.guides);
      fs.writeFileSync(path.join(guidesDir, `${g.slug}.html`), html, 'utf8');
      totalGenerated++;
    }

    const smAdded = updateSitemap(store);
    const homeAdded = injectHomepageGuideLinks(store);
    console.log(` ✔ [Long-Tail Guides] ${store.name}: +3 guides generated | sitemap +${smAdded} | homepageLinks=${homeAdded ? 'added' : 'present'}`);
  }
  return totalGenerated;
}

if (require.main === module) {
  console.log(`=== AURA LONG-TAIL SG GUIDE GENERATOR (${new Date().toISOString()}) ===`);
  const n = runForStores(process.argv[2], process.argv[3]);
  console.log(`=== DONE: ${n} long-tail Singapore comparison guides generated ===`);
}

module.exports = { runForStores };
