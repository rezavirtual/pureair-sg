import fs from 'fs';

let content = fs.readFileSync('C:\\AI\\PureAir-SG\\src\\site-builder.js', 'utf-8');

// 1. Update writeNetlifyConfigs
content = content.replace(
  /Cache-Control = "public, max-age=31536000, immutable"/g,
  'Cache-Control = "public, max-age=0, must-revalidate"'
);

// 2. Add inline styles to renderProductCard
content = content.replace(
  /<div class="card-media-wrapper">[\s\S]*?<a href="\$\{detailLink\}" class="card-media-link">[\s\S]*?<img src="\$\{imgSrc\}" alt="\$\{p\.title\}" class="card-img" loading="lazy" onerror="this\.src='\$\{p\.officialImageUrl\}'">[\s\S]*?<\/a>[\s\S]*?<\/div>/,
  `<div class="card-media-wrapper" style="position: relative; height: 260px; background: #ffffff; overflow: hidden; display: flex; align-items: center; justify-content: center; box-sizing: border-box;">
        <span class="card-brand-badge">\${p.brand}</span>
        <span class="card-tier-pill \${p.isHighTicket ? 'tier-anchor' : 'tier-trigger'}">
          \${p.isHighTicket ? 'Premium Pick' : 'Popular Pick'}
        </span>
        <a href="\${detailLink}" class="card-media-link" style="display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; padding: 42px 18px 16px 18px; box-sizing: border-box; text-decoration: none;">
          <img src="\${imgSrc}" alt="\${p.title}" class="card-img" style="max-width: 100%; max-height: 100%; width: auto; height: auto; object-fit: contain; margin: auto; display: block;" loading="lazy" onerror="this.src='\${p.officialImageUrl}'">
        </a>
      </div>`
);

// 3. Cache-bust styles.css across all page templates
content = content.replace(/assets\/styles\.css/g, 'assets/styles.css?v=20261104_v3');

// 4. Update CSS rules with !important for maximum resilience
content = content.replace(
  /\.card-img \{[\s\S]*?transition: transform 0\.3s cubic-bezier\(0\.16, 1, 0\.3, 1\);\s*\}/,
  `.card-img {
  max-width: 100% !important;
  max-height: 100% !important;
  width: auto !important;
  height: auto !important;
  object-fit: contain !important;
  margin: auto !important;
  display: block !important;
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}`
);

// 5. Update mobile media queries with !important
content = content.replace(
  /\.card-img \{\s*max-height: 185px;\s*\}/,
  `.card-img {
    max-height: 180px !important;
    max-width: 90% !important;
  }`
);

content = content.replace(
  /\.card-img \{\s*max-height: 170px;\s*\}/,
  `.card-img {
    max-height: 160px !important;
    max-width: 85% !important;
  }`
);

fs.writeFileSync('C:\\AI\\PureAir-SG\\src\\site-builder.js', content, 'utf-8');
console.log('PureAir SG site-builder.js patched with permanent inline & cache-busted fix!');
