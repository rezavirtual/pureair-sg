/**
 * AURA Permanent Post-Build SEO, RSS, IndexNow & Cross-Store Enhancer
 * Automatically invoked by every store's scripts/rebuild-site.js so rebuilds
 * NEVER wipe out Open Graph tags, Twitter Cards, canonical URLs, JSON-LD,
 * RSS feeds (feed.xml), IndexNow key files, or Cross-Store internal links.
 *
 * Usage:
 *   node post-build-seo.js          (enhances all 6 stores)
 *   node post-build-seo.js camp     (enhances a single store by id)
 */

const fs = require('fs');
const path = require('path');

const INDEXNOW_KEY = 'a8f3b2c1d9e447a591e2b6c738e8cb99';
const STORES = [
  {
    id: 'camp',
    name: 'CampTech SG',
    label: 'CampTech SG (Outdoor)',
    dir: 'C:\\AI\\CampTech-SG',
    domain: 'https://camp.auraequip.com',
    ogTitle: 'CampTech SG — Best Camping & Outdoor Gear Singapore (2026)',
    ogDesc: 'Tested reviews of waterproof tents, portable power stations, solar panels & outdoor gear localized for Amazon Singapore with SGD pricing.'
  },
  {
    id: 'air',
    name: 'PureAir SG',
    label: 'PureAir SG (Dehumidifiers)',
    dir: 'C:\\AI\\PureAir-SG',
    domain: 'https://air.auraequip.com',
    ogTitle: 'PureAir SG — Best Dehumidifiers & HEPA Air Purifiers Singapore (2026)',
    ogDesc: 'Independent reviews of compressor dehumidifiers, H13 True HEPA air purifiers & PM2.5 monitors engineered for Singapore 85%+ humidity.'
  },
  {
    id: 'brew',
    name: 'BrewTech SG',
    label: 'BrewTech SG (Coffee)',
    dir: 'C:\\AI\\BrewTech-SG',
    domain: 'https://brew.auraequip.com',
    ogTitle: 'BrewTech SG — Best Home Espresso Machines & Coffee Grinders Singapore (2026)',
    ogDesc: 'Independent reviews of compact 20-bar espresso machines, conical burr grinders & milk frothers curated for Singapore home baristas.'
  },
  {
    id: 'pet',
    name: 'PetTech SG',
    label: 'PetTech SG (Smart Pets)',
    dir: 'C:\\AI\\Amazon',
    domain: 'https://pet.auraequip.com',
    ogTitle: 'PetTech Singapore — Smart Pet Gadgets for Modern Living',
    ogDesc: 'Discover tested GPS collars, stainless steel pet fountains, and automated feeders localized for Amazon Singapore with SGD pricing.'
  },
  {
    id: 'ergo',
    name: 'ErgoDesk SG',
    label: 'ErgoDesk SG (WFH)',
    dir: 'C:\\AI\\ErgoDesk-SG',
    domain: 'https://ergo.auraequip.com',
    ogTitle: 'ErgoDesk SG — Best Standing Desks & Ergonomic Mesh Chairs Singapore (2026)',
    ogDesc: 'Independent reviews of motorized standing desks, breathable mesh chairs & monitor arms optimized for Singapore HDB home offices.'
  },
  {
    id: 'glow',
    name: 'GlowDevice SG',
    label: 'GlowDevice SG (Beauty)',
    dir: 'C:\\AI\\GlowDevice-SG',
    domain: 'https://glow.auraequip.com',
    ogTitle: 'GlowDevice SG — Best IPL Hair Removal & LED Light Therapy Devices Singapore (2026)',
    ogDesc: 'Independent reviews of sapphire ice-cooling IPL handsets, 7-color LED masks & personal care tech localized for Amazon Singapore.'
  }
];

function xmlEscape(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function generateRss(store) {
  const seedPath = path.join(store.dir, 'data', 'products-seed.json');
  const distDir = path.join(store.dir, 'dist');
  if (!fs.existsSync(seedPath) || !fs.existsSync(distDir)) return 0;

  const products = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
  const nowRfc822 = new Date().toUTCString();
  const baseUrl = store.domain.replace(/\/+$/, '');

  const itemsXml = (Array.isArray(products) ? products : []).map((p, idx) => {
    const title = p.title || p.name || 'Curated Singapore Hardware';
    const price = Number(p.priceSgd || p.price || 0);
    const priceLabel = price > 0 ? `S$${price.toFixed(2)}` : 'Check Live SGD Price';
    const slug = p.slug || '';
    const link = slug ? `${baseUrl}/products/${slug}.html` : `${baseUrl}/`;
    const desc = p.shortDescription || p.description || p.summary ||
      `${title} — Evaluated for Singapore homes & Amazon.sg Prime delivery (${priceLabel}).`;
    const pubDate = new Date(Date.now() - idx * 3600 * 1000).toUTCString();

    let imgTag = '';
    let imgUrl = '';
    if (p.imageFile) {
      imgUrl = `${baseUrl}/assets/products/${p.imageFile}`;
    } else {
      const imgRel = p.localImage || p.officialImageUrl || p.image || '';
      if (imgRel && !imgRel.startsWith('http')) {
        imgUrl = `${baseUrl}/${imgRel.replace(/^\.?\//, '')}`;
      } else if (imgRel) {
        imgUrl = imgRel;
      }
    }
    if (imgUrl) {
      imgTag = `\n      <enclosure url="${xmlEscape(imgUrl)}" type="image/jpeg" />`;
    }

    return `    <item>
      <title>${xmlEscape(`${title} (${priceLabel} — Amazon.sg)`)}</title>
      <link>${xmlEscape(link)}</link>
      <guid isPermaLink="true">${xmlEscape(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${xmlEscape(desc)}</description>${imgTag}
    </item>`;
  }).join('\n');

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xmlEscape(`${store.name} — Curated Amazon.sg Guides & Reviews`)}</title>
    <link>${xmlEscape(`${baseUrl}/`)}</link>
    <description>${xmlEscape(`Independent Singapore product reviews and SGD price comparisons from ${store.name} (AuraEquip Network).`)}</description>
    <language>en-sg</language>
    <lastBuildDate>${nowRfc822}</lastBuildDate>
    <atom:link href="${xmlEscape(`${baseUrl}/feed.xml`)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  fs.writeFileSync(path.join(distDir, 'feed.xml'), rssXml, 'utf8');
  return products.length;
}

function escapeHtmlAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildQuickBuyStrip(store, products) {
  if (!Array.isArray(products) || products.length === 0) return '';
  const baseUrl = store.domain.replace(/\/+$/, '');
  const withPrice = products.filter(p => Number(p.priceSgd || p.price || 0) > 0);
  const inStockPool = withPrice.filter(p => p.inStock !== false);
  const pool = inStockPool.length >= 3 ? inStockPool : withPrice;

  const picked = [];
  const usedAsins = new Set();
  const addPick = (item, badge) => {
    if (!item || usedAsins.has(item.asin)) return;
    usedAsins.add(item.asin);
    picked.push({ item, badge });
  };

  // 1. Best Budget / Cookie-Trigger (<= S$65)
  const budget = [...pool]
    .filter(p => Number(p.priceSgd || p.price) >= 20 && Number(p.priceSgd || p.price) <= 65)
    .sort((a, b) => Number(a.priceSgd || a.price) - Number(b.priceSgd || b.price))[0];
  addPick(budget, '⚡ Best Under S$65');

  // 2. Top Flagship Anchor (highest price in-stock)
  const flagship = [...pool]
    .sort((a, b) => Number(b.priceSgd || b.price) - Number(a.priceSgd || a.price))[0];
  addPick(flagship, '🏆 Top Flagship Pick');

  // 3. Best Value Mid-Tier
  const mid = [...pool]
    .filter(p => !usedAsins.has(p.asin))
    .sort((a, b) => Number(b.rating || 4.5) - Number(a.rating || 4.5))[0];
  addPick(mid, '🔥 Best Value SG');

  if (picked.length === 0) return '';

  const cardsHtml = picked.map(({ item, badge }) => {
    const price = Number(item.priceSgd || item.price || 0).toFixed(2);
    const rawTitle = (item.title || item.name || '').slice(0, 68);
    const title = escapeHtmlAttr(rawTitle);
    const amzUrl = item.affiliateUrl && item.affiliateUrl.includes('tag=pettechsg-22')
      ? item.affiliateUrl
      : `https://www.amazon.sg/dp/${item.asin}?tag=pettechsg-22&linkCode=ogi`;
    const reviewUrl = item.slug ? `./products/${item.slug}.html` : '#productGrid';
    const fullPageUrl = item.slug ? `${baseUrl}/products/${item.slug}.html` : `${baseUrl}/`;
    const waText = encodeURIComponent(`Check out this Singapore Amazon.sg pick (S$${price}): ${rawTitle} — ${fullPageUrl}`);
    const waUrl = `https://wa.me/?text=${waText}`;
    return `<div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:10px;box-shadow:0 4px 14px rgba(15,23,42,0.05);text-align:left;">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
          <span style="font-size:0.72rem;font-weight:800;color:#0f766e;background:#ccfbf1;padding:3px 9px;border-radius:999px;">${badge}</span>
          <span style="font-size:0.95rem;font-weight:800;color:#0f172a;">S$${price}</span>
        </div>
        <div style="font-size:0.88rem;font-weight:700;color:#1e293b;line-height:1.35;">${title}</div>
      </div>
      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
        <a href="${escapeHtmlAttr(amzUrl)}" target="_blank" rel="nofollow noopener sponsored" style="flex:1;min-width:130px;text-align:center;background:#0f766e;color:#ffffff;font-size:0.79rem;font-weight:700;padding:9px 10px;border-radius:9px;text-decoration:none;">Check Amazon.sg &rarr;</a>
        <a href="${escapeHtmlAttr(reviewUrl)}" style="font-size:0.76rem;font-weight:600;color:#475569;text-decoration:none;padding:8px 6px;">Review</a>
        <a href="${escapeHtmlAttr(waUrl)}" target="_blank" rel="noopener noreferrer" title="Share on WhatsApp" style="font-size:0.75rem;font-weight:700;color:#15803d;background:#dcfce7;border:1px solid #bbf7d0;padding:7px 9px;border-radius:8px;text-decoration:none;white-space:nowrap;">💬 WhatsApp</a>
      </div>
    </div>`;
  }).join('\n');

  return `  <section id="aura-quick-picks" style="max-width:1120px;margin:20px auto 8px;padding:0 20px;">
    <div style="background:linear-gradient(135deg,#f0fdfa 0%,#f8fafc 100%);border:1px solid #99f6e4;border-radius:18px;padding:18px 20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
        <div style="font-size:0.92rem;font-weight:800;color:#0f172a;">🇸🇬 Quick-Buy Top 3 Picks — Verified Amazon.sg Prime Links</div>
        <span style="font-size:0.75rem;font-weight:600;color:#0f766e;">1-Tap Direct Price Check &bull; Fast SG Delivery</span>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;">
${cardsHtml}
      </div>
    </div>
  </section>`;
}

