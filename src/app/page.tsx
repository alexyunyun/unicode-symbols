'use client';

import BatchCopyBar from '@/components/BatchCopyBar';
import CategoryNav from '@/components/CategoryNav';
import FAQ from '@/components/FAQ';
import FavoriteSymbols from '@/components/FavoriteSymbols';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import LogoMark from '@/components/LogoMark';
import QuickNav from '@/components/QuickNav';
import SearchBar from '@/components/SearchBar';
import SectionHeader from '@/components/SectionHeader';
import { SymbolGrid } from '@/components/SymbolCard';
import ThemeToggle from '@/components/ThemeToggle';
import { Badge } from '@/components/ui/badge';
import UserGuide from '@/components/UserGuide';
import { LanguageProvider, useLanguage } from '@/contexts/LanguageContext';
import type { SymbolCategory, Symbol as SymbolType } from '@/data/symbols';
import { useHydrationSafe } from '@/hooks/useHydrationSafe';
import { loadData } from '@/lib/dataLoader';
import { useFavoritesStore } from '@/store/favoritesStore';
import { BookOpen, HelpCircle, Star } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';

function HomePage() {
  const { t, tArray, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedSymbols, setSelectedSymbols] = useState<SymbolType[]>([]);
  const [categories, setCategories] = useState<SymbolCategory[]>([]);
  const [symbols, setSymbols] = useState<SymbolType[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const [showAllTech, setShowAllTech] = useState(false);
  const [showAllSupport, setShowAllSupport] = useState(false);

  const { favorites } = useFavoritesStore();

  // 初始化 hydration 安全的状态
  useHydrationSafe();

  // 避免未使用变量警告
  void tArray;

  // 加载 JSON 数据源
  // 客户端加载，首次渲染后获取 public/data/unicode-symbols.json
  // 并设置到本地状态
  useEffect(() => {
    (async () => {
      setIsLoading(true);
      try {
        const { categories, symbols } = await loadData({ source: 'json' });
        setCategories(categories);
        setSymbols(symbols);
        setIsLoading(false);
      } catch (e) {
        console.warn('Failed to load JSON data source, falling back:', e);
        const { categories, symbols } = await loadData({
          source: 'typescript',
        });
        setCategories(categories);
        setSymbols(symbols);
        setIsLoading(false);
      }
    })();
  }, []);

  // 过滤符号
  const filteredSymbols = useMemo(() => {
    let filtered = symbols;

    // 按分类过滤
    if (activeCategory) {
      filtered = filtered.filter(
        (symbol) => symbol.category === activeCategory,
      );
    }

    // 按搜索查询过滤
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (symbol) =>
          symbol.name.toLowerCase().includes(query) ||
          (language === 'en' &&
            symbol.name_en &&
            symbol.name_en.toLowerCase().includes(query)) ||
          (language === 'ja' &&
            symbol.name_ja &&
            symbol.name_ja.toLowerCase().includes(query)) ||
          symbol.symbol.includes(query) ||
          symbol.unicode.toLowerCase().includes(query) ||
          symbol.category.toLowerCase().includes(query),
      );
    }

    return filtered;
  }, [activeCategory, searchQuery, language, symbols]);

  // 计算每个分类的符号数量
  const symbolCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: symbols.length,
    };

    categories.forEach((category) => {
      counts[category.id] = symbols.filter(
        (symbol) => symbol.category === category.id,
      ).length;
    });

    return counts;
  }, [categories, symbols]);

  // 获取当前分类信息
  const currentCategory = activeCategory
    ? categories.find((cat) => cat.id === activeCategory)
    : null;

  // 处理符号选择
  const handleSymbolSelect = (symbol: (typeof symbols)[0]) => {
    setSelectedSymbols((prev) => {
      const isSelected = prev.some((s) => s.id === symbol.id);
      if (isSelected) {
        return prev.filter((s) => s.id !== symbol.id);
      } else {
        return [...prev, symbol];
      }
    });
  };

  // 清空选中的符号
  const handleClearSelection = () => {
    setSelectedSymbols([]);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* 头部 */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <LogoMark className="h-6 w-6" />
              <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                {t('nav.title')}
              </h1>
              {!isLoading && (
                <Badge
                  variant="secondary"
                  className="hidden sm:inline-flex"
                >
                  {t('sections.symbols.count', { count: symbols.length })}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* 快速导航 */}
      <QuickNav
        symbolCount={isLoading ? undefined : symbols.length}
        favoriteCount={favorites.length}
      />

      <main className="container mx-auto px-4 py-8 space-y-16">
        {/* 符号大全区域 */}
        <section className="space-y-8">
          <SectionHeader
            id="symbols"
            title={t('sections.symbols.title') as string}
            description={t('sections.symbols.description') as string}
            icon={<LogoMark className="h-6 w-6" />}
            count={isLoading ? undefined : symbols.length}
          />

          {/* 搜索栏 */}
          <div className="text-center space-y-4">
            <SearchBar
              onSearch={setSearchQuery}
              placeholder={t('search.placeholder') as string}
            />
            <div className="text-sm text-muted-foreground space-y-1">
              <div>
                {t('search.tips.click') as string} |{' '}
                {t('search.tips.dropdown') as string} |{' '}
                {t('search.tips.multiSelect') as string} |{' '}
                {t('search.tips.favorite') as string}
              </div>
              <div>{t('search.tips.formats') as string}</div>
            </div>
          </div>

          {/* 分类导航 / 加载骨架 */}
          {isLoading ? (
            <div className="space-y-4">
              <div className="flex justify-center">
                <div className="h-8 w-28 rounded-full bg-muted animate-pulse" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-10 rounded-full bg-muted animate-pulse"
                  />
                ))}
              </div>
            </div>
          ) : (
            <CategoryNav
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              categories={categories}
              symbolCounts={symbolCounts}
            />
          )}

          {/* 当前分类信息 */}
          {currentCategory && (
            <div className="text-center">
              <h3 className="text-xl font-semibold mb-2">
                {language === 'en' && currentCategory.name_en
                  ? currentCategory.name_en
                  : language === 'ja' && currentCategory.name_ja
                  ? currentCategory.name_ja
                  : currentCategory.name}
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                {language === 'en' && currentCategory.description_en
                  ? currentCategory.description_en
                  : language === 'ja' && currentCategory.description_ja
                  ? currentCategory.description_ja
                  : currentCategory.description}
              </p>
              <Badge variant="outline">
                {t('search.resultCount', { count: filteredSymbols.length })}
              </Badge>
            </div>
          )}

          {/* 符号网格 / 加载骨架 */}
          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 2xl:grid-cols-10 gap-3">
              {Array.from({ length: 24 }).map((_, i) => (
                <div
                  key={i}
                  className="h-40 rounded-xl bg-muted animate-pulse"
                />
              ))}
            </div>
          ) : (
            <SymbolGrid
              symbols={filteredSymbols}
              selectedSymbols={selectedSymbols}
              onSymbolSelect={handleSymbolSelect}
              size="compact"
            />
          )}
        </section>

        {/* 常用符号区域 */}
        <section className="space-y-8">
          <SectionHeader
            id="favorites"
            title={t('sections.favorites.title')}
            description={t('sections.favorites.description')}
            icon={<Star className="h-6 w-6" />}
            count={favorites.length}
          />

          <FavoriteSymbols onSymbolSelect={handleSymbolSelect} />

          {favorites.length > 0 && (
            <div className="text-center space-y-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                <h4 className="font-semibold text-blue-700 dark:text-blue-300 mb-2">
                  {t('tips.usage.title')}
                </h4>
                <ul className="text-sm text-blue-600 dark:text-blue-400 space-y-1">
                  {tArray('tips.usage.items').map(
                    (item: string, index: number) => (
                      <li key={index}>• {item}</li>
                    ),
                  )}
                </ul>
              </div>
            </div>
          )}
        </section>

        {/* 使用说明区域 */}
        <section className="space-y-8">
          <SectionHeader
            id="guide"
            title={t('sections.guide.title')}
            description={t('sections.guide.description')}
            icon={<BookOpen className="h-6 w-6" />}
          />

          <UserGuide />
        </section>

        {/* 常见问题区域 */}
        <section className="space-y-8">
          <SectionHeader
            id="faq"
            title={t('sections.faq.title')}
            description={t('sections.faq.description')}
            icon={<HelpCircle className="h-6 w-6" />}
          />

          <FAQ />
        </section>

        {/* 底部信息 */}
        <footer className="border-t pt-8 mt-16">
          <div className="text-center text-sm text-muted-foreground space-y-4">
            <div className="grid md:grid-cols-3 gap-4 justify-items-center">
              <div>
                <h4 className="font-semibold mb-2">
                  {t('footer.features.title')}
                </h4>
                {(() => {
                  const items = tArray('footer.features.items');
                  const visible = showAllFeatures ? items : items.slice(0, 4);
                  return (
                    <>
                      <ul className="space-y-1 text-sm">
                        {visible.map((item: string, index: number) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                      {items.length > 4 && (
                        <button
                          className="mt-1 text-xs text-muted-foreground hover:underline"
                          onClick={() => setShowAllFeatures((v) => !v)}
                        >
                          {showAllFeatures
                            ? t('footer.showLess')
                            : t('footer.showMore')}
                        </button>
                      )}
                    </>
                  );
                })()}
              </div>
              <div>
                <h4 className="font-semibold mb-2">{t('footer.tech.title')}</h4>
                {(() => {
                  const items = tArray('footer.tech.items');
                  const visible = showAllTech ? items : items.slice(0, 4);
                  return (
                    <>
                      <ul className="space-y-1 text-sm">
                        {visible.map((item: string, index: number) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                      {items.length > 4 && (
                        <button
                          className="mt-1 text-xs text-muted-foreground hover:underline"
                          onClick={() => setShowAllTech((v) => !v)}
                        >
                          {showAllTech
                            ? t('footer.showLess')
                            : t('footer.showMore')}
                        </button>
                      )}
                    </>
                  );
                })()}
              </div>
              <div>
                <h4 className="font-semibold mb-2">
                  {t('footer.support.title')}
                </h4>
                {(() => {
                  const items = tArray('footer.support.items');
                  const visible = showAllSupport ? items : items.slice(0, 4);
                  return (
                    <>
                      <ul className="space-y-1 text-sm">
                        {visible.map((item: string, index: number) => (
                          <li key={index}>{item}</li>
                        ))}
                      </ul>
                      {items.length > 4 && (
                        <button
                          className="mt-1 text-xs text-muted-foreground hover:underline"
                          onClick={() => setShowAllSupport((v) => !v)}
                        >
                          {showAllSupport
                            ? t('footer.showLess')
                            : t('footer.showMore')}
                        </button>
                      )}
                    </>
                  );
                })()}
              </div>
            </div>
            <div className="pt-4 border-t text-center">
              <p className="mb-2">
                {t('footer.description', { count: symbols.length })}
              </p>
              <p>{t('footer.made')}</p>
            </div>
          </div>
        </footer>
      </main>

      {/* 批量操作栏 */}
      {selectedSymbols.length > 0 && (
        <BatchCopyBar
          selectedSymbols={selectedSymbols}
          onClear={handleClearSelection}
        />
      )}
    </div>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <HomePage />
    </LanguageProvider>
  );
}
