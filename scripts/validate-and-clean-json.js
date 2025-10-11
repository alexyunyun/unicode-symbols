#!/usr/bin/env node

/**
 * 校验并清理 public/data 下的 JSON 数据
 * - 检查并移除重复（按 id / symbol / unicode）
 * - 规范空白与空字段
 * - 可选：若存在备份文件 unicode-symbols copy.json，则合并其更完整的分类（如 zodiac）
 * - 重新生成 stats.json 与 categories/<id>.json 以保持一致性
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, '../public/data');
const mainFile = path.join(dataDir, 'unicode-symbols.json');
const backupFile = path.join(dataDir, 'unicode-symbols copy.json');

function loadJson(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw);
}

function saveJson(filePath, data, pretty = true) {
  const json = pretty ? JSON.stringify(data, null, 2) : JSON.stringify(data);
  fs.writeFileSync(filePath, json, 'utf8');
}

function normalizeString(s) {
  if (typeof s !== 'string') return s;
  // 去除多余空白并统一基本空格
  return s.replace(/\s+/g, ' ').trim();
}

function cleanSymbols(symbols) {
  const byId = new Map();
  const cleaned = [];
  for (const item of symbols) {
    const normalized = {
      ...item,
      id: normalizeString(item.id),
      symbol: normalizeString(item.symbol),
      unicode: normalizeString(item.unicode),
      name: normalizeString(item.name),
      name_en: normalizeString(item.name_en ?? ''),
      name_ja: normalizeString(item.name_ja ?? ''),
      category: normalizeString(item.category),
    };

    // 跳过明显不完整的条目
    if (!normalized.id || !normalized.symbol || !normalized.unicode || !normalized.category) {
      continue;
    }

    if (byId.has(normalized.id)) {
      continue;
    }

    byId.set(normalized.id, true);
    cleaned.push(normalized);
  }
  return cleaned;
}

function mergeCategoryFromBackup(main, backup, categoryId) {
  if (!backup) return main;
  const backupSymbols = backup.symbols.filter(s => s.category === categoryId);
  if (backupSymbols.length === 0) return main;

  const zodiacSetBySymbol = new Set(backupSymbols.map(s => s.symbol));
  const zodiacSetByUnicode = new Set(backupSymbols.map(s => s.unicode));

  // 移除主数据中已存在的同符号/同 unicode 的条目（避免跨分类重复）
  const others = main.symbols.filter(s => 
    s.category !== categoryId && 
    !zodiacSetBySymbol.has(s.symbol) && 
    !zodiacSetByUnicode.has(s.unicode)
  );

  const mergedSymbols = cleanSymbols([...others, ...backupSymbols]);
  return { ...main, symbols: mergedSymbols };
}

function regenerateStatsAndCategoryFiles(data) {
  const categories = data.categories;
  const symbols = data.symbols;

  // 统计信息
  const stats = {
    totalCategories: categories.length,
    totalSymbols: symbols.length,
    symbolsByCategory: categories.map(category => ({
      id: category.id,
      name: category.name,
      count: symbols.filter(s => s.category === category.id).length,
    })),
    exportTime: new Date().toISOString(),
  };
  saveJson(path.join(dataDir, 'stats.json'), stats, true);

  // 分类文件
  const categoriesDir = path.join(dataDir, 'categories');
  if (!fs.existsSync(categoriesDir)) fs.mkdirSync(categoriesDir, { recursive: true });
  for (const category of categories) {
    const categorySymbols = symbols.filter(s => s.category === category.id);
    const categoryData = { category, symbols: categorySymbols, count: categorySymbols.length };
    saveJson(path.join(categoriesDir, `${category.id}.json`), categoryData, true);
  }
}

async function main() {
  if (!fs.existsSync(mainFile)) {
    throw new Error(`未找到主数据文件: ${mainFile}`);
  }

  const main = loadJson(mainFile);
  const backup = fs.existsSync(backupFile) ? loadJson(backupFile) : null;

  // 清理重复与空字段
  let cleanedSymbols = cleanSymbols(main.symbols);
  let cleanedData = { ...main, symbols: cleanedSymbols };

  // 若备份更完整，合并 zodiac 分类（常见需求为 12 个）
  cleanedData = mergeCategoryFromBackup(cleanedData, backup, 'zodiac');

  // 最终再清理一遍以去除合并后潜在重复
  cleanedData.symbols = cleanSymbols(cleanedData.symbols);

  // 保存主文件
  saveJson(mainFile, cleanedData, true);

  // 重新生成统计与分类文件
  regenerateStatsAndCategoryFiles(cleanedData);

  // 汇报
  const zodiacCount = cleanedData.symbols.filter(s => s.category === 'zodiac').length;
  console.log('✅ JSON 清理完成');
  console.log(`📊 总符号数: ${cleanedData.symbols.length}`);
  console.log(`♈️ Zodiac 分类数量: ${zodiacCount}`);
}

// 允许直接运行
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(err => {
    console.error('❌ 清理失败:', err);
    process.exit(1);
  });
}

export { main as validateAndCleanJson };