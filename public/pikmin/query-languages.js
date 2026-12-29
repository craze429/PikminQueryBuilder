// 以既有的繁中 data-text 為鍵，讓舊版儲存的搜尋字串也能切換語言。
const DEFAULT_QUERY_LANGUAGE = 'zh-Hant';
const QUERY_KEYWORDS = {
  'zh-Hant': new Map(), // 繁中直接使用原本的關鍵字
  en: new Map(Object.entries({
    葉子: 'leaf',
    花苞: 'bud',
    開花: 'bloom',
    花朵: 'flower',
    枯萎: 'wilted',
    紅色: 'red',
    黃色: 'yellow',
    藍色: 'blue',
    紫色: 'purple',
    白色: 'white',
    羽翅: 'winged',
    岩石: 'rock',
    冰凍: 'ice',
    喜愛: 'favorite',
    飾品: 'decor'
  })),
  ja: new Map(Object.entries({
    葉子: '葉っぱ',
    花苞: 'つぼみ',
    開花: '花びら回収可能',
    花朵: '花',
    枯萎: '葉っぱ無し',
    紅色: '赤',
    黃色: '黄',
    藍色: '青',
    紫色: '紫',
    白色: '白',
    羽翅: '羽',
    岩石: '岩',
    冰凍: '氷',
    喜愛: 'お気に入り',
    飾品: 'デコ'
  }))
};

function isQueryLanguage(language) {
  return Object.prototype.hasOwnProperty.call(QUERY_KEYWORDS, language);
}

function localizeQuery(query, language) {
  if (!isQueryLanguage(language) || language === DEFAULT_QUERY_LANGUAGE) return query;

  const keywords = QUERY_KEYWORDS[language];
  // 只替換產生器組出的完整關鍵字；運算符號和親密度範圍保持原樣。
  return query.split(/( [|&] |!)/).map(part => keywords.get(part) ?? part).join('');
}