function buildMiniCalculator(store, products) {
  const valid = (Array.isArray(products) ? products : []).filter(p => Number(p.priceSgd || p.price || 0) > 0);
  const inStock = valid.filter(p => p.inStock !== false);
  const pool = inStock.length > 0 ? inStock : valid;
  const pickLink = (item, fallbackAsin) => {
    if (item && item.affiliateUrl && item.affiliateUrl.includes('tag=pettechsg-22')) return item.affiliateUrl;
    const asin = item?.asin || fallbackAsin;
    return `https://www.amazon.sg/dp/${asin}?tag=pettechsg-22&linkCode=ogi`;
  };

  if (store.id === 'brew') {
    const topMachine = [...pool].sort((a, b) => Number(b.priceSgd || b.price) - Number(a.priceSgd || a.price))[0];
    const amzUrl = escapeHtmlAttr(pickLink(topMachine, 'B0DSVVTN8T'));
    return `  <section id="aura-sg-calculator" style="max-width:1120px;margin:10px auto 10px;padding:0 20px;">
    <details style="background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;box-shadow:0 3px 12px rgba(15,23,42,0.04);overflow:hidden;">
      <summary style="list-style:none;cursor:pointer;padding:12px 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;user-select:none;">
        <span style="font-size:0.9rem;font-weight:800;color:#0f172a;">☕ Singapore Iced Latte Savings Calculator <span style="font-weight:600;color:#64748b;font-size:0.78rem;">(Click to expand)</span></span>
        <span style="font-size:0.76rem;font-weight:700;color:#92400e;background:#fef3c7;padding:4px 10px;border-radius:999px;">Expand Tool &#9662;</span>
      </summary>
      <div style="padding:16px 18px 18px;border-top:1px solid #f1f5f9;">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;margin-bottom:16px;">
        <label style="display:block;font-size:0.82rem;font-weight:700;color:#334155;">
          Café Cups / Week: <span id="brewCupsVal" style="color:#92400e;">5</span>
          <input id="brewCups" type="range" min="1" max="14" value="5" oninput="calcBrewSg()" style="width:100%;margin-top:6px;accent-color:#92400e;">
        </label>
        <label style="display:block;font-size:0.82rem;font-weight:700;color:#334155;">
          Avg SG Café Price (S$):
          <input id="brewPrice" type="number" step="0.5" min="3" max="15" value="7.50" oninput="calcBrewSg()" style="width:100%;margin-top:6px;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;font-weight:700;">
        </label>
        <label style="display:block;font-size:0.82rem;font-weight:700;color:#334155;">
          Home Machine Budget:
          <select id="brewBudget" onchange="calcBrewSg()" style="width:100%;margin-top:6px;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;font-weight:700;background:#fff;">
            <option value="189">S$189 — Starter Compact Setup</option>
            <option value="350" selected>S$350 — Mid-Range 20-Bar Espresso</option>
            <option value="699">S$699 — Pro Dual-PID Barista Station</option>
          </select>
        </label>
      </div>
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;background:#fffbeb;border:1px solid #fde68a;border-radius:14px;padding:16px;">
        <div style="display:flex;gap:24px;flex-wrap:wrap;">
          <div><div style="font-size:0.72rem;font-weight:700;color:#92400e;text-transform:uppercase;">Annual Savings</div><div id="brewAnnualOut" style="font-size:1.45rem;font-weight:800;color:#0f172a;">S$1,664 / yr</div></div>
          <div><div style="font-size:0.72rem;font-weight:700;color:#92400e;text-transform:uppercase;">Payback Period</div><div id="brewPaybackOut" style="font-size:1.45rem;font-weight:800;color:#0f766e;">11 weeks</div></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a href="${amzUrl}" target="_blank" rel="nofollow noopener sponsored" style="background:#92400e;color:#ffffff;font-weight:700;font-size:0.84rem;padding:10px 16px;border-radius:10px;text-decoration:none;">Shop Top Home Espresso Machine on Amazon.sg &rarr;</a>
          <a id="brewWaBtn" href="https://wa.me/?text=I%20can%20save%20S%241664%2Fyr%20making%20iced%20lattes%20at%20home%20in%20SG%20-%20https%3A%2F%2Fbrew.auraequip.com%2F" target="_blank" rel="noopener noreferrer" style="background:#dcfce7;color:#15803d;border:1px solid #bbf7d0;font-weight:700;font-size:0.82rem;padding:10px 14px;border-radius:10px;text-decoration:none;">💬 Share Result</a>
        </div>
      </div>
      </div>
    </details>
    <script>
      function calcBrewSg(){
        var cups = Number(document.getElementById('brewCups').value)||5;
        var price = Number(document.getElementById('brewPrice').value)||7.5;
        var budget = Number(document.getElementById('brewBudget').value)||350;
        document.getElementById('brewCupsVal').textContent = cups;
        var weeklySave = Math.max(1, cups * Math.max(0.5, price - 1.1));
        var annual = Math.round(weeklySave * 52);
        var weeks = Math.max(1, Math.ceil(budget / weeklySave));
        document.getElementById('brewAnnualOut').textContent = 'S$' + annual.toLocaleString() + ' / yr';
        document.getElementById('brewPaybackOut').textContent = weeks + ' weeks';
        var msg = encodeURIComponent('My SG Iced Latte Savings: S$' + annual.toLocaleString() + '/yr (pays back a S$' + budget + ' espresso machine in ' + weeks + ' weeks!) — Try it: https://brew.auraequip.com/');
        document.getElementById('brewWaBtn').href = 'https://wa.me/?text=' + msg;
      }
      calcBrewSg();
    </script>
  </section>`;
  }

  if (store.id === 'air') {
    const closetPick = pool.find(p => Number(p.priceSgd || p.price) <= 45) || pool[0];
    const roomPick = [...pool].sort((a, b) => Number(b.priceSgd || b.price) - Number(a.priceSgd || a.price))[0];
    const closetUrl = escapeHtmlAttr(pickLink(closetPick, 'B0BS1QGN4Y'));
    const roomUrl = escapeHtmlAttr(pickLink(roomPick, 'B08L73QL1V'));
    return `  <section id="aura-sg-calculator" style="max-width:1120px;margin:10px auto 10px;padding:0 20px;">
    <details style="background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;box-shadow:0 3px 12px rgba(15,23,42,0.04);overflow:hidden;">
      <summary style="list-style:none;cursor:pointer;padding:12px 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;user-select:none;">
        <span style="font-size:0.9rem;font-weight:800;color:#0f172a;">💧 HDB Room Size &rarr; Dehumidifier Calculator <span style="font-weight:600;color:#64748b;font-size:0.78rem;">(Click to expand)</span></span>
        <span style="font-size:0.76rem;font-weight:700;color:#0284c7;background:#e0f2fe;padding:4px 10px;border-radius:999px;">Expand Tool &#9662;</span>
      </summary>
      <div style="padding:16px 18px 18px;border-top:1px solid #f1f5f9;">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-bottom:16px;">
        <label style="display:block;font-size:0.82rem;font-weight:700;color:#334155;">
          Singapore Space Type:
          <select id="airRoom" onchange="calcAirSg()" style="width:100%;margin-top:6px;padding:9px 10px;border:1px solid #cbd5e1;border-radius:8px;font-weight:700;background:#fff;">
            <option value="closet">HDB Bomb Shelter / Wardrobe (&lt;5 sqm)</option>
            <option value="common">Common Bedroom (9–12 sqm)</option>
            <option value="master" selected>Master Bedroom + Laundry (14–20 sqm)</option>
            <option value="living">Living Room + Open Kitchen (25–40 sqm)</option>
          </select>
        </label>
        <label style="display:block;font-size:0.82rem;font-weight:700;color:#334155;">
          Humidity Condition:
          <select id="airHumid" onchange="calcAirSg()" style="width:100%;margin-top:6px;padding:9px 10px;border:1px solid #cbd5e1;border-radius:8px;font-weight:700;background:#fff;">
            <option value="normal">Normal SG Humidity (75–80% RH)</option>
            <option value="monsoon" selected>Monsoon / Mold / Indoor Laundry (85–90%+ RH)</option>
          </select>
        </label>
      </div>
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;background:#f0f9ff;border:1px solid #bae6fd;border-radius:14px;padding:16px;">
        <div style="display:flex;gap:24px;flex-wrap:wrap;">
          <div><div style="font-size:0.72rem;font-weight:700;color:#0284c7;text-transform:uppercase;">Recommended Capacity</div><div id="airCapOut" style="font-size:1.35rem;font-weight:800;color:#0f172a;">12L / Day Compressor</div></div>
          <div><div style="font-size:0.72rem;font-weight:700;color:#0284c7;text-transform:uppercase;">Ideal Tank Size</div><div id="airTankOut" style="font-size:1.35rem;font-weight:800;color:#0f766e;">2.0L – 2.5L + Hose</div></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a id="airRecBtn" href="${roomUrl}" target="_blank" rel="nofollow noopener sponsored" style="background:#0284c7;color:#ffffff;font-weight:700;font-size:0.84rem;padding:10px 16px;border-radius:10px;text-decoration:none;">Check Recommended Amazon.sg Model &rarr;</a>
          <a id="airWaBtn" href="https://wa.me/?text=HDB%20Dehumidifier%20Sizing%20Calculator%20for%20SG%20-%20https%3A%2F%2Fair.auraequip.com%2F" target="_blank" rel="noopener noreferrer" style="background:#dcfce7;color:#15803d;border:1px solid #bbf7d0;font-weight:700;font-size:0.82rem;padding:10px 14px;border-radius:10px;text-decoration:none;">💬 Share Result</a>
        </div>
      </div>
      </div>
    </details>
    <script>
      function calcAirSg(){
        var room = document.getElementById('airRoom').value;
        var hum = document.getElementById('airHumid').value;
        var cap = '12L / Day Compressor', tank = '2.0L – 2.5L', url = '${roomUrl}';
        if (room === 'closet') { cap = hum==='monsoon' ? 'Non-Electric 360° + Mini' : 'Non-Electric 360° Absorber'; tank = '450g Refill / 0.8L'; url = '${closetUrl}'; }
        else if (room === 'common') { cap = hum==='monsoon' ? '10L – 12L / Day Compressor' : '6L – 10L / Day Compact'; tank = '1.5L – 2.0L'; }
        else if (room === 'master') { cap = hum==='monsoon' ? '12L – 16L / Day Compressor' : '10L – 12L / Day Compressor'; tank = '2.0L – 3.0L + Drain Hose'; }
        else if (room === 'living') { cap = hum==='monsoon' ? '20L – 25L / Day Heavy-Duty' : '16L – 20L / Day Compressor'; tank = '3.5L – 5.0L + Drain Hose'; }
        document.getElementById('airCapOut').textContent = cap;
        document.getElementById('airTankOut').textContent = tank;
        document.getElementById('airRecBtn').href = url;
        var msg = encodeURIComponent('For my SG flat (' + room + ', ' + hum + '), PureAir SG recommends: ' + cap + ' (' + tank + ') — Check models: https://air.auraequip.com/');
        document.getElementById('airWaBtn').href = 'https://wa.me/?text=' + msg;
      }
      calcAirSg();
    </script>
  </section>`;
  }

  if (store.id === 'glow') {
    const iplPick = pool.find(p => /ipl|sapphire/i.test(p.title || p.name || '')) || pool[0];
    const iplUrl = escapeHtmlAttr(pickLink(iplPick, 'B0GYR746MG'));
    return `  <section id="aura-sg-calculator" style="max-width:1120px;margin:10px auto 10px;padding:0 20px;">
    <details style="background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;box-shadow:0 3px 12px rgba(15,23,42,0.04);overflow:hidden;">
      <summary style="list-style:none;cursor:pointer;padding:12px 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;user-select:none;">
        <span style="font-size:0.9rem;font-weight:800;color:#0f172a;">✨ At-Home Sapphire IPL vs SG Salon Calculator <span style="font-weight:600;color:#64748b;font-size:0.78rem;">(Click to expand)</span></span>
        <span style="font-size:0.76rem;font-weight:700;color:#be185d;background:#fce7f3;padding:4px 10px;border-radius:999px;">Expand Tool &#9662;</span>
      </summary>
      <div style="padding:16px 18px 18px;border-top:1px solid #f1f5f9;">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin-bottom:16px;">
        <label style="display:block;font-size:0.82rem;font-weight:700;color:#334155;">
          Treatment Area:
          <select id="glowArea" onchange="calcGlowSg()" style="width:100%;margin-top:6px;padding:9px 10px;border:1px solid #cbd5e1;border-radius:8px;font-weight:700;background:#fff;">
            <option value="800">Underarms (SG Salon ~S$800)</option>
            <option value="1200">Face / Upper Lip (SG Salon ~S$1,200)</option>
            <option value="1650" selected>Half Legs + Underarms (SG Salon ~S$1,650)</option>
            <option value="2800">Full Body Package (SG Salon ~S$2,800)</option>
          </select>
        </label>
        <label style="display:block;font-size:0.82rem;font-weight:700;color:#334155;">
          At-Home Sapphire IPL Device Budget:
          <select id="glowDevice" onchange="calcGlowSg()" style="width:100%;margin-top:6px;padding:9px 10px;border:1px solid #cbd5e1;border-radius:8px;font-weight:700;background:#fff;">
            <option value="250">S$250 — Compact Sapphire Ice-Cooling IPL</option>
            <option value="285" selected>S$285 — Pro 25J Triple-Pulse Sapphire IPL</option>
            <option value="350">S$350 — Flagship Clinical-Grade IPL</option>
          </select>
        </label>
      </div>
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;background:#fdf2f8;border:1px solid #fbcfe8;border-radius:14px;padding:16px;">
        <div style="display:flex;gap:24px;flex-wrap:wrap;">
          <div><div style="font-size:0.72rem;font-weight:700;color:#be185d;text-transform:uppercase;">Net Savings vs Salon</div><div id="glowSaveOut" style="font-size:1.45rem;font-weight:800;color:#0f172a;">S$1,365 saved</div></div>
          <div><div style="font-size:0.72rem;font-weight:700;color:#be185d;text-transform:uppercase;">At-Home Cost / Session (24x)</div><div id="glowSessOut" style="font-size:1.45rem;font-weight:800;color:#0f766e;">S$11.88</div></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a href="${iplUrl}" target="_blank" rel="nofollow noopener sponsored" style="background:#be185d;color:#ffffff;font-weight:700;font-size:0.84rem;padding:10px 16px;border-radius:10px;text-decoration:none;">Check Top Sapphire IPL on Amazon.sg &rarr;</a>
          <a id="glowWaBtn" href="https://wa.me/?text=At-Home%20Sapphire%20IPL%20saves%20S%241365%20vs%20SG%20salons%20-%20https%3A%2F%2Fglow.auraequip.com%2F" target="_blank" rel="noopener noreferrer" style="background:#dcfce7;color:#15803d;border:1px solid #bbf7d0;font-weight:700;font-size:0.82rem;padding:10px 14px;border-radius:10px;text-decoration:none;">💬 Share Result</a>
        </div>
      </div>
      </div>
    </details>
    <script>
      function calcGlowSg(){
        var salon = Number(document.getElementById('glowArea').value)||1650;
        var dev = Number(document.getElementById('glowDevice').value)||285;
        var net = Math.max(0, salon - dev);
        var perSess = (dev / 24).toFixed(2);
        document.getElementById('glowSaveOut').textContent = 'S$' + net.toLocaleString() + ' saved';
        document.getElementById('glowSessOut').textContent = 'S$' + perSess;
        var msg = encodeURIComponent('At-home Sapphire IPL saves S$' + net.toLocaleString() + ' vs Singapore salon packages (only S$' + perSess + '/session!) — Compare here: https://glow.auraequip.com/');
        document.getElementById('glowWaBtn').href = 'https://wa.me/?text=' + msg;
      }
      calcGlowSg();
    </script>
  </section>`;
  }

  if (store.id === 'ergo') {
    const singleArm = pool.find(p => p.asin === 'B07T3KCQ94') || pool.find(p => /monitor arm|mount/i.test(p.title || '')) || pool[0];
    const laptopArm = pool.find(p => p.asin === 'B07DWM9WNM') || singleArm;
    const singleUrl = escapeHtmlAttr(pickLink(singleArm, 'B07T3KCQ94'));
    const laptopUrl = escapeHtmlAttr(pickLink(laptopArm, 'B07DWM9WNM'));
    return `  <section id="aura-sg-calculator" style="max-width:1120px;margin:10px auto 10px;padding:0 20px;">
    <details style="background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;box-shadow:0 3px 12px rgba(15,23,42,0.04);overflow:hidden;">
      <summary style="list-style:none;cursor:pointer;padding:12px 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;user-select:none;">
        <span style="font-size:0.9rem;font-weight:800;color:#0f172a;">🪑 WFH Monitor Arm &amp; Desk Ergonomics Fit Finder <span style="font-weight:600;color:#64748b;font-size:0.78rem;">(Click to expand)</span></span>
        <span style="font-size:0.76rem;font-weight:700;color:#0f766e;background:#ccfbf1;padding:4px 10px;border-radius:999px;">Expand Tool &#9662;</span>
      </summary>
      <div style="padding:16px 18px 18px;border-top:1px solid #f1f5f9;">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-bottom:16px;">
        <label style="display:block;font-size:0.82rem;font-weight:700;color:#334155;">
          Monitor Size:
          <select id="ergoSize" onchange="calcErgoSg()" style="width:100%;margin-top:6px;padding:9px 10px;border:1px solid #cbd5e1;border-radius:8px;font-weight:700;background:#fff;">
            <option value="24">24" Standard Display (3–5 kg)</option>
            <option value="27" selected>27" QHD / Prism+ / Dell (5–7 kg)</option>
            <option value="32">32"+ Ultrawide / Curved (7–9 kg)</option>
          </select>
        </label>
        <label style="display:block;font-size:0.82rem;font-weight:700;color:#334155;">
          BTO / IKEA Desk Thickness:
          <select id="ergoDesk" onchange="calcErgoSg()" style="width:100%;margin-top:6px;padding:9px 10px;border:1px solid #cbd5e1;border-radius:8px;font-weight:700;background:#fff;">
            <option value="thin">Thin Tabletop (1–3 cm)</option>
            <option value="std" selected>Standard HDB / IKEA Desk (3–6 cm)</option>
            <option value="thick">Thick Butcher Block (6–9.5 cm)</option>
          </select>
        </label>
        <label style="display:block;font-size:0.82rem;font-weight:700;color:#334155;">
          Setup Type:
          <select id="ergoSetup" onchange="calcErgoSg()" style="width:100%;margin-top:6px;padding:9px 10px;border:1px solid #cbd5e1;border-radius:8px;font-weight:700;background:#fff;">
            <option value="single">Single Monitor Only</option>
            <option value="combo" selected>Monitor + Laptop Side-by-Side</option>
          </select>
        </label>
      </div>
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;background:#f0fdfa;border:1px solid #99f6e4;border-radius:14px;padding:16px;">
        <div style="display:flex;gap:24px;flex-wrap:wrap;">
          <div><div style="font-size:0.72rem;font-weight:700;color:#0f766e;text-transform:uppercase;">Recommended Mount</div><div id="ergoArmOut" style="font-size:1.25rem;font-weight:800;color:#0f172a;">HUANUO 2-in-1 Monitor + Vented Laptop</div></div>
          <div><div style="font-size:0.72rem;font-weight:700;color:#0f766e;text-transform:uppercase;">Clamp &amp; Load Rating</div><div id="ergoLoadOut" style="font-size:1.25rem;font-weight:800;color:#0f766e;">10kg/Arm • C-Clamp + Grommet</div></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a id="ergoRecBtn" href="${laptopUrl}" target="_blank" rel="nofollow noopener sponsored" style="background:#0f766e;color:#ffffff;font-weight:700;font-size:0.84rem;padding:10px 16px;border-radius:10px;text-decoration:none;">Check Verified In-Stock Arm on Amazon.sg &rarr;</a>
          <a id="ergoWaBtn" href="https://wa.me/?text=WFH%20Monitor%20Arm%20Fit%20Finder%20SG%20-%20https%3A%2F%2Fergo.auraequip.com%2F" target="_blank" rel="noopener noreferrer" style="background:#dcfce7;color:#15803d;border:1px solid #bbf7d0;font-weight:700;font-size:0.82rem;padding:10px 14px;border-radius:10px;text-decoration:none;">💬 Share Result</a>
        </div>
      </div>
      </div>
    </details>
    <script>
      function calcErgoSg(){
        var size = document.getElementById('ergoSize').value;
        var desk = document.getElementById('ergoDesk').value;
        var setup = document.getElementById('ergoSetup').value;
        var arm = 'HUANUO FlowLift Gas-Spring (13"-32")';
        var load = '9kg Gas-Spring • 75/100mm VESA';
        var url = '${singleUrl}';
        if (setup === 'combo' && size !== '32') {
          arm = 'HUANUO 2-in-1 Monitor + Vented Laptop Tray';
          load = '10kg/Arm • Fits up to 27" + 17" Laptop';
          url = '${laptopUrl}';
        } else if (size === '32') {
          arm = 'HUANUO FlowLift Heavy Gas-Spring (up to 32")';
          load = '9kg Counterbalance • 1-Hand Lift';
          url = '${singleUrl}';
        }
        if (desk === 'thin') load += ' (Use wood pad on hollow IKEA)';
        document.getElementById('ergoArmOut').textContent = arm;
        document.getElementById('ergoLoadOut').textContent = load;
        document.getElementById('ergoRecBtn').href = url;
        var msg = encodeURIComponent('My SG WFH Desk Fit (' + size + '" monitor, ' + setup + '): ' + arm + ' — Check live Amazon.sg stock: https://ergo.auraequip.com/');
        document.getElementById('ergoWaBtn').href = 'https://wa.me/?text=' + msg;
      }
      calcErgoSg();
    </script>
  </section>`;
  }

  if (store.id === 'pet') {
    const fountain = pool.find(p => p.asin === 'B09DSVFNRW') || pool.find(p => /fountain|water/i.test(p.title || '')) || pool[0];
    const feeder = pool.find(p => p.asin === 'B0B5ZJBC8L') || pool.find(p => /feeder/i.test(p.title || '')) || pool[0];
    const fountainUrl = escapeHtmlAttr(pickLink(fountain, 'B09DSVFNRW'));
    const feederUrl = escapeHtmlAttr(pickLink(feeder, 'B0B5ZJBC8L'));
    return `  <section id="aura-sg-calculator" style="max-width:1120px;margin:10px auto 10px;padding:0 20px;">
    <details style="background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;box-shadow:0 3px 12px rgba(15,23,42,0.04);overflow:hidden;">
      <summary style="list-style:none;cursor:pointer;padding:12px 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;user-select:none;">
        <span style="font-size:0.9rem;font-weight:800;color:#0f172a;">🐾 Daily Cat/Dog Water &amp; Kibble Portion Calculator <span style="font-weight:600;color:#64748b;font-size:0.78rem;">(Click to expand)</span></span>
        <span style="font-size:0.76rem;font-weight:700;color:#2563eb;background:#dbeafe;padding:4px 10px;border-radius:999px;">Expand Tool &#9662;</span>
      </summary>
      <div style="padding:16px 18px 18px;border-top:1px solid #f1f5f9;">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin-bottom:16px;">
        <label style="display:block;font-size:0.82rem;font-weight:700;color:#334155;">
          Pet Type:
          <select id="petType" onchange="calcPetSg()" style="width:100%;margin-top:6px;padding:9px 10px;border:1px solid #cbd5e1;border-radius:8px;font-weight:700;background:#fff;">
            <option value="cat" selected>Indoor Cat (SG Flat)</option>
            <option value="dog">Dog (SG Walk / Tropical Heat)</option>
          </select>
        </label>
        <label style="display:block;font-size:0.82rem;font-weight:700;color:#334155;">
          Pet Weight: <span id="petWeightVal" style="color:#2563eb;">4.5</span> kg
          <input id="petWeight" type="range" min="2" max="30" step="0.5" value="4.5" oninput="calcPetSg()" style="width:100%;margin-top:6px;accent-color:#2563eb;">
        </label>
      </div>
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:14px;padding:16px;">
        <div style="display:flex;gap:22px;flex-wrap:wrap;">
          <div><div style="font-size:0.72rem;font-weight:700;color:#2563eb;text-transform:uppercase;">Daily Water Need</div><div id="petWaterOut" style="font-size:1.3rem;font-weight:800;color:#0f172a;">270 ml / day</div></div>
          <div><div style="font-size:0.72rem;font-weight:700;color:#2563eb;text-transform:uppercase;">Dry Kibble Est.</div><div id="petFoodOut" style="font-size:1.3rem;font-weight:800;color:#0f766e;">65 g / day</div></div>
          <div><div style="font-size:0.72rem;font-weight:700;color:#2563eb;text-transform:uppercase;">Ideal SG Hardware</div><div id="petGearOut" style="font-size:1.05rem;font-weight:800;color:#1e293b;">3.2L SUS304 Fountain + 5L Hopper</div></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a id="petRecBtn" href="${fountainUrl}" target="_blank" rel="nofollow noopener sponsored" style="background:#2563eb;color:#ffffff;font-weight:700;font-size:0.84rem;padding:10px 15px;border-radius:10px;text-decoration:none;">Shop Stainless Fountain &rarr;</a>
          <a href="${feederUrl}" target="_blank" rel="nofollow noopener sponsored" style="background:#0f172a;color:#ffffff;font-weight:700;font-size:0.82rem;padding:10px 14px;border-radius:10px;text-decoration:none;">Smart Feeder &rarr;</a>
          <a id="petWaBtn" href="https://wa.me/?text=SG%20Pet%20Hydration%20%26%20Kibble%20Calculator%20-%20https%3A%2F%2Fpet.auraequip.com%2F" target="_blank" rel="noopener noreferrer" style="background:#dcfce7;color:#15803d;border:1px solid #bbf7d0;font-weight:700;font-size:0.82rem;padding:10px 14px;border-radius:10px;text-decoration:none;">💬 Share Result</a>
        </div>
      </div>
      </div>
    </details>
    <script>
      function calcPetSg(){
        var type = document.getElementById('petType').value;
        var kg = Number(document.getElementById('petWeight').value)||4.5;
        document.getElementById('petWeightVal').textContent = kg.toFixed(1);
        var ml = Math.round(kg * (type === 'cat' ? 60 : 65));
        var grams = Math.round(type === 'cat' ? (kg * 14 + 5) : (kg * 18 + 20));
        var gear = kg <= 8 ? '3.2L SUS304 Fountain (~10 days) + 5L Desiccant Feeder' : '3.2L+ SUS304 Fountain + 6L WiFi Feeder';
        document.getElementById('petWaterOut').textContent = ml + ' ml / day';
        document.getElementById('petFoodOut').textContent = grams + ' g / day';
        document.getElementById('petGearOut').textContent = gear;
        var msg = encodeURIComponent('My SG ' + type + ' (' + kg + 'kg) needs ~' + ml + 'ml water & ' + grams + 'g kibble/day! Check stainless fountains & feeders: https://pet.auraequip.com/');
        document.getElementById('petWaBtn').href = 'https://wa.me/?text=' + msg;
      }
      calcPetSg();
    </script>
  </section>`;
  }

  if (store.id === 'camp') {
    const tent2p = pool.find(p => p.asin === 'B0F4RCF9NJ') || pool.find(p => /tent/i.test(p.title || '')) || pool[0];
    const tent4p = pool.find(p => p.asin === 'B0HDP93LMK') || tent2p;
    const solarPick = pool.find(p => p.asin === 'B0F4J9WFY8') || pool.find(p => /solar|power/i.test(p.title || '')) || tent4p;
    const tent2Url = escapeHtmlAttr(pickLink(tent2p, 'B0F4RCF9NJ'));
    const tent4Url = escapeHtmlAttr(pickLink(tent4p, 'B0HDP93LMK'));
    const solarUrl = escapeHtmlAttr(pickLink(solarPick, 'B0F4J9WFY8'));
    return `  <section id="aura-sg-calculator" style="max-width:1120px;margin:10px auto 10px;padding:0 20px;">
    <details style="background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;box-shadow:0 3px 12px rgba(15,23,42,0.04);overflow:hidden;">
      <summary style="list-style:none;cursor:pointer;padding:12px 18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;user-select:none;">
        <span style="font-size:0.9rem;font-weight:800;color:#0f172a;">🏕️ Singapore Camping Tent &amp; Power Station Sizer <span style="font-weight:600;color:#64748b;font-size:0.78rem;">(Click to expand)</span></span>
        <span style="font-size:0.76rem;font-weight:700;color:#15803d;background:#dcfce7;padding:4px 10px;border-radius:999px;">Expand Tool &#9662;</span>
      </summary>
      <div style="padding:16px 18px 18px;border-top:1px solid #f1f5f9;">
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;margin-bottom:16px;">
        <label style="display:block;font-size:0.82rem;font-weight:700;color:#334155;">
          Camping Group Size:
          <select id="campGroup" onchange="calcCampSg()" style="width:100%;margin-top:6px;padding:9px 10px;border:1px solid #cbd5e1;border-radius:8px;font-weight:700;background:#fff;">
            <option value="1-2" selected>1–2 Pax (Pulau Ubin / ECP Couple)</option>
            <option value="3-4">3–4 Pax (Family / Friends Weekend)</option>
            <option value="5+">5+ Pax (Large Group / Malaysia Overland)</option>
          </select>
        </label>
        <label style="display:block;font-size:0.82rem;font-weight:700;color:#334155;">
          Trip Length:
          <select id="campNights" onchange="calcCampSg()" style="width:100%;margin-top:6px;padding:9px 10px;border:1px solid #cbd5e1;border-radius:8px;font-weight:700;background:#fff;">
            <option value="1">1 Night (NParks Overnighter)</option>
            <option value="2" selected>2 Nights (Weekend Escape)</option>
            <option value="3">3+ Nights (Desaru / Endau-Rompin)</option>
          </select>
        </label>
      </div>
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:14px;padding:16px;">
        <div style="display:flex;gap:24px;flex-wrap:wrap;">
          <div><div style="font-size:0.72rem;font-weight:700;color:#15803d;text-transform:uppercase;">Recommended Tent</div><div id="campTentOut" style="font-size:1.25rem;font-weight:800;color:#0f172a;">2–3P Waterproof Pop-Up (2000mm+)</div></div>
          <div><div style="font-size:0.72rem;font-weight:700;color:#15803d;text-transform:uppercase;">Power &amp; Fans Need</div><div id="campPowerOut" style="font-size:1.25rem;font-weight:800;color:#0f766e;">300Wh Station or 60W Solar</div></div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a id="campRecBtn" href="${tent2Url}" target="_blank" rel="nofollow noopener sponsored" style="background:#15803d;color:#ffffff;font-weight:700;font-size:0.84rem;padding:10px 15px;border-radius:10px;text-decoration:none;">Shop Waterproof Tent on Amazon.sg &rarr;</a>
          <a href="${solarUrl}" target="_blank" rel="nofollow noopener sponsored" style="background:#0f172a;color:#ffffff;font-weight:700;font-size:0.82rem;padding:10px 14px;border-radius:10px;text-decoration:none;">200W Solar &rarr;</a>
          <a id="campWaBtn" href="https://wa.me/?text=SG%20Camping%20Tent%20%26%20Power%20Sizer%20-%20https%3A%2F%2Fcamp.auraequip.com%2F" target="_blank" rel="noopener noreferrer" style="background:#dcfce7;color:#15803d;border:1px solid #bbf7d0;font-weight:700;font-size:0.82rem;padding:10px 14px;border-radius:10px;text-decoration:none;">💬 Share Result</a>
        </div>
      </div>
      </div>
    </details>
    <script>
      function calcCampSg(){
        var grp = document.getElementById('campGroup').value;
        var nights = Number(document.getElementById('campNights').value)||2;
        var tent = '2–3P Waterproof Pop-Up (2000mm+)';
        var url = '${tent2Url}';
        var wh = nights * 150;
        if (grp === '3-4') { tent = '4–6P Ventilated Family Tent'; url = '${tent4Url}'; wh = nights * 250; }
        else if (grp === '5+') { tent = '6–8P Cabin Tent + Hexagon Canopy'; url = '${tent4Url}'; wh = nights * 400; }
        var pwr = wh <= 200 ? '20,000mAh Bank / 200Wh Mini' : (wh <= 500 ? wh + 'Wh Power Station + 60W Solar' : wh + 'Wh+ Inverter + 200W Foldable Solar');
        document.getElementById('campTentOut').textContent = tent;
        document.getElementById('campPowerOut').textContent = pwr;
        document.getElementById('campRecBtn').href = url;
        var msg = encodeURIComponent('For our SG camping trip (' + grp + ' pax, ' + nights + ' nights): ' + tent + ' + ' + pwr + ' — Gear list: https://camp.auraequip.com/');
        document.getElementById('campWaBtn').href = 'https://wa.me/?text=' + msg;
      }
      calcCampSg();
    </script>
  </section>`;
  }

  return '';
}

