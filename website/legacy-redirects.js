const fs = require('fs');
const path = require('path');

const retiredDocs = [
  'Wasm_Operation_Principle',
  'WASM_Smart_Contract',
  'Wasm_Dev_Manual',
  'Wasm_Contract_Dev_Costs',
  'Wasm_Contract_Best_Practice',
  'Wasm_Contract_API',
  ...Array.from({ length: 9 }, (_, i) => 'WASM_Contract_' + (i + 1)),
];

// GitHub Pages serves static files. Keep old bookmarks working without
// publishing retired content in the sidebar, search index, or sitemap.
module.exports = function legacyRedirects() {
  return {
    name: 'legacy-redirects',
    getClientModules() {
      return [require.resolve('./src/legacy-anchors')];
    },
    postBuild({ outDir, baseUrl, i18n }) {
      const lang = i18n.currentLocale;
      const title = lang === 'zh-CN' ? 'v1.6.0 兼容性变更' : 'v1.6.0 compatibility changes';
      const target = baseUrl + 'Compatibility_1_6_0/';
      const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <title>${title} | PlatON</title>
  <meta name="robots" content="noindex">
  <meta http-equiv="refresh" content="0;url=${target}">
  <link rel="canonical" href="${target}">
</head>
<body><a href="${target}">${title}</a></body>
</html>
`;
      for (const id of retiredDocs) {
        const dir = path.join(outDir, id);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, 'index.html'), html);
      }
    },
  };
};
