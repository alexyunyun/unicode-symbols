'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/contexts/ToastContext';
import { Symbol } from '@/data/symbols';
import { cn } from '@/lib/utils';
import { useFavoritesStore } from '@/store/favoritesStore';
import { useHydrationSafe } from '@/hooks/useHydrationSafe';
import { Star } from 'lucide-react';
import { memo, useCallback, useState } from 'react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import CopyDropdown from './CopyDropdown';

interface SymbolCardProps {
  symbol: Symbol;
  className?: string;
  isSelected?: boolean;
  onSelect?: (symbol: Symbol) => void;
}

function SymbolCard({
  symbol,
  className,
  isSelected = false,
  onSelect,
}: SymbolCardProps) {
  const { t, language, mounted: languageMounted } = useLanguage();
  const { showSuccess, showError } = useToast();
  const { addToFavorites, removeFromFavorites, isFavorite } =
    useFavoritesStore();
  const [favoriteAction, setFavoriteAction] = useState(false);
  const { mounted: favoritesMounted } = useHydrationSafe();
  
  // 确保 hydration 安全
  const isHydrated = languageMounted && favoritesMounted;

  const handleQuickCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(symbol.symbol);
      showSuccess(t('copy.success') || '已复制到剪贴板');
    } catch (err) {
      console.error(t('copy.failed') || '复制失败:', err);
      showError(t('copy.failed') || '复制失败');
    }
  }, [symbol.symbol, t, showSuccess, showError]);

  const handleFavoriteToggle = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (isFavorite(symbol.id)) {
        removeFromFavorites(symbol.id);
      } else {
        addToFavorites(symbol);
      }
      setFavoriteAction(true);
      setTimeout(() => setFavoriteAction(false), 1000);
    },
    [isFavorite, symbol, removeFromFavorites, addToFavorites],
  );

  const handleCardClick = useCallback(
    (e: React.MouseEvent) => {
      // 如果点击的是符号本身，执行快速复制
      if ((e.target as HTMLElement).closest('.symbol-display')) {
        handleQuickCopy();
      }
      // 如果按住Ctrl/Cmd键，执行多选
      else if (e.ctrlKey || e.metaKey) {
        onSelect?.(symbol);
      }
      // 否则执行快速复制
      else {
        handleQuickCopy();
      }
    },
    [handleQuickCopy, onSelect, symbol],
  );

  return (
    <Card
      className={cn(
        'group cursor-pointer transition-all duration-200 hover:shadow-md hover:scale-105 border-2 relative',
        isSelected ? 'border-primary bg-primary/5' : 'hover:border-primary/50',
        className,
      )}
      onClick={handleCardClick}
    >
      {/* 常用符号按钮 */}
      <Button
        variant="ghost"
        size="sm"
        className={cn(
          'absolute top-1 right-1 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-all duration-200 z-10',
          isHydrated && isFavorite(symbol.id)
            ? 'opacity-100 text-yellow-500 hover:text-yellow-600'
            : 'hover:text-yellow-500',
          favoriteAction && 'scale-125',
        )}
        onClick={handleFavoriteToggle}
        title={
          isHydrated && isFavorite(symbol.id) ? t('favorites.remove') : t('favorites.add')
        }
      >
        <Star
          className={cn(
            'h-4 w-4 transition-all duration-200',
            isHydrated && isFavorite(symbol.id) ? 'fill-current' : '',
          )}
        />
      </Button>

      <CardContent className="p-3 text-center flex min-h-[240px] flex-col items-center">
        {/* 符号区域（固定高度） */}
        <div
          className={cn(
            'symbol-display h-12 flex items-center justify-center text-2xl mb-2 font-mono select-none cursor-pointer relative transition-all duration-200 hover:scale-105',
          )}
          style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
          title={t('copy.clickToCopy')}
        >
          {symbol.symbol}
        </div>

        {/* 描述区域（增高+省略，悬浮 Tooltip 展示全文） */}
        {(() => {
          const fullDesc =
            isHydrated && language === 'en' && symbol.name_en
              ? symbol.name_en
              : isHydrated && language === 'ja' && symbol.name_ja
              ? symbol.name_ja
              : symbol.name;
          return (
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <h3
                    className="font-medium text-sm leading-snug text-foreground/90 mt-1 w-full"
                    style={{
                      display: '-webkit-box',
                      WebkitLineClamp: 4,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      minHeight: '88px',
                    }}
                  >
                    {fullDesc}
                  </h3>
                </TooltipTrigger>
                <TooltipContent side="top" align="center">
                  {fullDesc}
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          );
        })()}

        {/* Unicode徽标（固定行高） */}
        <Badge variant="outline" className="text-xs font-mono mt-2">
          {symbol.unicode}
        </Badge>

        {/* 复制按钮（固定位置，始终在底部） */}
        <CopyDropdown symbol={symbol} className="mt-auto w-full" />
      </CardContent>
    </Card>
  );
}

interface SymbolGridProps {
  symbols: Symbol[];
  className?: string;
  selectedSymbols?: Symbol[];
  onSymbolSelect?: (symbol: Symbol) => void;
}

// 使用React.memo包装组件，避免不必要的重渲染
export default memo(SymbolCard);

export function SymbolGrid({
  symbols,
  className,
  selectedSymbols = [],
  onSymbolSelect,
}: SymbolGridProps) {
  const { t } = useLanguage();

  if (symbols.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <div className="text-6xl mb-4">🔍</div>
        <p className="text-lg mb-2">{t('search.noResults')}</p>
        <p className="text-sm">{t('search.tips.adjust')}</p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 2xl:grid-cols-10 gap-3',
        className,
      )}
    >
      {symbols.map((symbol) => (
        <SymbolCard
          key={symbol.id}
          symbol={symbol}
          isSelected={selectedSymbols.some((s) => s.id === symbol.id)}
          onSelect={onSymbolSelect}
        />
      ))}
    </div>
  );
}