function enhanceProductPagesOg(store, products) {
  const productsDir = path.join(store.dir, 'dist', 'products');
  if (!fs.existsSync(productsDir) || !Array.isArray(products)) return 0;
  const baseUrl = store.domain.replace(/\/+$/, '');
  const bySlug = new Map();
  for (const p of products) {
    if (p.slug) bySlug.set(`${p.slug}.html`, p);
  }

  let updated = 0;
  let waUpdated = 0;
  const files = fs.readdirSync(productsDir).filter(f => f.endsWith('.html'));
  for (const file of files) {
    const fullPath = path.join(productsDir, file);
    let html = fs.readFileSync(fullPath, 'utf8');
    let modified = false;

    const p = bySlug.get(file);
    const titleBase = p ? (p.title || p.name) : file.replace(/\.html$/, '').replace(/-/g, ' ');
    const price = p ? Number(p.priceSgd || p.price || 0) : 0;
    const priceLabel = price > 0 ? `S$${price.toFixed(2)}` : 'SGD';
    const pageUrl = `${baseUrl}/products/${file}`;

    if (!html.includes('og:title')) {
      const ogTitle = price > 0 ? `${titleBase} (S$${price.toFixed(2)}) — ${store.name}` : `${titleBase} — ${store.name}`;
      const ogDesc = (p && (p.rawDescription || p.shortDescription || p.description))
        ? String(p.rawDescription || p.shortDescription || p.description).slice(0, 180)
        : `Singapore review and live Amazon.sg Prime price for ${titleBase}.`;

      let ogImg = '';
      if (p && p.imageFile) {
        ogImg = `${baseUrl}/assets/products/${p.imageFile}`;
      } else if (p && p.localImage && !p.localImage.startsWith('http')) {
        ogImg = `${baseUrl}/${p.localImage.replace(/^\.?\//, '')}`;
      } else if (p && (p.officialImageUrl || p.image)) {
        ogImg = p.officialImageUrl || p.image;
      }

      const ogBlock = [
        html.includes('rel="canonical"') ? '' : `  <link rel="canonical" href="${escapeHtmlAttr(pageUrl)}">`,
        `  <meta property="og:type" content="product">`,
        `  <meta property="og:site_name" content="${escapeHtmlAttr(store.name)}">`,
        `  <meta property="og:title" content="${escapeHtmlAttr(ogTitle)}">`,
        `  <meta property="og:description" content="${escapeHtmlAttr(ogDesc)}">`,
        `  <meta property="og:url" content="${escapeHtmlAttr(pageUrl)}">`,
        ogImg ? `  <meta property="og:image" content="${escapeHtmlAttr(ogImg)}">` : '',
        `  <meta property="og:locale" content="en_SG">`,
        `  <meta name="twitter:card" content="summary_large_image">`,
        `  <meta name="twitter:title" content="${escapeHtmlAttr(ogTitle)}">`,
        `  <meta name="twitter:description" content="${escapeHtmlAttr(ogDesc)}">`,
        ogImg ? `  <meta name="twitter:image" content="${escapeHtmlAttr(ogImg)}">` : ''
      ].filter(Boolean).join('\n');

      html = html.replace('</head>', () => `${ogBlock}\n</head>`);
      modified = true;
      updated++;
    }

    // One-Click WhatsApp Share bar on product pages
    if (!html.includes('aura-wa-share')) {
      const waMsg = encodeURIComponent(`Check out this Singapore Amazon.sg pick (${priceLabel}): ${titleBase} — ${pageUrl}`);
      const waBlock = `    <div id="aura-wa-share" style="max-width:1080px;margin:18px auto 24px;padding:14px 18px;border-radius:12px;background:#f0fdf4;border:1px solid #bbf7d0;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
      <div style="font-size:0.86rem;color:#14532d;font-weight:600;">💬 Know someone in Singapore looking for this? Share this verified Amazon.sg pick on WhatsApp:</div>
      <a href="https://wa.me/?text=${waMsg}" target="_blank" rel="noopener noreferrer" style="background:#16a34a;color:#ffffff;font-weight:700;font-size:0.84rem;padding:9px 16px;border-radius:9px;text-decoration:none;white-space:nowrap;">💬 Share on WhatsApp &rarr;</a>
    </div>`;
      if (html.includes('<div class="mobile-sticky-cta">')) {
        html = html.replace('<div class="mobile-sticky-cta">', () => `${waBlock}\n    <div class="mobile-sticky-cta">`);
      } else if (html.includes('</main>')) {
        html = html.replace('</main>', () => `${waBlock}\n  </main>`);
      } else {
        html = html.replace('</body>', () => `${waBlock}\n</body>`);
      }
      modified = true;
      waUpdated++;
    }

    if (modified) fs.writeFileSync(fullPath, html, 'utf8');
  }
  return { updated, waUpdated };
}

const SEASONAL_CONFIG = {
  air: {
    accent: '#0284c7',
    niche: 'HDB dehumidifiers & HEPA purifiers',
    bannerBadge: '🌧️ DEC 2026 MONSOON & YEAR-END DEALS',
    bannerText: 'Northeast Monsoon humidity is peaking at 85%+. Check live Amazon.sg Prime prices on HDB dehumidifiers & HEPA purifiers.',
    guide: {
      slug: 'best-dehumidifier-drying-laundry-indoors-hdb-monsoon-singapore.html',
      eyebrow: 'HDB Service Yard & Monsoon Guide • Dec 2026',
      title: 'Best Dehumidifier & Air Purifier for Drying Laundry Indoors in HDB Flats (Singapore 2026)',
      desc: 'Stop musty indoor laundry and dampness during Singapore December monsoon rain. Compare top-rated Amazon.sg Prime dehumidifiers and HEPA purifiers for HDB service yards.',
      intro: 'During Singapore\'s Northeast Monsoon in November and December, clothes hung in HDB service yards can stay damp for 48+ hours and develop a persistent musty odour. Pairing closed-room dehumidification with strong HEPA airflow cuts drying time in half while stopping wall and wardrobe mould.',
      verdict: 'Run your dehumidifier or purifier inside a closed bedroom or service yard with the windows shut. Even a compact unit drops relative humidity below 55% within hours, preventing mildew on clothes and carpentry.',
      faqs: [
        ['How fast does a dehumidifier dry laundry in an HDB flat?', 'In a closed spare bedroom or service yard, a compressor dehumidifier typically dries a full rack of laundry in 4 to 6 hours during heavy Singapore rain without shrinking delicate fabrics.'],
        ['Should I leave the HDB service yard window open when running a dehumidifier?', 'No. Always close the windows and door so the unit only pulls moisture from your wet clothes instead of trying to dehumidify humid outdoor air.'],
        ['Do Amazon.sg dehumidifiers and purifiers work in Singapore?', 'Always check the voltage rating (220V–240V, 50Hz) and look for local Singapore delivery on Amazon.sg Prime for fast warranty support.']
      ]
    }
  },
  brew: {
    accent: '#b45309',
    niche: 'compact espresso machines & burr grinders',
    bannerBadge: '🎁 YEAR-END & CHRISTMAS COFFEE GIFTS',
    bannerText: 'Save on compact espresso machines, burr grinders & home barista gifts with fast Amazon.sg Prime delivery before Christmas.',
    guide: {
      slug: 'best-christmas-coffee-gifts-espresso-machines-singapore-2026.html',
      eyebrow: '12.12 & Christmas Gift Guide • Singapore 2026',
      title: 'Best Christmas Coffee & Espresso Machine Gifts in Singapore (12.12 Amazon SG Picks)',
      desc: 'Looking for a practical Christmas gift for coffee lovers in Singapore? Compare compact espresso machines, capsule brewers, and burr grinders with fast Amazon.sg Prime delivery.',
      intro: 'Home espresso machines and precision coffee gear are among the highest-value Christmas gifts in Singapore—saving S$6–S$8 per cafe latte every morning while fitting neatly on compact BTO kitchen counters.',
      verdict: 'For fuss-free daily lattes, pick a capsule espresso system like the Nespresso Vertuo Next or De\'Longhi Lattissima One. For hands-on coffee enthusiasts, a 20-bar stainless espresso machine with a steam wand delivers cafe-grade crema under S$200.',
      faqs: [
        ['What is the best espresso machine gift for a small BTO kitchen counter?', 'Slim-footprint models under 20cm wide—such as Nespresso Vertuo Next or compact 20-bar stainless steel espresso makers—fit easily beside an electric kettle without crowding the countertop.'],
        ['Will Amazon.sg Prime orders arrive before Christmas in Singapore?', 'In-stock Amazon.sg Prime items typically deliver within 1 to 3 business days across Singapore, making them ideal for mid-December gifting.'],
        ['How much can a home espresso machine save in Singapore?', 'Replacing one S$6.50 cafe iced latte per workday saves over S$1,500 per year—paying back a mid-range home espresso machine in under three months.']
      ]
    }
  },
  camp: {
    accent: '#059669',
    niche: 'waterproof tents & SG camping gear',
    bannerBadge: '⛺ DEC SCHOOL HOLIDAY CAMPING DEALS',
    bannerText: 'Planning an East Coast Park, Pasir Ris, or Pulau Ubin trip? Check live Amazon.sg Prime deals on waterproof tents & power gear.',
    guide: {
      slug: 'december-school-holiday-camping-checklist-east-coast-park-singapore.html',
      eyebrow: 'Dec School Holidays • Singapore Camping Guide',
      title: 'December School Holiday Camping Checklist for East Coast Park & Pulau Ubin (2026)',
      desc: 'Essential waterproof pop-up tents, rechargeable fans, and monsoon-ready camping gear for December school holiday camping in Singapore. Live Amazon.sg SGD prices.',
      intro: 'December school holidays are peak family camping season at East Coast Park (Areas D & G) and Pasir Ris Park—right in the middle of Singapore\'s monsoon rain. Choosing double-layer waterproof tents and high-airflow setups makes the difference between a memorable trip and a flooded midnight pack-up.',
      verdict: 'Prioritise a PU 2000mm–3000mm waterproof fly, full mesh inner ventilation, and a rechargeable tent fan. Order via Amazon.sg Prime at least 4 days before your NParks permit date.',
      faqs: [
        ['Do I need a permit to camp at East Coast Park in December?', 'Yes. Apply for a free NParks camping permit online via AXS or the NParks portal before setting up in designated zones (Areas D and G at East Coast Park).'],
        ['What tent waterproof rating do I need for December rain in Singapore?', 'Look for a minimum PU 2000mm–3000mm waterproof rainfly with taped seams and a raised bathtub floor to handle sudden tropical squalls.'],
        ['How do I keep a tent cool in Singapore humidity?', 'Choose a double-layer tent with full B3 mesh walls for cross-breeze and hang a 10,000mAh+ rechargeable camping fan inside the roof loop.']
      ]
    }
  },
  pet: {
    accent: '#0d9488',
    niche: 'WiFi pet feeders, GPS tags & cordless fountains',
    bannerBadge: '✈️ YEAR-END TRAVEL PET TECH DEALS',
    bannerText: 'Travelling for the December holidays? Check Amazon.sg Prime prices on WiFi camera pet feeders, GPS tags & cordless fountains.',
    guide: {
      slug: 'best-smart-pet-feeder-year-end-travel-singapore-2026.html',
      eyebrow: 'Year-End Travel & Holiday Guide • Singapore 2026',
      title: 'Best Smart Pet Feeders & Water Fountains for Year-End Travel from Singapore (2026)',
      desc: 'Keep cats and dogs fed, hydrated, and monitored on 1080p HD video during December trips or long workdays in Singapore. Compare top Amazon.sg Prime pet gadgets.',
      intro: 'Whether you are heading on a short Batam/JB getaway or working late during the year-end rush, a sealed WiFi automatic pet feeder with battery backup and desiccant moisture lock keeps kibble crisp in Singapore humidity and lets you check in live from your phone.',
      verdict: 'Choose a dual-power feeder (USB-C + D-cell battery backup) with a sealed rotor lid so ants and 85% humidity never spoil the kibble—paired with a 1080p camera for peace of mind.',
      faqs: [
        ['Will an automatic pet feeder keep working if my HDB power trips?', 'Models with dual power supply automatically switch to backup batteries during a power outage so scheduled meals still dispense on time.'],
        ['How do smart feeders keep ants out in Singapore?', 'Look for sealed desiccant bags inside the lid and tight silicone rotor gaskets that block both humidity and household ants.'],
        ['Can I talk to my cat or dog while overseas?', 'Camera-equipped models like the PETLIBRO 1080p Smart Feeder support two-way audio and motion alerts directly on iOS and Android over 5G/2.4G WiFi.']
      ]
    }
  },
  ergo: {
    accent: '#2563eb',
    niche: 'motorized standing desks & ergonomic chairs',
    bannerBadge: '🖥️ YEAR-END WFH UPGRADE DEALS',
    bannerText: 'Upgrade your HDB home office before 2027. Check live Amazon.sg Prime prices on motorized standing desks & monitor arms.',
    guide: {
      slug: 'best-12-12-standing-desk-home-office-deals-singapore-2026.html',
      eyebrow: '12.12 & Year-End WFH Guide • Singapore 2026',
      title: 'Best 12.12 & Year-End Standing Desk & Ergonomic WFH Deals in Singapore (2026)',
      desc: 'Compare compact electric standing desks and ergonomic workspace upgrades for HDB bedrooms and BTO study rooms. Verified Amazon.sg Prime SGD prices.',
      intro: 'Year-end sales are the best window to upgrade a cramped WFH table into an electric sit-stand workstation—with compact 80cm to 120cm frames engineered to fit HDB bedrooms without blocking wardrobe doors.',
      verdict: 'Measure your study nook first: 120x60cm is the sweet spot for dual monitors, while 80x48cm fits tight HDB bedrooms. Prioritize memory presets and integrated cable trays.',
      faqs: [
        ['What standing desk size fits an HDB bedroom?', 'An 80x48cm or 100x60cm frame fits comfortably beside a queen bed, while a 120x60cm desk is ideal for a dedicated BTO study room with dual monitors.'],
        ['Are electric standing desks noisy in a shared flat?', 'Modern motorized frames operate under 50dB—quieter than a normal conversation—so you can adjust heights during Zoom calls without disturbing housemates.'],
        ['Do Amazon.sg standing desks include local delivery?', 'Yes, all curated frames on ErgoDesk SG ship directly to Singapore doorsteps via Amazon.sg with transparent SGD pricing.']
      ]
    }
  },
  glow: {
    accent: '#7c3aed',
    niche: 'sapphire IPL handsets & LED therapy masks',
    bannerBadge: '✨ YEAR-END & CHRISTMAS BEAUTY TECH GIFTS',
    bannerText: 'Salon-grade IPL handsets & 7-colour LED therapy masks at Amazon.sg Prime prices—fast delivery across Singapore.',
    guide: {
      slug: 'best-christmas-beauty-tech-gifts-ipl-led-mask-singapore-2026.html',
      eyebrow: '12.12 & Christmas Beauty Guide • Singapore 2026',
      title: 'Best Christmas Beauty Tech Gifts in Singapore: IPL & LED Masks on Amazon SG (2026)',
      desc: 'Save hundreds vs Orchard Road salon packages. Compare top sapphire ice-cooling IPL handsets and red-light LED masks available on Amazon.sg Prime for Christmas 2026.',
      intro: 'At-home IPL hair removal handsets and clinical-wavelength LED face masks are top-selling Christmas gifts in Singapore—delivering salon-grade results at home for less than the cost of two Orchard Road clinic sessions.',
      verdict: 'Look for sapphire ice-cooling tips on IPL devices for pain-free treatments in warm weather, and dual red (630nm) + near-infrared (830nm) wavelengths on LED masks for collagen support.',
      faqs: [
        ['Is at-home IPL worth it compared to Singapore salon packages?', 'A typical salon IPL package in Singapore costs S$1,200–S$2,500, whereas a flagship home handset costs S$280–S$580 once and lasts for years of full-body touch-ups.'],
        ['Are LED therapy masks safe for humid Singapore skin?', 'Yes—lightweight medical-grade silicone masks with non-thermal LED wavelengths will not clog pores; simply wipe clean with a gentle alcohol-free cleanser after each 10-minute session.'],
        ['How fast is Amazon.sg delivery for Christmas gifts?', 'In-stock Prime devices typically arrive in 1 to 3 working days across Singapore.']
      ]
    }
  }
};

const FLAGSHIP_ADS_PAGES = [
  { storeId: 'glow', slug: 'braun-smart-ipl-silk-expert-pro-5-ipl5157', asin: 'B09WG9R7MY', shortName: 'Braun Silk·Expert Pro 5 IPL', fallbackPrice: 'S$581.37', accent: '#7c3aed' },
  { storeId: 'glow', slug: 'bestqool-photon-7-color-led-light-therapy-mask', asin: 'B09QQ8MWGT', shortName: 'Bestqool 7-Color LED Mask', fallbackPrice: 'S$386.89', accent: '#7c3aed' },
  { storeId: 'brew', slug: 'delonghi-nespresso-lattissima-one-capsule-machine', asin: 'B07TX8MT4F', shortName: "De'Longhi Lattissima One", fallbackPrice: 'S$480.00', accent: '#b45309' },
  { storeId: 'brew', slug: 'nespresso-vertuo-next-deluxe-creamy-white', asin: 'B0GKC1DJCK', shortName: 'Nespresso Vertuo Next Deluxe', fallbackPrice: 'S$336.95', accent: '#b45309' }
];

function loadAdsConfig(store) {
  const candidates = [
    path.join(store.dir, 'data', 'aura-ads-config.json'),
    path.join(__dirname, 'aura-ads-config.json')
  ];
  for (const p of candidates) {
    if (!fs.existsSync(p)) continue;
    try {
      const parsed = JSON.parse(fs.readFileSync(p, 'utf8'));
      if (parsed && typeof parsed === 'object') return parsed;
    } catch {}
  }
  return { tagId: '', conversionLabel: '' };
}

function buildSeasonalBanner(seasonal) {
  return `  <!-- AURA_SEASONAL_BANNER_START -->
  <div id="aura-1212-banner" style="background:linear-gradient(90deg,#0f172a 0%,#134e4a 100%);color:#f8fafc;padding:10px 16px;border-bottom:1px solid rgba(45,212,191,0.35);">
    <div style="max-width:1120px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;font-size:0.86rem;">
      <div><span style="background:#14b8a6;color:#042f2e;font-weight:800;padding:2px 8px;border-radius:999px;font-size:0.74rem;margin-right:8px;">${seasonal.bannerBadge}</span><span>${escapeHtmlAttr(seasonal.bannerText)}</span></div>
      <a href="./guides/${seasonal.guide.slug}" style="color:#5eead4;font-weight:800;text-decoration:none;white-space:nowrap;">Read Dec 2026 Buying Guide &rarr;</a>
    </div>
  </div>
  <!-- AURA_SEASONAL_BANNER_END -->`;
}

function buildAutoPromoScript(seasonal) {
  return `<script id="aura-auto-promo">
(function(){
  try {
    var now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Singapore' }));
    var m = now.getMonth() + 1, d = now.getDate(), y = now.getFullYear();
    var md = m * 100 + d;
    var badge = '', text = '';
    var niche = ${JSON.stringify(seasonal.niche)};
    if (md >= 1201 && md <= 1213) {
      badge = '🔥 12.12 MEGA SALE LIVE';
      text = 'Check live 12.12 Amazon.sg Prime deals on ' + niche + ' with fast local SG delivery.';
    } else if (md >= 1214 && md <= 1225) {
      badge = '🎄 CHRISTMAS GIFT DEALS';
      text = 'Last-minute Christmas Prime deals on ' + niche + ' — fast 1–3 day delivery across Singapore.';
    } else if (md >= 1226 || md <= 105) {
      badge = '🎆 NEW YEAR ' + (m === 12 ? y + 1 : y) + ' DEALS';
      text = 'Start the new year upgraded — check live Amazon.sg Prime prices on ' + niche + '.';
    } else if (md >= 106 && md <= 215) {
      badge = '🧧 CNY HOME PREP DEALS';
      text = 'Get your HDB/BTO ready for Chinese New Year — live Amazon.sg Prime offers on ' + niche + '.';
    } else if (md >= 601 && md <= 630) {
      badge = '🛍️ GREAT SINGAPORE SALE (GSS)';
      text = 'Mid-year 6.6 & GSS Amazon.sg Prime markdowns on ' + niche + '.';
    } else if (md >= 701 && md <= 720) {
      badge = '⚡ AMAZON PRIME DAY SG';
      text = 'Prime Day Singapore specials live now on ' + niche + ' with fast local delivery.';
    } else if (md >= 801 && md <= 812) {
      badge = '🇸🇬 8.8 NATIONAL DAY DEALS';
      text = 'Celebrate with 8.8 National Day Amazon.sg Prime offers on ' + niche + '.';
    } else if (md >= 1101 && md <= 1112) {
      badge = '🔥 11.11 SINGLES DAY SALE';
      text = '11.11 Mega Sale prices live on Amazon.sg for ' + niche + '.';
    } else if (md >= 1119 && md <= 1130) {
      badge = '🏷️ BLACK FRIDAY & CYBER MONDAY';
      text = 'Biggest Amazon.sg deals of the year on ' + niche + ' — check live Prime prices.';
    } else {
      var dd = m + '.' + m;
      var weekNum = Math.ceil(d / 7);
      if (d <= m + 2) {
        badge = '🔥 ' + dd + ' MONTHLY SALE LIVE';
        text = dd + ' Amazon.sg Prime deals on ' + niche + ' — updated for Singapore shoppers.';
      } else {
        badge = '🇸🇬 WEEK ' + weekNum + ' SG PRIME PICKS';
        text = 'Weekly verified Amazon.sg Prime price drops on ' + niche + ' (' + now.toLocaleString('en-SG', { month: 'short' }) + ' ' + y + ').';
      }
    }
    var b = document.getElementById('aura-1212-banner');
    if (b) {
      var spans = b.querySelectorAll('span');
      if (spans[0]) spans[0].textContent = badge;
      if (spans[1]) spans[1].textContent = text;
    }
  } catch (e) {}
})();
</script>`;
}

function ensureSeasonalGuide(store, seasonal, products) {
  const guidesDir = path.join(store.dir, 'dist', 'guides');
  if (!fs.existsSync(guidesDir)) fs.mkdirSync(guidesDir, { recursive: true });
  const list = Array.isArray(products) ? products : [];
  const inStock = list.filter(p => p.inStock !== false);
  const topProducts = (inStock.length >= 3 ? inStock : list).slice(0, 3);
  if (topProducts.length === 0) return;

  const g = seasonal.guide;
  const baseUrl = store.domain.replace(/\/+$/, '');
  const canonical = `${baseUrl}/guides/${g.slug}`;
  const todayIso = new Date().toISOString().slice(0, 10);
  const heroImg = topProducts[0]?.imageFile ? `${baseUrl}/assets/products/${topProducts[0].imageFile}` : `${baseUrl}/`;

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: g.title,
    description: g.desc,
    datePublished: '2026-12-09',
    dateModified: todayIso,
    inLanguage: 'en-SG',
    author: { '@type': 'Organization', name: store.name },
    publisher: { '@type': 'Organization', name: 'AuraEquip Singapore', url: 'https://auraequip.com/' },
    mainEntityOfPage: canonical
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: g.faqs.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a }
    }))
  };

  const rowsHtml = topProducts.map((p, idx) => {
    const price = p.priceSgd || p.price || '';
    const priceStr = price ? `S$${Number(price).toFixed(2)}` : 'Check Live Price';
    const url = p.affiliateUrl && p.affiliateUrl.includes('tag=pettechsg-22')
      ? p.affiliateUrl
      : `https://www.amazon.sg/dp/${p.asin}/?tag=pettechsg-22&linkCode=ogi&th=1&psc=1`;
    const badge = idx === 0 ? '🏆 Best Overall' : idx === 1 ? '💎 Best Value' : '⚡ Top Rated';
    return `<tr>
      <td style="padding:14px 12px;border-bottom:1px solid #e2e8f0;">
        <div style="font-size:0.72rem;font-weight:800;color:${seasonal.accent};margin-bottom:4px;">${badge}</div>
        <div style="font-weight:700;color:#0f172a;line-height:1.35;">${escapeHtmlAttr(p.title || p.name)}</div>
      </td>
      <td style="padding:14px 12px;border-bottom:1px solid #e2e8f0;font-weight:800;color:#0f172a;white-space:nowrap;">${priceStr}</td>
      <td style="padding:14px 12px;border-bottom:1px solid #e2e8f0;white-space:nowrap;">
        <a href="${escapeHtmlAttr(url)}" target="_blank" rel="nofollow sponsored noopener noreferrer" style="display:inline-block;background:${seasonal.accent};color:#ffffff;padding:8px 14px;border-radius:8px;font-weight:700;font-size:0.84rem;text-decoration:none;">Check Amazon.sg &rarr;</a>
      </td>
    </tr>`;
  }).join('\n');

  const faqHtml = g.faqs.map(([q, a]) => `
    <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;padding:16px 18px;margin-bottom:12px;">
      <h3 style="margin:0 0 6px;font-size:1rem;color:#0f172a;">${escapeHtmlAttr(q)}</h3>
      <p style="margin:0;color:#334155;font-size:0.94rem;line-height:1.6;">${escapeHtmlAttr(a)}</p>
    </div>`).join('\n');

  const topUrl = topProducts[0]?.affiliateUrl || `${baseUrl}/`;

  const guideHtml = `<!DOCTYPE html>
<html lang="en-SG">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtmlAttr(g.title)}</title>
  <meta name="description" content="${escapeHtmlAttr(g.desc)}">
  <link rel="canonical" href="${escapeHtmlAttr(canonical)}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="${escapeHtmlAttr(store.name)}">
  <meta property="og:title" content="${escapeHtmlAttr(g.title)}">
  <meta property="og:description" content="${escapeHtmlAttr(g.desc)}">
  <meta property="og:url" content="${escapeHtmlAttr(canonical)}">
  <meta property="og:image" content="${escapeHtmlAttr(heroImg)}">
  <meta property="og:locale" content="en_SG">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtmlAttr(g.title)}">
  <meta name="twitter:description" content="${escapeHtmlAttr(g.desc)}">
  <script type="application/ld+json">${JSON.stringify(articleLd)}</script>
  <script type="application/ld+json">${JSON.stringify(faqLd)}</script>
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
      <a href="../index.html" style="font-weight:800;font-size:1.05rem;color:#0f172a;text-decoration:none;">🇸🇬 ${escapeHtmlAttr(store.name)}</a>
      <a href="../index.html#productGrid" style="font-size:0.84rem;font-weight:700;color:${seasonal.accent};text-decoration:none;">Browse All Models &rarr;</a>
    </div>
  </header>

  <main class="wrap">
    <div style="font-size:0.78rem;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:${seasonal.accent};margin-bottom:8px;">${escapeHtmlAttr(g.eyebrow)}</div>
    <h1 style="font-size:clamp(1.65rem,3.8vw,2.25rem);line-height:1.2;margin:0 0 14px;color:#0f172a;">${escapeHtmlAttr(g.title)}</h1>
    <p style="font-size:1.02rem;line-height:1.65;color:#334155;margin:0 0 18px;">${escapeHtmlAttr(g.intro)}</p>

    <div style="background:#f0fdfa;border:1px solid #99f6e4;border-radius:14px;padding:16px 18px;margin-bottom:22px;">
      <div style="font-size:0.76rem;font-weight:800;text-transform:uppercase;color:#0f766e;margin-bottom:4px;">⚡ Quick Verdict for Singapore Buyers</div>
      <p style="margin:0;color:#0f172a;font-size:0.95rem;line-height:1.55;">${escapeHtmlAttr(g.verdict)}</p>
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

    <h2 style="font-size:1.25rem;margin:28px 0 12px;">Frequently Asked Questions (Singapore)</h2>
${faqHtml}

    <div style="margin-top:28px;padding:18px;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <div>
        <div style="font-weight:800;color:#0f172a;">Want to compare every model in ${escapeHtmlAttr(store.name)}?</div>
        <div style="font-size:0.86rem;color:#64748b;">All links include verified Amazon.sg stock checks and transparent SGD pricing.</div>
      </div>
      <a href="../index.html" style="background:#0f172a;color:#ffffff;padding:10px 16px;border-radius:10px;font-weight:700;font-size:0.88rem;text-decoration:none;">Explore Full Catalog &rarr;</a>
    </div>

    <p style="font-size:0.78rem;color:#64748b;margin-top:22px;line-height:1.5;">Affiliate Disclosure: ${escapeHtmlAttr(store.name)} is a participant in the Amazon Services LLC Associates Program. As an Amazon Associate we earn from qualifying purchases at no extra cost to you.</p>
  </main>

  <div class="sticky-bar">
    <div style="font-size:0.82rem;font-weight:800;color:#0f172a;">🔥 Top Pick on Amazon.sg</div>
    <a href="${escapeHtmlAttr(topUrl)}" target="_blank" rel="nofollow sponsored noopener noreferrer" style="background:${seasonal.accent};color:#ffffff;padding:8px 14px;border-radius:8px;font-weight:700;font-size:0.82rem;text-decoration:none;">Check Live Price &rarr;</a>
  </div>
</body>
</html>`;

  fs.writeFileSync(path.join(guidesDir, g.slug), guideHtml, 'utf8');
}

function enhanceFlagshipAdsPages(store, products) {
  const adsConfig = loadAdsConfig(store);
  const flagships = FLAGSHIP_ADS_PAGES.filter(f => f.storeId === store.id);
  if (flagships.length === 0) return 0;

  let count = 0;
  for (const cfg of flagships) {
    const filePath = path.join(store.dir, 'dist', 'products', `${cfg.slug}.html`);
    if (!fs.existsSync(filePath)) continue;

    const prod = (Array.isArray(products) ? products : []).find(p => p.asin === cfg.asin);
    const livePrice = prod && Number(prod.priceSgd || prod.price) > 0
      ? `S$${Number(prod.priceSgd || prod.price).toFixed(2)}`
      : cfg.fallbackPrice;
    const amazonUrl = (prod && prod.affiliateUrl && prod.affiliateUrl.includes('tag=pettechsg-22'))
      ? prod.affiliateUrl
      : `https://www.amazon.sg/dp/${cfg.asin}/?tag=pettechsg-22&linkCode=ogi&th=1&psc=1`;

    let html = fs.readFileSync(filePath, 'utf8');

    html = html.replace(
      /rel="nofollow noopener" class="btn-ergo-primary"/g,
      `rel="nofollow sponsored noopener noreferrer" data-aura-track="amazon_cta_primary" data-aura-asin="${cfg.asin}" class="btn-ergo-primary"`
    );

    const primeBlock = `<!-- AURA_PRIME_BOUNTY_START -->
          <div style="margin-top: 12px; padding: 11px 12px; background: #f0fdfa; border: 1px solid #99f6e4; border-radius: 10px; text-align: center;">
            <div style="font-size: 0.76rem; font-weight: 800; color: #0f766e; margin-bottom: 4px;">⚡ Want Free 1-Day Delivery in Singapore?</div>
            <a href="https://www.amazon.sg/tryprimefree?tag=pettechsg-22" target="_blank" rel="nofollow sponsored noopener noreferrer" data-aura-track="prime_bounty" data-aura-asin="${cfg.asin}" style="font-size: 0.8rem; font-weight: 700; color: #0369a1; text-decoration: underline;">
              Try Amazon Prime SG Free for 30 Days &rarr;
            </a>
          </div>
          <!-- AURA_PRIME_BOUNTY_END -->`;
    html = html.replace(/\s*<!-- AURA_PRIME_BOUNTY_START -->[\s\S]*?<!-- AURA_PRIME_BOUNTY_END -->/g, '');
    html = html.replace(/(Check Deal on Amazon\.sg &rarr;\s*<\/a>)/, (_m, g1) => `${g1}\n${primeBlock}`);

    const trackerBlock = `<!-- AURA_ADS_UPGRADE_START -->
  <style>
    .aura-mobile-cta { display: none; position: fixed; bottom: 0; left: 0; right: 0; background: #ffffff; border-top: 1px solid #e2e8f0; padding: 10px 14px; z-index: 999; box-shadow: 0 -6px 20px rgba(15,23,42,0.12); align-items: center; justify-content: space-between; gap: 10px; }
    @media (max-width: 820px) { body { padding-bottom: 74px; } .aura-mobile-cta { display: flex; } }
  </style>
  <div class="aura-mobile-cta">
    <div style="min-width:0;">
      <div style="font-size:0.78rem;font-weight:800;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtmlAttr(cfg.shortName)}</div>
      <div style="font-size:0.84rem;font-weight:800;color:${cfg.accent};">${escapeHtmlAttr(livePrice)} <span style="font-size:0.7rem;color:#059669;font-weight:700;">• Prime SG</span></div>
    </div>
    <a href="${escapeHtmlAttr(amazonUrl)}" target="_blank" rel="nofollow sponsored noopener noreferrer" data-aura-track="amazon_cta_mobile" data-aura-asin="${cfg.asin}" style="background:${cfg.accent};color:#ffffff;padding:10px 16px;border-radius:10px;font-weight:800;font-size:0.82rem;text-decoration:none;white-space:nowrap;">Check Amazon.sg &rarr;</a>
  </div>
  <script id="aura-ads-tracker">
  (function(){
    window.AURA_ADS_CONFIG = ${JSON.stringify({ tagId: adsConfig.tagId || '', conversionLabel: adsConfig.conversionLabel || '' })};
    if (window.AURA_ADS_CONFIG.tagId) {
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtag/js?id=' + window.AURA_ADS_CONFIG.tagId;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function(){ window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', window.AURA_ADS_CONFIG.tagId);
    }
    try {
      var now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Singapore' }));
      var md = (now.getMonth() + 1) * 100 + now.getDate();
      var lbl = '🇸🇬 Amazon Singapore Live Deal';
      if (md >= 1201 && md <= 1213) lbl = '🔥 12.12 Mega Sale — Amazon.sg Live Deal';
      else if (md >= 1214 && md <= 1225) lbl = '🎄 Christmas Prime Deal — Amazon.sg';
      else if (md >= 1226 || md <= 105) lbl = '🎆 New Year Prime Deal — Amazon.sg';
      else if (md >= 106 && md <= 215) lbl = '🧧 CNY Home Prep Deal — Amazon.sg';
      var eye = document.querySelector('.buy-eyebrow');
      if (eye) eye.textContent = lbl;
    } catch (e) {}
    document.addEventListener('click', function(e){
      var a = e.target.closest('a[href*="amazon.sg"]');
      if (!a) return;
      var trackType = a.getAttribute('data-aura-track') || 'amazon_outbound';
      if (typeof window.gtag === 'function' && window.AURA_ADS_CONFIG.tagId) {
        if (window.AURA_ADS_CONFIG.conversionLabel) {
          window.gtag('event', 'conversion', { send_to: window.AURA_ADS_CONFIG.tagId + '/' + window.AURA_ADS_CONFIG.conversionLabel });
        }
        window.gtag('event', 'outbound_amazon_click', { event_category: trackType, event_label: '${cfg.asin}' });
      }
    });
  })();
  </script>
  <!-- AURA_ADS_UPGRADE_END -->`;

    html = html.replace(/\s*<!-- AURA_ADS_UPGRADE_START -->[\s\S]*?<!-- AURA_ADS_UPGRADE_END -->/g, '');
    html = html.replace('</body>', () => `${trackerBlock}\n</body>`);
    fs.writeFileSync(filePath, html, 'utf8');
    count++;
  }
  return count;
}

function enhanceStore(store) {
  const distDir = path.join(store.dir, 'dist');
  const indexPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexPath)) return;

  const seedPath = path.join(store.dir, 'data', 'products-seed.json');
  const products = fs.existsSync(seedPath) ? JSON.parse(fs.readFileSync(seedPath, 'utf8')) : [];

  let html = fs.readFileSync(indexPath, 'utf8');
  const baseUrl = store.domain.replace(/\/+$/, '');

  // 0. Ensure seasonal buyer guide & top deal banner
  const seasonal = SEASONAL_CONFIG[store.id];
  if (seasonal) {
    ensureSeasonalGuide(store, seasonal, products);
    const bannerBlock = buildSeasonalBanner(seasonal);
    html = html.replace(/\s*<!-- AURA_SEASONAL_BANNER_START -->[\s\S]*?<!-- AURA_SEASONAL_BANNER_END -->/g, '');
    html = html.replace(/\s*<div id="aura-1212-banner"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/i, '');
    if (/<body[^>]*>/i.test(html)) {
      html = html.replace(/(<body[^>]*>)/i, (_m, g1) => `${g1}\n${bannerBlock}`);
    }
  }

  // 1. Ensure canonical + Open Graph + Twitter Cards
  if (!html.includes('og:title')) {
    const ogBlock = [
      html.includes('rel="canonical"') ? '' : `  <link rel="canonical" href="${baseUrl}/">`,
      `  <meta property="og:type" content="website">`,
      `  <meta property="og:site_name" content="${store.name}">`,
      `  <meta property="og:title" content="${store.ogTitle}">`,
      `  <meta property="og:description" content="${store.ogDesc}">`,
      `  <meta property="og:url" content="${baseUrl}/">`,
      `  <meta property="og:locale" content="en_SG">`,
      `  <meta name="twitter:card" content="summary_large_image">`,
      `  <meta name="twitter:title" content="${store.ogTitle}">`,
      `  <meta name="twitter:description" content="${store.ogDesc}">`
    ].filter(Boolean).join('\n');
    html = html.replace('</head>', () => `${ogBlock}\n</head>`);
  }

  // 2. Ensure JSON-LD WebSite schema
  if (!html.includes('application/ld+json')) {
    const ldBlock = `  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "${store.name}",
    "url": "${baseUrl}/",
    "description": "${store.ogDesc}",
    "inLanguage": "en-SG"
  }
  </script>`;
    html = html.replace('</head>', () => `${ldBlock}\n</head>`);
  }

  // 3. Ensure RSS autodiscovery link & Pinterest Domain Verification
  if (!html.includes('application/rss+xml')) {
    html = html.replace('</head>', () => `  <link rel="alternate" type="application/rss+xml" title="${store.name} RSS Feed" href="./feed.xml">\n</head>`);
  }
  if (!html.includes('p:domain_verify')) {
    html = html.replace('</head>', () => `  <meta name="p:domain_verify" content="478f0f0d81f0478111fa76aed46897ed"/>\n</head>`);
  }

  // 3.5 Ensure Above-the-Fold Quick-Buy Top 3 Picks Strip (always refresh so WhatsApp links stay synced)
  const quickStrip = buildQuickBuyStrip(store, products);
  if (quickStrip) {
    if (html.includes('<section id="aura-quick-picks"')) {
      html = html.replace(/  <section id="aura-quick-picks"[\s\S]*?<\/section>/, () => quickStrip);
    } else if (html.includes('</section>')) {
      html = html.replace('</section>', () => `</section>\n${quickStrip}`);
    }
  }

  // 3.6 Ensure Interactive Singapore Mini-Calculator right below #aura-quick-picks (brew, air, glow)
  const calcHtml = buildMiniCalculator(store, products);
  if (calcHtml) {
    if (html.includes('<section id="aura-sg-calculator"')) {
      html = html.replace(/  <section id="aura-sg-calculator"[\s\S]*?<\/section>/, () => calcHtml);
    } else if (html.includes('<section id="aura-quick-picks"')) {
      html = html.replace(/(<section id="aura-quick-picks"[\s\S]*?<\/section>)/, (m) => `${m}\n${calcHtml}`);
    } else if (html.includes('</section>')) {
      html = html.replace('</section>', () => `</section>\n${calcHtml}`);
    }
  }

  // 4. Ensure Cross-Store Internal Linking bar
  if (!html.includes('aura-network-crosslinks')) {
    const siblingLinks = STORES
      .filter(s => s.id !== store.id)
      .map(s => `<a href="${s.domain}/" style="color:#0f766e;text-decoration:none;font-weight:600;padding:4px 10px;border-radius:999px;background:rgba(15,118,110,0.08);font-size:0.82rem;">${s.label}</a>`)
      .join(' ');
    const crossBlock = `  <section id="aura-network-crosslinks" style="max-width:1120px;margin:28px auto 12px;padding:18px 20px;border-radius:14px;background:rgba(15,23,42,0.04);border:1px solid rgba(15,23,42,0.09);text-align:center;">
    <div style="font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#475569;margin-bottom:10px;">More from AuraEquip Singapore Network &bull; <a href="https://auraequip.com/" style="color:#0f766e;text-decoration:underline;">View All 6 Stores</a></div>
    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;">${siblingLinks}</div>
  </section>`;
    if (html.includes('</footer>')) {
      html = html.replace('</footer>', () => `${crossBlock}\n</footer>`);
    } else {
      html = html.replace('</body>', () => `${crossBlock}\n</body>`);
    }
  }

  // 4.5 Ensure auto-updating SG seasonal/weekly promo calendar script
  if (seasonal) {
    const autoPromo = buildAutoPromoScript(seasonal);
    html = html.replace(/\s*<script id="aura-auto-promo">[\s\S]*?<\/script>/i, '');
    html = html.replace('</body>', () => `${autoPromo}\n</body>`);
  }

  fs.writeFileSync(indexPath, html, 'utf8');

  // 5. Ensure IndexNow key file & CNAME & .nojekyll
  fs.writeFileSync(path.join(distDir, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY, 'utf8');
  const domainHost = baseUrl.replace(/^https?:\/\//, '');
  if (!fs.existsSync(path.join(distDir, 'CNAME'))) {
    fs.writeFileSync(path.join(distDir, 'CNAME'), `${domainHost}\n`, 'utf8');
  }
  if (!fs.existsSync(path.join(distDir, '.nojekyll'))) {
    fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf8');
  }

  // 6. Regenerate fresh RSS feed.xml
  const rssCount = generateRss(store);

  // 7. Inject Product-Level Open Graph & WhatsApp Share on all dist/products/*.html
  const prodStats = enhanceProductPagesOg(store, products);

  // 8. Inject Flagship Google Ads Landing Page Upgrades (Prime bounty, mobile CTA, outbound click tracker)
  const flagshipCount = enhanceFlagshipAdsPages(store, products);

  console.log(` ✔ [Post-Build SEO+CTR] ${store.name}: Banner+AutoPromo + Quick-Buy+WA${calcHtml ? '+Calc' : ''} + OG/JSON-LD + CrossLinks + IndexNow + RSS (${rssCount}) + ProdOG(+${prodStats.updated})/WA(+${prodStats.waUpdated})${flagshipCount ? ` + FlagshipAds(${flagshipCount})` : ''}.`);
}

function generateMasterHubFeed() {
  const hubDir = 'C:\\AI\\SG-Affiliate-Hub';
  const allItems = [];
  let idx = 0;

  for (const store of STORES) {
    const seedPath = path.join(store.dir, 'data', 'products-seed.json');
    if (!fs.existsSync(seedPath)) continue;
    const products = JSON.parse(fs.readFileSync(seedPath, 'utf8'));
    const baseUrl = store.domain.replace(/\/+$/, '');
    for (const p of (Array.isArray(products) ? products : [])) {
      const title = p.title || p.name || 'Curated Singapore Pick';
      const price = Number(p.priceSgd || p.price || 0);
      const priceLabel = price > 0 ? `S$${price.toFixed(2)}` : 'Check Live SGD Price';
      const slug = p.slug || '';
      const link = slug ? `${baseUrl}/products/${slug}.html` : `${baseUrl}/`;
      const desc = p.rawDescription || p.shortDescription || p.description ||
        `${title} — Curated by ${store.name} for Singapore Amazon.sg Prime delivery (${priceLabel}).`;
      let imgUrl = '';
      if (p.imageFile) imgUrl = `${baseUrl}/assets/products/${p.imageFile}`;
      else if (p.localImage && !p.localImage.startsWith('http')) imgUrl = `${baseUrl}/${p.localImage.replace(/^\.?\//, '')}`;
      else if (p.officialImageUrl || p.image) imgUrl = p.officialImageUrl || p.image;

      const pubDate = new Date(Date.now() - idx * 1800 * 1000).toUTCString();
      idx++;
      allItems.push(`    <item>
      <title>${xmlEscape(`[${store.name}] ${title} (${priceLabel} — Amazon.sg)`)}</title>
      <link>${xmlEscape(link)}</link>
      <guid isPermaLink="true">${xmlEscape(link)}</guid>
      <category>${xmlEscape(store.name)}</category>
      <pubDate>${pubDate}</pubDate>
      <description>${xmlEscape(desc)}</description>${imgUrl ? `\n      <enclosure url="${xmlEscape(imgUrl)}" type="image/jpeg" />` : ''}
    </item>`);
    }
  }

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>AuraEquip Singapore — Master Curated Hardware &amp; Deals Feed (All 6 Stores)</title>
    <link>https://auraequip.com/</link>
    <description>All ${allItems.length} curated Singapore product reviews &amp; Amazon.sg Prime picks across CampTech, PureAir, BrewTech, PetTech, ErgoDesk, and GlowDevice SG.</description>
    <language>en-sg</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="https://auraequip.com/feed.xml" rel="self" type="application/rss+xml" />
${allItems.join('\n')}
  </channel>
</rss>
`;

  fs.writeFileSync(path.join(hubDir, 'feed.xml'), rssXml, 'utf8');
  const hubDist = path.join(hubDir, 'dist');
  if (fs.existsSync(hubDist)) {
    fs.writeFileSync(path.join(hubDist, 'feed.xml'), rssXml, 'utf8');
  }
  console.log(` ✔ [Master RSS] Generated https://auraequip.com/feed.xml with ${allItems.length} items across 6 stores.`);
}

function generateSitemap(store) {
  const distDir = path.join(store.dir, 'dist');
  if (!fs.existsSync(distDir)) return 0;

  const baseUrl = store.domain.replace(/\/+$/, '');
  const todayIso = new Date().toISOString().slice(0, 10);
  const urls = [];

  if (fs.existsSync(path.join(distDir, 'index.html'))) {
    urls.push({ loc: `${baseUrl}/`, priority: '1.0' });
  }

  for (const sub of ['guides', 'category', 'products']) {
    const subDir = path.join(distDir, sub);
    if (!fs.existsSync(subDir)) continue;
    const priority = sub === 'products' ? '0.8' : '0.85';
    const files = fs.readdirSync(subDir).filter(f => f.endsWith('.html')).sort();
    for (const f of files) {
      urls.push({ loc: `${baseUrl}/${sub}/${f}`, priority });
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${xmlEscape(u.loc)}</loc><lastmod>${todayIso}</lastmod><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf8');

  const robotsPath = path.join(distDir, 'robots.txt');
  if (!fs.existsSync(robotsPath)) {
    fs.writeFileSync(robotsPath, `User-agent: *\nAllow: /\nDisallow: /dashboard/\nDisallow: /admin/\n\nSitemap: ${baseUrl}/sitemap.xml\n`, 'utf8');
  }
  return urls.length;
}

function main() {
  const filterId = process.argv[2];
  let storeRootOverride = process.argv[3] && !process.argv[3].startsWith('--') ? process.argv[3] : null;
  const rootFlagIdx = process.argv.indexOf('--root');
  if (rootFlagIdx !== -1 && process.argv[rootFlagIdx + 1]) {
    storeRootOverride = process.argv[rootFlagIdx + 1];
  }

  const rawTargets = filterId ? STORES.filter(s => s.id === filterId) : STORES;
  const targets = rawTargets.map(s => {
    if (filterId && storeRootOverride) return { ...s, dir: storeRootOverride };
    if (filterId && !fs.existsSync(s.dir)) return { ...s, dir: process.cwd() };
    return s;
  });

  for (const s of targets) {
    enhanceStore(s);
  }
  if (!storeRootOverride && fs.existsSync('C:\\AI\\SG-Affiliate-Hub\\index.html')) {
    generateMasterHubFeed();
  }
  try {
    const { runForStores } = require('./generate-longtail-guides.js');
    const resolvedRoot = (filterId && targets[0]) ? targets[0].dir : storeRootOverride;
    runForStores(filterId, resolvedRoot);
  } catch (err) {
    console.warn(`[Post-Build SEO] Long-tail guide hook warning: ${err.message}`);
  }
  for (const s of targets) {
    const smCount = generateSitemap(s);
    console.log(` ✔ [Sitemap Sync] ${s.name}: ${smCount} live URLs written to dist/sitemap.xml`);
  }
}

main();
